// types of the workshops for lawyers
export type Block =
  | { k: 'h'; t: string } | { k: 'h3'; t: string } | { k: 'p'; t: string } | { k: 'ul' | 'ol'; i: string[] }
  | { k: 'table'; head: string[]; rows: string[][]; cap?: string } | { k: 'docs' }
  | { k: 'copy'; t: string; label: string; note?: string; mono?: boolean } | { k: 'out'; label: string; t?: string; rows?: string[][]; head?: string[] }
  | { k: 'fix'; label: string; i: { wrong: string; right: string; why: string }[] } | { k: 'warn'; t: string } | { k: 'two'; a: [string, string]; b: [string, string] }
  | { k: 'quiz'; i: [string, string][] } | { k: 'check'; i: string[] } | { k: 'task'; t: string; i: string[] } | { k: 'src'; i: [string, string | null][] }
  // where artificial intelligence enters the work: stage, what the tool does, what the lawyer does and checks
  | { k: 'ai'; t?: string; i: [string, string, string][] };
// one scene of the lesson video: what the narrator says, and what is on the screen (parts appear one after the other)
export type View =
  | { v: 'title'; t: string; s?: string } | { v: 'points'; t: string; i: string[] }
  | { v: 'chat'; t?: string; q: string; a: string[] } | { v: 'table'; t: string; head: string[]; rows: string[][]; mark?: number[] }
  | { v: 'doc'; t: string; lines: string[]; mark?: number[]; note?: string } | { v: 'pair'; t: string; bad: string; good: string; why?: string }
  | { v: 'steps'; t: string; i: string[] } | { v: 'end'; t: string; i: string[] };
export type Scene = { say: string; view: View };
export type Lesson = { key?: string; slug?: string; t: string; d: string; min: number; art?: string; short?: string; out?: string[]; need?: string; blocks?: Block[]; video?: { sec: number; scenes: Scene[] } };
export type Shop = { n: number; t: string; d: string; lessons: Lesson[] };
