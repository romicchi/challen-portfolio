import { Link, usePathname, type Href } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { data, paint, vars, type Color } from './motion';
import { c, f } from './ui';
import { site } from '@/data/site';

const links: { label: string; href: Href; color: Color }[] = [
  { label: 'Projects', href: '/projects', color: 'coral' },
  { label: 'Experience', href: '/experience', color: 'sun' },
  { label: 'Skills', href: '/skills', color: 'sky' },
  { label: 'About', href: '/about', color: 'violet' },
  { label: 'Contact', href: '/contact', color: 'lime' },
];

/** Shows the theme the button switches to: a sun in dark mode, a moon in light mode. */
function ThemeIcon({ moon }: { moon: boolean }) {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={c.text} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {moon ? (
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      ) : (
        <>
          <circle cx={12} cy={12} r={4} />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </>
      )}
    </svg>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => setLight(document.documentElement.dataset.theme === 'light'), []);
  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? 'light' : 'dark';
    try { localStorage.setItem('theme', next ? 'light' : 'dark'); } catch {}
  };
  const items = links.map((l) => {
    const on = path.startsWith(l.href as string);
    return (
      <Link key={l.label} href={l.href} aria-current={on ? 'page' : undefined} {...data({ nav: on ? 'on' : 'off' })} style={[s.link, on && s.on, vars({ '--c': paint(l.color) })]}>
        {l.label}
      </Link>
    );
  });
  return (
    <View role="banner" style={s.bar}>
      <View id="header-row" style={s.row}>
        <Link href="/" style={s.name}>
          <span data-only="wide">{site.name}</span>
          <span data-only="phone">{site.shortName}</span>
        </Link>
        <View id="nav-wide" role="navigation" aria-label="Main" style={s.nav}>{items}</View>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          <Pressable id="theme-button" role="button" aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} onPress={toggle} style={[s.btn, s.iconBtn]}>
            <ThemeIcon moon={light} />
          </Pressable>
          <Pressable id="nav-button" role="button" aria-expanded={open} onPress={() => setOpen(!open)} style={s.btn}>
            <Text style={s.btnText}>{open ? 'Close' : 'Menu'}</Text>
          </Pressable>
        </View>
      </View>
      <div id="progress" aria-hidden />
      {open ? <View id="nav-small" role="navigation" aria-label="Main" style={s.small}>{items}</View> : null}
    </View>
  );
}
const s = StyleSheet.create({
  bar: { borderBottomWidth: 1, borderColor: c.line, backgroundColor: c.bg, zIndex: 2 },
  row: { width: '100%', maxWidth: 1180, marginHorizontal: 'auto', paddingHorizontal: 20, minHeight: 68, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  name: { fontFamily: f.display, fontSize: 20, color: c.text, textDecorationLine: 'none' },
  nav: { flexDirection: 'row', gap: 26, alignItems: 'center' },
  small: { paddingHorizontal: 20, paddingBottom: 20, gap: 4, alignItems: 'flex-start' },
  link: { fontFamily: f.strong, fontSize: 16, lineHeight: 40, color: c.muted, textDecorationLine: 'none' },
  on: { color: c.text },
  btn: { minHeight: 42, paddingHorizontal: 13, justifyContent: 'center', borderRadius: 4, borderWidth: 1, borderColor: c.line },
  iconBtn: { width: 42, paddingHorizontal: 0, alignItems: 'center' },
  btnText: { fontFamily: f.strong, fontSize: 15, color: c.text },
});
