import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

// Palette taken from the masked skull artwork: bone, ink, navy mask and neon green.
const css = `
:root{--bg:#0c0c10;--panel:#15151f;--line:#2c2c3a;--text:#edede8;--muted:#b3b4ba;--accent:#9be82f;--bone:#d6d6d1;--mask:#171724;--neon:#9be82f;color-scheme:dark}
:root[data-theme=light]{--bg:#dededa;--panel:#ebebe7;--line:#b9b9b4;--text:#12121c;--muted:#43444d;--accent:#2c6409;--bone:#f2f2ee;--mask:#171724;--neon:#9be82f;color-scheme:light}
body{background:var(--bg)}
#nav-button{display:none}
a:focus-visible,[role=button]:focus-visible,[role=link]:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
@media(max-width:820px){#nav-wide{display:none}#nav-button{display:flex}#hero-top{flex-direction:column!important}#hero-copy{flex:none!important;padding:36px 22px 0!important}#portrait{width:74%!important;max-width:300px;align-self:center;margin:12px 0 0!important}#hero-foot{padding:64px 22px 26px!important;clip-path:polygon(0 34px,50% 0,100% 34px,100% 100%,0 100%)!important}}
@media(min-width:821px){#nav-small{display:none}}
`;
const theme = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function Root({ children }: PropsWithChildren) {
  const { headNodes, bodyNodes } = useServerDocumentContext();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <ScrollViewStyleReset />
        {headNodes}
        <script dangerouslySetInnerHTML={{ __html: theme }} />
      </head>
      <body>
        {children}
        {bodyNodes}
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </body>
    </html>
  );
}
