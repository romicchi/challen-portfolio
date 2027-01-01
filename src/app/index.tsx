import { Link, type Href } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { data, lean, paint, ReportBars, Seen, Shards, Words } from '@/components/motion';
import { Button, c, Cover, f, H, P, Tags, TextLink } from '@/components/ui';
import { jobs, projects, site, skills } from '@/data/site';

export const generateMetadata = () => ({
  title: 'Challen Jerome Uykieng, web developer',
  description: 'Web developer in the Philippines with experience in data reporting and IT support for clients in Canada, the US and the UK.',
});
const px = (v: string) => v as unknown as number;
// Parts marked this way show only on phones or only on wider screens. The rules are in src/theme.ts.
const phone = data({ only: 'phone' });
const wide = data({ only: 'wide' });

/** Skills as a sentence-style list: everyday words after the first lose their capital, and names keep theirs. */
const list = (items: string[]) => items.map((t, i) => (i && /^(Dialers|[A-Z][a-z]+([ -][a-z]+)+)$/.test(t) ? t.toLowerCase() : t)).join(', ');

const Actions = () => (
  <View {...data({ cta: '' })} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
    <Button label="Email me" url={`mailto:${site.email}`} />
    <Button label="Download resume" url={site.cv} secondary download />
  </View>
);

/** A link under a section. On wider screens the same link sits beside the heading instead. */
const More = ({ href, children }: { href: Href; children: string }) => (
  <View {...phone}><Link href={href} style={s.more}>{children}</Link></View>
);

