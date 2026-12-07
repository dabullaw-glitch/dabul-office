// The brand mark (map pin + scales of justice) on a 32 x 32 grid. Used by the logo, the favicon, covers and seals.
export const MARK = (pin: string, mark: string) =>
  `<path d="M16 30.6c-.5 0-1-.3-1.3-.7C11.2 25.3 5.2 18.6 5.2 12.6a10.8 10.8 0 0 1 21.6 0c0 6-6 12.7-9.5 17.3-.3.4-.8.7-1.3.7z" style="fill:${pin}" fill="${pin}"/>`
  + `<g fill="none" stroke="${mark}" style="stroke:${mark}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M16 6.6v11.2M12.6 18.3h6.8M10 9.2h12M10 9.2 8 13.6M10 9.2l2 4.4M22 9.2l-2 4.4M22 9.2l2 4.4"/></g>`
  + `<g fill="${mark}" style="fill:${mark}"><path d="M7.4 13.6h5.2a2.6 2.6 0 0 1-5.2 0zM19.4 13.6h5.2a2.6 2.6 0 0 1-5.2 0z"/><circle cx="16" cy="6.4" r="1.15"/></g>`;
