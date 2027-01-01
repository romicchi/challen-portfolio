import { Link } from 'expo-router';
import { View } from 'react-native';
import { c, Cover, f, P, PageTitle } from '@/components/ui';
import { Seen } from '@/components/motion';
import { projects } from '@/data/site';

export const generateMetadata = () => ({ title: 'Projects | Challen Uykieng', description: 'Client websites, internal systems and machine learning tools built by Challen Uykieng.' });

export default function Projects() {
  return (
    <View>
      <PageTitle title="Projects" color="coral">Client websites, internal systems and tools that read documents. Each page says which parts were mine.</PageTitle>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 32, rowGap: 48 }}>
        {projects.map((p) => (
          <Seen key={p.slug} style={{ flexGrow: 1, flexBasis: "min(440px, 100%)" as never, maxWidth: 554, minWidth: 0, gap: 8 }}>
            <Link href={`/projects/${p.slug}`} aria-label={p.title} style={{ display: 'flex' as const, flexDirection: 'column' }}><View style={{ width: '100%' }}><Cover project={p} /></View></Link>
            <Link href={`/projects/${p.slug}`} style={{ fontFamily: f.display, fontSize: 25, lineHeight: 31, color: c.text, marginTop: 8, textDecorationLine: 'none' }}>{p.title}</Link>
            <P>{p.summary}</P>
            <P style={{ color: c.text }}>{p.kind}, {p.date}</P>
          </Seen>
        ))}
      </View>
    </View>
  );
}
