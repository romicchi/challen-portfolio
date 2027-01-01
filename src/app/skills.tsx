import { View } from 'react-native';
import { c, H, P, PageTitle, Tags } from '@/components/ui';
import { Seen } from '@/components/motion';
import { skills } from '@/data/site';

export const generateMetadata = () => ({ title: 'Skills | Challen Uykieng', description: 'Web development, data reporting, machine learning and IT support skills.' });

export default function Skills() {
  return (
    <View>
      <PageTitle title="Skills" color="sky">Everything here comes from a job, a client project or my thesis.</PageTitle>
      {skills.map((k) => (
        <Seen key={k.name} style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 48, rowGap: 16, borderTopWidth: 1, borderColor: c.line, paddingVertical: 30 }}>
          <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 300, gap: 4 }}><H>{k.name}</H><P>{k.note}</P></View>
          <View style={{ flexGrow: 2, flexShrink: 1, flexBasis: 'min(460px, 100%)' as never }}><Tags items={k.items} color={k.color} /></View>
        </Seen>
      ))}
    </View>
  );
}
