// [CONFIRMAR] Níveis individuais. Enquanto isso, todos compartilham lvlAll.
export const languages = [
  ['Python','Py','py','def automate(tasks):\n    for task in tasks:\n        yield task.run()'],
  ['JavaScript','JS','js','async function load(url) {\n  const res = await fetch(url)\n  return res.json()\n}'],
  ['TypeScript','TS','ts','type Task = { id: number }\n\nfunction key(task: Task) {\n  return task.id\n}'],
  ['Java','J','java','class Service {\n  int count(List<Job> jobs) {\n    return jobs.size();\n  }\n}'],
  ['C#','C#','cs','public record Task(int Id);\n\nvar keys = jobs.Select(\n  task => task.Id\n);'],
  ['C','C','c','int sum(int a, int b) {\n  return a + b;\n}'],
  ['C++','C++','cpp','template<class T>\nT twice(T value) {\n  return value + value;\n}'],
  ['Go','Go','go','func run(jobs []Job) {\n  for _, job := range jobs {\n    job.Run()\n  }\n}'],
  ['Rust','Rs','rs','fn total(ids: &[u32]) -> u32 {\n    ids.iter().sum()\n}'],
  ['PHP','php','php','<?php\nfunction ready(array $jobs) {\n  return array_filter($jobs);\n}'],
  ['SQL','SQL','sql','SELECT id, title\nFROM projects\nWHERE active = true\nORDER BY id DESC;'],
  ['Kotlin','K','kt','data class Job(val id: Int)\n\nfun process(jobs: List<Job>) =\n    jobs.map { it.id }'],
  ['Swift','Sw','swift','struct Job {\n  let id: Int\n}\nlet ids = jobs.map { $0.id }'],
  ['Ruby','Rb','rb','def process(jobs)\n  jobs.each do |job|\n    job.run\n  end\nend'],
  ['R','R','r','elapsed <- c(3, 5, 8, 13)\nsummary(elapsed)\nmean(elapsed)'],
];

// Original, monochromatic pictograms. Other tiles use typographic lettermarks.
const strokes = {
  py:'M10 13V8Q10 4 15 4H23Q28 4 28 9V15Q28 19 24 19H14Q8 19 8 26V28H7Q3 28 3 21V18Q3 13 8 13H19 M30 27V32Q30 36 25 36H17Q12 36 12 31V25Q12 21 16 21H26Q32 21 32 14V12H33Q37 12 37 19V22Q37 27 32 27H21 M15 8h1 M24 32h1',
  java:'M9 20Q8 32 19 32Q30 32 29 20Q19 23 9 20ZM30 21Q38 20 34 25L29 28M5 34Q19 38 34 34M18 17C6 10 25 10 22 3M23 17Q18 13 28 9',
  rb:'M3 16L11 6H29L37 16L20 35ZM3 16H37M11 6L15 16L20 35L25 16L29 6M15 16L20 6L25 16',
  sql:'M5 10C5 2 35 2 35 10S5 18 5 10V30C5 38 35 38 35 30V10M5 20C5 28 35 28 35 20',
  swift:'M5 10L21 22L10 7L27 21Q32 16 28 6Q38 16 34 26L36 34Q31 30 26 32Q12 36 4 23Q12 28 20 26Z',
  kt:'M5 5H35L20 20L35 35H5ZM5 20L20 5M5 35L20 20',
};
export function mark([name, abbrev, ext]) {
  const path = strokes[ext];
  return `<svg viewBox="0 0 40 40" aria-hidden="true">${path
    ? `<path stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none" d="${path}"/>`
    : `<text x="20" y="29" text-anchor="middle" font-weight="800" fill="currentColor" font-size="${abbrev.length > 2 ? 20 : 27}" letter-spacing="-1.8">${abbrev}</text>`}</svg>`;
}
