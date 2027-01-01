import { Link } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Button, c, Cover, f, H, P, Tags, TextLink } from '@/components/ui';
import { jobs, projects, site, skills } from '@/data/site';

export const generateMetadata = () => ({
  title: 'Challen Jerome Uykieng, web developer',
  description: 'Web developer in the Philippines with experience in data reporting and IT support for clients in Canada, the US and the UK.',
});
const px = (v: string) => v as unknown as number;

export default function Home() {
  return (
    <View style={{ gap: 20, paddingTop: 20 }}>
      <View style={s.hero}>
        <View id="hero-top" style={{ flexDirection: 'row', justifyContent: 'space-between', backgroundColor: c.bone }}>
          <View id="hero-copy" style={s.copy}>
            <H level={1} style={{ color: c.ink }}>I build websites, and I know the data behind them.</H>
            <P style={{ color: '#3b3c46', fontSize: 18, lineHeight: 27, maxWidth: 520 }}>
              Web developer in the Philippines. I am currently freelancing, and I take on full stack, backend, and mobile projects that are remote, contract-based, project-based, or full-time.
            </P>
          </View>
          <View id="portrait" style={[s.portrait, { mixBlendMode: 'multiply' }]}>
            <Image source={{ uri: '/images/challen.jpg' }} accessibilityLabel="Challen Jerome Uykieng" resizeMode="cover" style={{ width: '100%', height: '100%' }} />
          </View>
        </View>
        <View id="hero-foot" style={[s.foot, { clipPath: 'polygon(0 54px, 79% 0, 100% 24px, 100% 100%, 0 100%)' } as object]}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            <Button label="Email me" url={`mailto:${site.email}`} />
            <Button label="Download resume" url={site.cv} secondary download />
          </View>
        </View>
      </View>

      <View style={s.panel}>
        <View style={s.head}><H>Projects</H><TextLink href="/projects">See all {projects.length} projects</TextLink></View>
        <View style={s.grid}>
          {projects.slice(0, 3).map((p) => (
            <View key={p.slug} style={s.card}>
              <Link href={`/projects/${p.slug}`} aria-label={p.title} style={{ display: 'flex' as const, flexDirection: 'column' }}><View style={{ width: '100%' }}><Cover project={p} /></View></Link>
              <Link href={`/projects/${p.slug}`} style={s.title}>{p.title}</Link>
              <P style={{ fontSize: 16, lineHeight: 24 }}>{p.summary}</P>
            </View>
          ))}
        </View>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 20 }}>
        <View style={[s.panel, { flexGrow: 3, flexBasis: 'min(420px, 100%)' as never, flexShrink: 1, minWidth: 0 }]}>
          <View style={s.head}><H>Experience</H><TextLink href="/experience">See details</TextLink></View>
          {jobs.map((j) => (
            <View key={j.title} style={{ gap: 2 }}>
              <H level={3}>{j.title}</H>
              <P>{j.place}</P>
              <P style={{ color: c.text }}>{j.date}</P>
            </View>
          ))}
        </View>
        <View style={[s.panel, { flexGrow: 2, flexBasis: 'min(320px, 100%)' as never, flexShrink: 1, minWidth: 0 }]}>
          <View style={s.head}><H>About</H><TextLink href="/about">More about me</TextLink></View>
          <P>I studied Information Technology at Leyte Normal University as a DOST-SEI Scholar, and led my thesis team.</P>
          <P>I now freelance as a developer alongside my job in data reporting and IT support.</P>
        </View>
      </View>

      <View style={s.panel}>
        <View style={s.head}><H>Skills</H><TextLink href="/skills">See all skills</TextLink></View>
        <View style={s.grid}>
          {skills.map((k) => (
            <View key={k.name} style={{ flexGrow: 1, flexBasis: 230, gap: 12 }}>
              <H level={3}>{k.name}</H>
              <Tags items={k.items.slice(0, 5)} />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  hero: { backgroundColor: c.bone, borderRadius: 6, overflow: 'hidden' },
  copy: { flex: 1, paddingTop: 56, paddingLeft: 48, paddingBottom: 24, gap: 18, minWidth: 0 },
  portrait: { width: 330, aspectRatio: 0.74, marginRight: 72, marginTop: 20 },
  foot: { marginTop: -56, backgroundColor: c.mask, paddingHorizontal: 48, paddingTop: 82, paddingBottom: 30, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 20 },
  panel: { backgroundColor: c.panel, borderRadius: 6, padding: px('clamp(20px, 3vw, 32px)'), gap: 22 },
  head: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 26 },
  card: { flexGrow: 1, flexBasis: 270, minWidth: 0, gap: 8 },
  title: { fontFamily: f.display, fontSize: 20, lineHeight: 26, color: c.text, marginTop: 6, textDecorationLine: 'none' },
});
