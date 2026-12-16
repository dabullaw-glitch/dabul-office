// Videos section (16.12.2026, owner: "כל הסרטונים שאנחנו מעלים ליוטיוב ... שנעשה להם אזור באתר ... עם כל הסכמות").
// The short videos (one per life situation, media/lawmap-shorts/lm-NN.mp4) go up to the "מפת הדין" YouTube channel once a
// week (edge function lawmap-yt). Only videos that are already on YouTube appear on the site: their YouTube ids are read at
// build time from rpc fol_public_videos. Each video has a page /סרטונים/<situation>/, shows at the top of its situation hub,
// and in a small box on the area pages and the guide of that situation. Posters (public/videos/lm-NN.jpg) and share images
// (public/og/videos/lm-NN.jpg) are frames of the video itself. The page text is the video's own content: the situation's
// first steps from src/data/life.ts, which are what the video shows on screen.
import fs from 'node:fs';
import { DB } from '../config/brand';
import { P } from '../config/routes';
import { EVENTS, type LifeEvent } from '../data/life';
import { areas } from './data';
import { topicSlug } from './artTopics';

// length in seconds of each file (ffprobe, 16.12.2026)
const DUR: Record<string, number> = {
  'lm-01.mp4': 39, 'lm-02.mp4': 40, 'lm-03.mp4': 37, 'lm-04.mp4': 35, 'lm-05.mp4': 33, 'lm-06.mp4': 33, 'lm-07.mp4': 31, 'lm-08.mp4': 30,
  'lm-09.mp4': 30, 'lm-10.mp4': 33, 'lm-11.mp4': 32, 'lm-12.mp4': 31, 'lm-13.mp4': 27, 'lm-14.mp4': 32, 'lm-15.mp4': 28, 'lm-16.mp4': 30, 'lm-17.mp4': 37,
};

export type Video = {
  id: string; slug: string; title: string; at: string; file: string; dur: number; event: LifeEvent;
  poster: string; og: string; path: string; topic: string; topicName: string; description: string;
};

let _v: Video[] | null = null;
export async function videos(): Promise<Video[]> {
  if (_v) return _v;
  let rows: any[] = [];
  if (process.env.FOL_VIDEOS_FIXTURE) rows = JSON.parse(fs.readFileSync(process.env.FOL_VIDEOS_FIXTURE, 'utf8'));
  else if (process.env.FOL_L3_FIXTURE) { const fx = JSON.parse(fs.readFileSync(process.env.FOL_L3_FIXTURE, 'utf8')); rows = fx['rpc/fol_public_videos'] || []; }
  else if (process.env.FOL_DB === '1') {
    try {
      const r = await fetch(`${DB.url}/rest/v1/rpc/fol_public_videos`, { method: 'POST', headers: { apikey: DB.key, Authorization: `Bearer ${DB.key}`, 'content-type': 'application/json' }, body: '{}' });
      const j = r.ok ? await r.json() : []; rows = Array.isArray(j) ? j : [];
    } catch { rows = []; }
  }
  const out: Video[] = [];
  for (const r of rows) {
    const id = String(r?.id || ''), file = String(r?.file || '');
    if (!/^[A-Za-z0-9_-]{6,20}$/.test(id) || !/^lm-\d\d\.mp4$/.test(file)) continue;
    const event = EVENTS.find((e) => e.slug === r.slug); if (!event) continue;
    if (out.some((x) => x.slug === event.slug)) continue; // one video per situation
    const base = file.replace(/\.mp4$/, '');
    const g = areas().find((a) => a.slug === event.areas[0])?.group || 'כללי';
    out.push({
      id, file, slug: event.slug, event, at: String(r.at || ''), dur: DUR[file] || 30,
      title: `${event.t}? מה עושים קודם`,
      description: `${event.t}? הצעדים הראשונים בקצרה, בסרטון של פחות מדקה: ${event.d}`,
      poster: `videos/${base}.jpg`, og: `og/videos/${base}.jpg`, path: P.video(event.slug), topic: topicSlug(g), topicName: g,
    });
  }
  // newest first
  return (_v = out.sort((a, b) => b.at.localeCompare(a.at)));
}

export const videoFor = async (eventSlug: string) => (await videos()).find((v) => v.slug === eventSlug);
/** videos for an area page: situations whose areas include the area */
export const videosForArea = async (areaSlug: string) => (await videos()).filter((v) => v.event.areas.includes(areaSlug));
/** the video of a guide: the situation whose main guide is this article, else one whose first area is the article's first area */
export async function videoForArticle(artSlug: string, artAreas: string[]) {
  const vs = await videos();
  return vs.find((v) => v.event.art === artSlug) || vs.find((v) => artAreas[0] && v.event.areas[0] === artAreas[0]);
}
/** ISO 8601 duration, e.g. PT40S */
export const isoDur = (s: number) => `PT${Math.floor(s / 60) ? Math.floor(s / 60) + 'M' : ''}${s % 60}S`;
/** 0:40 */
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
