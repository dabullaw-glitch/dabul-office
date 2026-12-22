// 22.12.2026 (owner): Google Analytics and Google AdSense for lawmap.co.il. All the ids are public (they are in the page).
// Rules: nothing here runs before the visitor agrees in the cookie bar (SiteTools: "stats" for Analytics, "marketing" for
// the ads), nothing runs in the preview, and never on the pages below (sign-in, orders, admin, forms with personal details).
export const GA_ID = 'G-RJ6VWVLWFD';
export const ADS_CLIENT = 'ca-pub-1818310219775941';
// ad units (AdSense, by ad unit). An empty id = that place shows nothing.
export const ADS_SLOTS: Record<string, string> = { mid: '1898033730', end: '7618611774' };
const PRIVATE = ['order', 'portal', 'review', 'admin', 'claim', 'removal', 'optout', 'addFirm', 'contact'];
import { P } from './routes';
export const isPrivatePath = (path: string) => PRIVATE.some((k) => path.startsWith(P.page(k as any)));
