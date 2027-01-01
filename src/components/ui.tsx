import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import type { Project, Shot } from '@/data/site';

// Colors are CSS variables so that the theme can change without a flash. They are defined in app/+html.tsx.
export const c = {
  bg: 'var(--bg)', panel: 'var(--panel)', line: 'var(--line)', text: 'var(--text)', muted: 'var(--muted)',
  accent: 'var(--accent)', bone: 'var(--bone)', mask: 'var(--mask)', neon: 'var(--neon)', ink: '#12121c', onMask: '#e9e9e4',
};
export const f = {
  display: 'BricolageGrotesque_700Bold', body: 'HankenGrotesk_400Regular', strong: 'HankenGrotesk_600SemiBold',
};
const px = (v: string) => v as unknown as number;

export function H({ level = 2, children, style }: { level?: 1 | 2 | 3; children: ReactNode; style?: StyleProp<TextStyle> }) {
  return (
    <Text role="heading" aria-level={level} style={[s.h, level === 1 ? s.h1 : level === 2 ? s.h2 : s.h3, style]}>
      {children}
    </Text>
  );
}
export const P = ({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) => <Text style={[s.p, style]}>{children}</Text>;

export function TextLink({ href, children, color = c.accent }: { href: Href; children: ReactNode; color?: string }) {
  return <Link href={href} style={[s.link, { color }]}>{children}</Link>;
}
export function Button({ label, url, secondary, download }: { label: string; url: string; secondary?: boolean; download?: boolean }) {
  return (
    <Pressable
      role="link"
      // href and hrefAttrs are React Native Web props: they render a real <a>.
      {...({ href: url, hrefAttrs: download ? { download: true } : url.startsWith('http') ? { target: '_blank', rel: 'noopener' } : undefined } as object)}
      onPress={process.env.EXPO_OS === 'web' ? undefined : () => Linking.openURL(url)}
      style={[s.btn, secondary ? s.btn2 : s.btn1]}>
      <Text style={[s.btnText, { color: secondary ? c.onMask : c.ink }]}>{label}</Text>
    </Pressable>
  );
}
export function Picture({ shot, style, fill }: { shot: Shot; style?: StyleProp<ViewStyle>; fill?: boolean }) {
  return (
    <View style={[{ overflow: 'hidden', borderRadius: 4, backgroundColor: c.line, aspectRatio: fill ? undefined : shot.ratio }, style]}>
      <Image source={{ uri: shot.src }} accessibilityLabel={shot.alt} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
    </View>
  );
}
/** Project cover. Projects without screenshots show what the system handles instead. */
export function Cover({ project }: { project: Project }) {
  if (project.cover) return <Picture shot={project.cover} fill style={{ aspectRatio: 1.55 }} />;
  return (
    <View style={s.tile}>
      {project.tile?.map((t) => <Text key={t} style={s.tileText}>{t}</Text>)}
    </View>
  );
}
export function Points({ items }: { items: string[] }) {
  return (
    <View role="list" style={{ gap: 10 }}>
      {items.map((t) => (
        <View role="listitem" key={t} style={{ flexDirection: 'row', gap: 12 }}>
          <View style={s.dot} />
          <P style={{ flex: 1 }}>{t}</P>
        </View>
      ))}
    </View>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <View role="list" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {items.map((t) => <View role="listitem" key={t} style={s.tag}><Text style={s.tagText}>{t}</Text></View>)}
    </View>
  );
}
export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <View style={{ gap: 14, paddingTop: 52, paddingBottom: 36 }}>
      <H level={1}>{title}</H>
      {children ? <P style={{ fontSize: 19, lineHeight: 29, maxWidth: 640 }}>{children}</P> : null}
    </View>
  );
}

const s = StyleSheet.create({
  h: { fontFamily: f.display, color: c.text },
  h1: { fontSize: px('clamp(36px, 5.2vw, 60px)'), lineHeight: px('1.04'), letterSpacing: px('-0.025em') },
  h2: { fontSize: 25, lineHeight: 30, letterSpacing: px('-0.01em') },
  h3: { fontSize: 20, lineHeight: 26 },
  p: { fontFamily: f.body, color: c.muted, fontSize: 16.5, lineHeight: 26, maxWidth: 680 },
  link: { fontFamily: f.strong, fontSize: 16, lineHeight: 24, textDecorationLine: 'underline', textDecorationStyle: 'solid' },
  btn: { minHeight: 48, paddingHorizontal: 22, borderRadius: 4, justifyContent: 'center' },
  btn1: { backgroundColor: c.neon },
  btn2: { borderWidth: 1.5, borderColor: '#7b7c88' },
  btnText: { fontFamily: f.strong, fontSize: 16 },
  tile: { aspectRatio: 1.55, borderRadius: 4, backgroundColor: c.bone, padding: 20, justifyContent: 'flex-end', overflow: 'hidden' },
  tileText: { fontFamily: f.display, fontSize: px('clamp(26px, 2.8vw, 36px)'), lineHeight: px('1.08'), color: c.ink },
  dot: { width: 8, height: 8, marginTop: 9, backgroundColor: c.accent, transform: [{ skewX: '-20deg' }] },
  tag: { borderWidth: 1, borderColor: c.line, borderRadius: 3, paddingHorizontal: 11, paddingVertical: 5 },
  tagText: { fontFamily: f.body, fontSize: 15, color: c.text },
});
