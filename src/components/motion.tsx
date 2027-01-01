import { usePathname } from 'expo-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

// The CSS for everything here is in src/theme.ts. Visitors who ask their device for less motion get the still version.
export type Color = 'lime' | 'coral' | 'violet' | 'sun' | 'sky';
export const paint = (color: Color) => `var(--${color})`;
const order: Color[] = ['violet', 'coral', 'sun', 'sky', 'lime'];

/** Adds data attributes and CSS variables, which React Native's types do not know about. */
export const data = (attrs: Record<string, string>) => ({ dataSet: attrs }) as object;
export const vars = (v: Record<string, string | number>) => v as never;

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True once the element has been scrolled into view. */
function useSeen(amount: number) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: amount });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [amount]);
  return [ref, seen] as const;
}

/** Tags and project covers inside this animate when it scrolls into view. */
export function Seen({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const [ref, seen] = useSeen(0.15);
  return <View ref={ref as never} {...data({ in: seen ? 'yes' : 'no' })} style={style}>{children}</View>;
}

const shapes = [
  'polygon(0 18%, 100% 0, 78% 100%)',
  'polygon(12% 0, 100% 30%, 64% 100%, 0 72%)',
  'polygon(0 0, 100% 44%, 22% 100%)',
  'polygon(30% 0, 100% 12%, 70% 88%, 0 100%)',
  'polygon(50% 0, 100% 100%, 0 70%)',
  'polygon(0 30%, 100% 0, 86% 62%, 20% 100%)',
];
// Each arrangement lists left %, top %, width % and rotation for the six shapes.
const layouts = [
  [[4, 6, 52, 0], [50, 2, 46, 8], [58, 42, 42, 0], [0, 48, 40, -6], [36, -6, 26, 20], [84, 30, 17, 0]],
  [[46, 0, 54, 40], [2, 12, 44, -20], [0, 50, 44, 60], [62, 46, 38, 30], [80, -4, 20, 80], [-4, 2, 18, -30]],
  [[18, -4, 60, 90], [60, 40, 40, 70], [0, 20, 36, -40], [64, 0, 36, 50], [2, 62, 30, 10], [88, 34, 14, 120]],
];
export function Shards({ turn = 0, skip }: { turn?: number; skip?: Color }) {
  const colors = order.filter((x) => x !== skip);
  return (
    <div className="shards" aria-hidden>
      {layouts[turn % layouts.length].map(([x, y, w, r], i) => (
        <div key={i} className="shard" style={vars({ left: `${x}%`, top: `${y}%`, width: `${w}%`, rotate: `${r}deg`, '--d': [14, 22, 30, 18, 42, 54][i], '--i': i, '--fx': `${(i % 2 ? 1 : -1) * 160}px`, '--fy': `${(i % 3 - 1) * 200}px` })}>
          <i style={{ clipPath: shapes[i], backgroundColor: paint(colors[(i + turn) % colors.length]) }} />
        </div>
      ))}
    </div>
  );
}

/** Spread on a View so that the shapes inside it lean towards the pointer. */
export const lean = {
  onPointerMove: (e: { currentTarget: unknown; nativeEvent: unknown }) => {
    const el = e.currentTarget as HTMLElement;
    const { clientX, clientY } = e.nativeEvent as PointerEvent;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (((clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty('--my', (((clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  },
} as object;

/** Splits a headline into words that land one after another. */
export const Words = ({ children }: { children: string }) => (
  <>{children.split(' ').map((w, i) => <span key={i}><span data-word="" style={vars({ '--i': i })}>{w}</span>{' '}</span>)}</>
);

/** Bands of color that sweep off the screen after moving to another page. */
export function Wipe() {
  const path = usePathname();
  const first = useRef(path);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (first.current === path) return;
    first.current = '';
    setN((x) => x + 1);
  }, [path]);
  if (!n) return null;
  return (
    <div id="wipe" key={n} aria-hidden>
      {[0, 1, 2].map((i) => <i key={i} style={{ backgroundColor: paint(order[(n + i) % order.length]), animationDelay: `${i * 70}ms`, zIndex: -i }} />)}
    </div>
  );
}

/** Thirty bars, one per minute. All but two drop once the panel is in view. */
export function ReportBars({ children }: { children: (minutes: number, again: () => void) => ReactNode }) {
  const [ref, seen] = useSeen(0.6);
  const [left, setLeft] = useState(2);
  const [run, setRun] = useState(0);
  useEffect(() => { if (!still()) setLeft(30); }, []);
  useEffect(() => {
    if (!seen || still()) return;
    setLeft(30);
    let id = 0;
    const wait = setTimeout(() => {
      id = window.setInterval(() => setLeft((m) => { if (m <= 3) clearInterval(id); return Math.max(2, m - 1); }), 50);
    }, 600);
    return () => { clearTimeout(wait); clearInterval(id); };
  }, [seen, run]);
  return (
    <View id="report" ref={ref as never} style={{ gap: 26 }}>
      {children(left, () => setRun((x) => x + 1))}
      <div className="bars" aria-hidden>{Array.from({ length: 30 }, (_, i) => <i key={i} className={i < left ? '' : 'gone'} />)}</div>
    </View>
  );
}