export default function Home() {
  const [turn, setTurn] = useState(0);
  return (
    <View id="home" style={{ gap: 20, paddingTop: 20 }}>
      <View id="hero" style={s.hero} {...lean}>
        <View id="hero-top" style={{ flexDirection: 'row', justifyContent: 'space-between', backgroundColor: c.bone }}>
          <View id="hero-copy" style={s.copy}>
            <H level={1} style={{ color: c.ink }}><Words>I build websites, and I know the data behind them.</Words></H>
            <View {...wide}>
              <P style={{ color: '#3b3c46', fontSize: 18, lineHeight: 27, maxWidth: 520 }}>
                Web developer in the Philippines. I am currently freelancing, and I take on full stack, backend, and mobile projects that are remote, contract-based, project-based, or full-time.
              </P>
            </View>
            <View {...phone}>
              <P style={{ color: s.onMask.color, lineHeight: 24 }}>Web developer in the Philippines, freelancing now and open to remote work.</P>
            </View>
          </View>
          <View id="portrait" style={s.portrait}>
            <Shards turn={turn} />
            <img id="portrait-img" src="/images/challen-cutout.webp?v=2" fetchPriority="high" alt="Challen Jerome Uykieng" width={960} height={1345} style={{ position: 'absolute', left: 50, top: 48, width: 390, height: 'auto' }} />
            <button id="shuffle" type="button" aria-label="Rearrange the shapes behind the portrait" onClick={() => setTurn(turn + 1)} />
          </View>
        </View>
        <View id="hero-foot" style={[s.foot, { clipPath: 'polygon(0 54px, 79% 0, 100% 24px, 100% 100%, 0 100%)' } as object]}>
          <Actions />
          <View {...phone} style={{ paddingTop: 8 }}>
            <P style={{ color: c.onMask, lineHeight: 25 }}>I take on full stack, backend and mobile projects: remote, contract-based, project-based or full-time.</P>
          </View>
        </View>
      </View>

      <View {...data({ panel: 'projects' })} style={s.panel}>
        <View style={s.head}><H>Projects</H><View {...wide}><TextLink href="/projects">See all {projects.length} projects</TextLink></View></View>
        <View style={s.grid}>
          {projects.slice(0, 3).map((p) => (
            <Seen key={p.slug} style={s.card}>
              <Link href={`/projects/${p.slug}`} aria-label={p.title} style={{ display: 'flex' as const, flexDirection: 'column' }}><View style={{ width: '100%' }}><Cover project={p} /></View></Link>
              <Link href={`/projects/${p.slug}`} style={s.title}>{p.title}</Link>
              <P style={{ fontSize: 16, lineHeight: 24 }}>{p.summary}</P>
            </Seen>
          ))}
        </View>
        <View {...phone}><Link href="/projects" style={s.all}>See all {projects.length} projects</Link></View>
      </View>

      <View id="report-panel" style={[s.panel, { backgroundColor: paint('lime'), paddingVertical: 40 }]}>
        <ReportBars>
          {(minutes, again) => (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', columnGap: 40, rowGap: 20 }}>
              <View id="report-number" aria-hidden style={{ flexDirection: 'row', alignItems: 'baseline', gap: 12, minWidth: 260 }}>
                <Text style={s.minutes}>{minutes}</Text>
                <View {...wide}><Text style={[s.title, { color: c.ink, fontSize: 28, lineHeight: 34 }]}>minutes</Text></View>
              </View>
              <View id="report-text" style={{ flexShrink: 1, flexGrow: 1, flexBasis: 320, maxWidth: 520, gap: 8 }}>
                <H style={{ color: c.ink }}>One report took 30 minutes. Now it takes 2.</H>
                <P style={{ color: c.ink }}>I cut a recurring client report at my IT helpdesk job by mastering its Excel workflow.</P>
              </View>
              <button id="again" type="button" onClick={again}>Run it again</button>
            </View>
          )}
        </ReportBars>
      </View>

      <View id="exp-about" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 20 }}>
        <View {...data({ panel: 'experience' })} style={[s.panel, { flexGrow: 3, flexBasis: 'min(420px, 100%)' as never, flexShrink: 1, minWidth: 0 }]}>
          <View style={s.head}><H>Experience</H><View {...wide}><TextLink href="/experience">See details</TextLink></View></View>
          {jobs.map((j) => (
            <View key={j.title} style={{ gap: 2 }}>
              <H level={3}>{j.title}</H>
              <P>{j.place}</P>
              <P style={{ color: c.text }}>{j.date}</P>
            </View>
          ))}
          <More href="/experience">See experience details</More>
        </View>
        <View id="about" {...data({ panel: 'about' })} style={[s.panel, { backgroundColor: paint('violet'), flexGrow: 2, flexBasis: 'min(320px, 100%)' as never, flexShrink: 1, minWidth: 0 }]}>
          <View style={s.head}><H style={{ color: c.ink }}>About</H><View {...wide}><TextLink href="/about" color={c.ink}>More about me</TextLink></View></View>
          <P style={{ color: c.ink }}>I studied Information Technology at Leyte Normal University as a DOST-SEI Scholar, and led my thesis team.</P>
          <P style={{ color: c.ink }}>I now freelance as a developer alongside my job in data reporting and IT support.</P>
          <More href="/about">More about me</More>
        </View>
      </View>

      <View id="skills" {...data({ panel: 'skills' })} style={s.panel}>
        <View style={s.head}><H>Skills</H><View {...wide}><TextLink href="/skills">See all skills</TextLink></View></View>
        <View style={s.grid}>
          {skills.map((k) => (
            <Seen key={k.name} style={{ flexGrow: 1, flexBasis: 230, gap: 12 }}>
              <View {...wide} style={{ gap: 12 }}>
                <H level={3}>{k.name}</H>
                <Tags items={k.items.slice(0, 5)} color={k.color} />
              </View>
              <View {...phone} style={{ gap: 2 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  {/* Lime is kept for links and buttons on phones. */}
                  <View style={[s.mark, { backgroundColor: paint(k.color === 'lime' ? 'sun' : k.color) }]} />
                  <H level={3}>{k.name}</H>
                </View>
                <P style={{ color: c.text }}>{list(k.items.slice(0, 5))}</P>
              </View>
            </Seen>
          ))}
        </View>
        <More href="/skills">See all skills</More>
      </View>

      <View id="closing" {...phone} style={{ backgroundColor: c.mask, gap: 18 }}>
        <H style={{ color: '#f2f2ee', fontSize: 34, lineHeight: 36 }}>Have a project or a role in mind?</H>
        <Actions />
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  onMask: { color: '#c9cad0' },
  more: { alignSelf: 'flex-start', fontFamily: f.strong, fontSize: 16, lineHeight: 44, color: c.accent, textDecorationLine: 'underline' },
  all: { height: 48, lineHeight: 45, borderWidth: 1.5, borderColor: 'var(--edge)', borderRadius: 4, textAlign: 'center', fontFamily: f.strong, fontSize: 16, color: c.text, textDecorationLine: 'none' },
  mark: { width: 12, height: 12, transform: [{ skewX: '-20deg' }] },
  hero: { backgroundColor: c.mask, borderRadius: 6, overflow: 'hidden' },
  copy: { flex: 1, paddingTop: 56, paddingLeft: 48, paddingBottom: 24, gap: 18, minWidth: 0 },
  portrait: { width: 490, height: 490 },
  foot: { marginTop: -56, backgroundColor: c.mask, paddingHorizontal: 48, paddingTop: 82, paddingBottom: 30, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 20 },
  panel: { backgroundColor: c.panel, borderRadius: 6, padding: px('clamp(20px, 3vw, 32px)'), gap: 22 },
  head: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 26 },
  card: { flexGrow: 1, flexBasis: 270, minWidth: 0, gap: 8 },
  minutes: { fontFamily: f.display, fontSize: px('clamp(96px, 13vw, 150px)'), lineHeight: px('0.8'), letterSpacing: px('-0.04em'), color: c.ink, fontVariant: ['tabular-nums'] },
  title: { fontFamily: f.display, fontSize: 20, lineHeight: 26, color: c.text, marginTop: 6, textDecorationLine: 'none' },
});
