import { Redirect, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Button, c, H, P, PageTitle, Picture, Points, Tags, TextLink } from '@/components/ui';
import { Seen } from '@/components/motion';
import { projects } from '@/data/site';

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export const generateMetadata = (_: unknown, params: Record<string, string | string[]>) => {
  const p = projects.find((x) => x.slug === params.slug);
  return { title: `${p?.title ?? 'Project'} | Challen Uykieng`, description: p?.summary };
};
const Fact = ({ name, value }: { name: string; value: string }) => (
  <View style={{ gap: 1 }}><H level={3} style={{ fontSize: 17 }}>{name}</H><P>{value}</P></View>
);

export default function ProjectPage() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) return <Redirect href="/projects" />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const tall = p.shots.some((x) => x.ratio < 1);
  return (
    <View>
      <PageTitle title={p.title} color={p.color}>{p.summary}</PageTitle>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 64, rowGap: 36 }}>
        <View style={{ flexGrow: 2, flexShrink: 1, flexBasis: 'min(520px, 100%)' as never, gap: 18 }}>
          {p.body.map((t) => <P key={t}>{t}</P>)}
          <H style={{ marginTop: 14 }}>What I did</H>
          <Points color={p.color} items={p.did} />
        </View>
        <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 280, gap: 18, alignItems: 'flex-start' }}>
          <Fact name="My role" value={p.role} />
          <Fact name="Type" value={p.kind} />
          <Fact name="When" value={p.date} />
          <Fact name="Status" value={p.status} />
          <Seen><Tags items={p.stack} color={p.color} /></Seen>
          {p.link ? <Button label={p.link.label} url={p.link.url} /> : null}
        </View>
      </View>
      {p.shots.length ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 32, marginTop: 56 }}>
          {p.shots.map((x) => (
            <View key={x.src} style={{ flexGrow: 1, flexShrink: 1, flexBasis: (tall ? 'min(440px, 100%)' : '100%') as never, gap: 10 }}>
              <Picture shot={x} style={{ borderWidth: 1, borderColor: c.line }} />
              {x.caption ? <P>{x.caption}</P> : null}
            </View>
          ))}
        </View>
      ) : null}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, marginTop: 56, borderTopWidth: 1, borderColor: c.line, paddingTop: 24 }}>
        <TextLink href="/projects">All projects</TextLink>
        <TextLink href={`/projects/${next.slug}`}>Next: {next.title}</TextLink>
      </View>
    </View>
  );
}
