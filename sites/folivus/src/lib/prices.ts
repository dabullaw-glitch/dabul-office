// THE ONE SOURCE of the prices printed on the site (22.12.2026): src/data/plans.json. Yearly prices are price_year of each
// plan and add-on, monthly prices and article packs are under "monthly". The build switch monthly.enabled decides the wording:
// off = the yearly text as it always was, on = the monthly price first and the yearly price second.
import plansRaw from '../data/plans.json';
declare const __MONTHLY__: boolean;
export const MONTHLY: boolean = __MONTHLY__;
const D = plansRaw.monthly, items = [...plansRaw.plans, ...plansRaw.addons] as { id: string; price_year?: number }[];
export const num = (n: number) => n.toLocaleString('en-US');
const need = (n: number | undefined, id: string) => { if (!(Number(n) > 0)) throw new Error('no price for ' + id + ' in src/data/plans.json'); return Number(n); };
export const priceYear = (id: string) => need(items.find((x) => x.id === id)?.price_year, id);
export const priceMonth = (id: string) => need((D.price_month as Record<string, number>)[id], id);
/** "990 ₪ לשנה", or with the switch on "99 ₪ לחודש, או 990 ₪ לשנה" */
export const per = (id: string) => (MONTHLY ? `${num(priceMonth(id))} ₪ לחודש, או ${num(priceYear(id))} ₪ לשנה` : `${num(priceYear(id))} ₪ לשנה`);
export const PACKS = D.packs, WRITE = D.write_price, ARTICLE = need(D.packs[0].price, 'articles-1');
/** the plan id behind "publish an article" links */
export const ARTICLE_PLAN = MONTHLY ? 'articles-1' : 'sponsored-article';
