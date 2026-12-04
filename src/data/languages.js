/**
 * As 15 linguagens do portfólio.
 * Cada glyph é um SVG simplificado e original (sem logos nem cores oficiais),
 * desenhado apenas com a paleta do site via currentColor.
 *
 * level: 'master' | 'practice' | 'knowledge'
 *   rótulos vêm de i18n (lvlMaster / lvlPractice / lvlKnowledge).
 *   [CONFIRMAR] — classificação proposta; ajuste sem recompilar nada além deste array.
 */

const g = (inner, extra = '') =>
  `<svg viewBox="0 0 48 48" aria-hidden="true" class="lang-glyph" ${extra} fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

export const languages = [
  { id: 'python',    name: 'Python',     level: 'master',    glyph: g('<path d="M24 9c-8 0-14 3-14 9 0 9 6 8 6 8h8V23H9m15 2c8 0 14-2 14-7 0-8-6-9-14-9m0 21v7c0 5 6 6 14 6" transform="translate(1 1)"/>') },
  { id: 'js',        name: 'JavaScript', level: 'master',    glyph: g('<rect x="9" y="9" width="30" height="30" rx="4"/><path d="M20 30l-3-10m6 14v-7m5 4l3-7"/><path d="M19 26l3 4 3-4"/>') },
  { id: 'ts',        name: 'TypeScript', level: 'master',    glyph: g('<rect x="9" y="9" width="30" height="30" rx="4"/><text x="24" y="29" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" stroke="none">TS</text>') },
  { id: 'java',      name: 'Java',       level: 'practice',  glyph: g('<path d="M18 34c7 3 15 2 19-2"/><path d="M15 39c10 3 22 2 28-2"/><path d="M24 12c-6 4-10 10-11 16 7-3 15-7 22-12"/><path d="M21 22c5-4 12-8 18-11-2 8-5 16-8 22"/>') },
  { id: 'cs',        name: 'C#',         level: 'practice',  glyph: g('<path d="M24 5 40 15v18L24 43 8 33V15Z"/><path d="M24 5 8 15m16-10 16 10M24 43V24m0 19L8 33m16-9 16-9"/>') },
  { id: 'c',         name: 'C',          level: 'practice',  glyph: g('<path d="M32 12a14 14 0 1 0 0 24"/>') },
  { id: 'cpp',       name: 'C++',        level: 'practice',  glyph: g('<path d="M20 12a14 14 0 1 0 0 24"/><path d="M32 16v16m8-8h-16"/>') },
  { id: 'go',        name: 'Go',         level: 'practice',  glyph: g('<circle cx="24" cy="24" r="15"/><path d="M24 12v24M12 24h24"/>') },
  { id: 'rust',      name: 'Rust',       level: 'knowledge', glyph: g('<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="7"/><path d="M24 2v8M24 38v8M2 24h8M38 24h8M8 8l6 6M34 34l6 6M40 8l-6 6M14 34l-6 6"/>') },
  { id: 'php',       name: 'PHP',        level: 'master',    glyph: g('<text x="24" y="30" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor" stroke="none">PHP</text><path d="M14 15h6c6 0 8 3 8 8s-2 8-8 8h-5l-2 5"/>') },
  { id: 'sql',       name: 'SQL',        level: 'master',    glyph: g('<path d="M8 14c0 6 7 10 16 10s16-4 16-10M8 14v6m32-6v6c0 4-4 7-10 9"/><path d="M8 14c0 6 7 10 16 10s16-4 16-10"/>') },
  { id: 'kotlin',    name: 'Kotlin',     level: 'knowledge', glyph: g('<path d="M12 40 36 16M12 40V12l24 28M12 40 36 12"/>') },
  { id: 'swift',     name: 'Swift',      level: 'knowledge', glyph: g('<path d="M28 8c-10 1-18 8-19 19 8-8 15-12 21-13"/><path d="M9 27c3-9 11-14 22-14 5 0 9 1 9 6 0 10-9 17-20 16-7 0-11-4-12-8z"/>') },
  { id: 'ruby',      name: 'Ruby',       level: 'knowledge', glyph: g('<path d="M24 6 40 24 24 42 8 24Z"/><path d="M8 24h32M24 6l9 18-9 18m0-36-9 18 9 18"/><path d="M15 24h18"/>') },
  { id: 'r',         name: 'R',          level: 'knowledge', glyph: g('<path d="M9 40V8h14a8 8 0 1 1 0 16H19l9 16"/>') },
];

export const allNames = languages.map((l) => l.name);
export const master = languages.filter((l) => l.level === 'master');
export const practice = languages.filter((l) => l.level === 'practice');
export const knowledge = languages.filter((l) => l.level === 'knowledge');
