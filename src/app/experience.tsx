import { View } from 'react-native';
import { c, H, P, PageTitle, Picture, Points } from '@/components/ui';
import { jobs } from '@/data/site';

export const generateMetadata = () => ({ title: 'Experience | Challen Uykieng', description: 'Data reporting, IT support and web development work by Challen Uykieng.' });

export default function Experience() {
  return (
    <View>
      <PageTitle title="Experience" color="sun">Two and a half years of data reporting and IT support, after an internship in web development.</PageTitle>
      {jobs.map((j) => (
        <View key={j.title} style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 48, rowGap: 18, borderTopWidth: 1, borderColor: c.line, paddingVertical: 32 }}>
          <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 300, gap: 6 }}>
            <H>{j.title}</H>
            <P>{j.place}</P>
            <P style={{ color: c.text }}>{j.date}</P>
          </View>
          <View style={{ flexGrow: 2, flexShrink: 1, flexBasis: 'min(460px, 100%)' as never }}><Points color="sun" items={j.points} /></View>
        </View>
      ))}
      <View style={{ maxWidth: 640, gap: 10 }}>
        <Picture shot={{ src: '/images/hmp-certificate.jpg', alt: 'Certificate of Recognition from HMP Consulting Co. for completing the Berliner Brotfabrik website, 6 May 2024', ratio: 2000 / 1414 }} />
        <P>Certificate of Recognition from HMP Consulting Co., May 2024</P>
      </View>
    </View>
  );
}
