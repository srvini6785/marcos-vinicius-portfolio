import 'dotenv/config';
import { ActivityType, Client, GatewayIntentBits } from 'discord.js';

const token = process.env.DISCORD_BOT_TOKEN?.trim() || '';
const guildId = process.env.DISCORD_GUILD_ID?.trim() || '';
const userId = process.env.DISCORD_USER_ID?.trim() || '';
const username = process.env.DISCORD_USERNAME?.trim() || 'nlyny';
const profileApiUrl = process.env.PROFILE_API_URL?.trim() || '';
const profileApiSecret = process.env.PROFILE_INGEST_SECRET?.trim() || '';
const validSnowflake = (value) => /^\d{17,20}$/.test(value);

function secureEndpoint(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password && url.pathname === '/api/discord/profile';
  } catch { return false; }
}

if (!token || !validSnowflake(guildId) || !validSnowflake(userId) || !secureEndpoint(profileApiUrl) || !profileApiSecret) {
  console.error('[discord] Required bot and profile API environment variables are missing or invalid.');
  process.exit(1);
}

let lastPresence = null;
let targetGuildAvailable = false;
let pendingConnection = null;
let publishTimer = null;

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildPresences] });

function savePresence(presence) {
  if (!presence || presence.guild?.id !== guildId || presence.userId !== userId) return false;

  const user = presence.user;
  const status = ['online', 'idle', 'dnd', 'offline'].includes(presence.status) ? presence.status : null;
  const activity = presence.activities?.find((item) =>
    item.type !== ActivityType.Custom && typeof item.name === 'string' && item.name.trim()
  );

  lastPresence = {
    userId,
    username: user?.username || lastPresence?.username || username,
    displayName: user?.globalName || user?.username || lastPresence?.displayName || null,
    avatar: user?.displayAvatarURL({ extension: 'png', size: 128 }) || lastPresence?.avatar || null,
    status,
    activity: activity?.name?.slice(0, 100) || null,
  };
  return true;
}

function currentPayload(connection) {
  return {
    userId,
    username: lastPresence?.username || username,
    displayName: lastPresence?.displayName || null,
    avatar: lastPresence?.avatar || null,
    status: lastPresence?.status || null,
    activity: lastPresence?.activity || null,
    connection: connection || (targetGuildAvailable && client.isReady() && lastPresence ? 'live' : 'waiting'),
  };
}

async function publishPresence(connection) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(profileApiUrl, {
      method: 'POST',
      redirect: 'error',
      headers: {
        Authorization: `Bearer ${profileApiSecret}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(currentPayload(connection)),
      signal: controller.signal,
    });

    if (!response.ok) console.error(`[profile] Update rejected by API (${response.status}).`);
  } catch (error) {
    console.error('[profile] Could not publish the current presence.');
  } finally {
    clearTimeout(timeout);
  }
}

function schedulePublish(connection = null) {
  pendingConnection = connection;
  if (publishTimer) clearTimeout(publishTimer);
  publishTimer = setTimeout(() => {
    const nextConnection = pendingConnection;
    pendingConnection = null;
    publishTimer = null;
    void publishPresence(nextConnection);
  }, 1_250);
}

function refreshTargetPresence(guild) {
  if (!guild || guild.id !== guildId) return;
  targetGuildAvailable = true;
  if (!savePresence(guild.presences.cache.get(userId))) lastPresence = null;
  schedulePublish();
}

client.once('ready', (readyClient) => {
  const guild = readyClient.guilds.cache.get(guildId);
  if (!guild) {
    targetGuildAvailable = false;
    schedulePublish('unavailable');
    console.error('[discord] Bot is not in the configured server.');
    return;
  }

  refreshTargetPresence(guild);
  console.log('[discord] Gateway connected; presence events will be sent to the portfolio API.');
});

client.on('guildAvailable', (guild) => refreshTargetPresence(guild));
client.on('guildUnavailable', markUnavailable);
client.on('guildDelete', markUnavailable);
function markUnavailable(guild) {
  if (guild.id !== guildId) return;
  targetGuildAvailable = false;
  schedulePublish('unavailable');
}
client.on('presenceUpdate', (_oldPresence, newPresence) => {
  if (savePresence(newPresence)) schedulePublish();
});
client.on('shardDisconnect', () => schedulePublish('stale'));
client.on('shardResume', () => {
  targetGuildAvailable = Boolean(client.guilds.cache.has(guildId));
  refreshTargetPresence(client.guilds.cache.get(guildId));
});
client.on('error', (error) => console.error('[discord] Gateway error.'));

const heartbeat = setInterval(() => {
  if (client.isReady()) schedulePublish();
}, 4 * 60 * 1000);

client.login(token).catch((error) => {
  console.error('[discord] Could not connect to the Gateway.');
  clearInterval(heartbeat);
  client.destroy();
  process.exitCode = 1;
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    clearInterval(heartbeat);
    if (publishTimer) clearTimeout(publishTimer);
    client.destroy();
    process.exit(0);
  });
}
