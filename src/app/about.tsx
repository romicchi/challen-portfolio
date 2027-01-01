import { View } from 'react-native';
import { H, P, PageTitle, Points, TextLink } from '@/components/ui';

export const generateMetadata = () => ({ title: 'About | Challen Uykieng', description: 'About Challen Jerome Uykieng, web developer in the Philippines.' });

export default function About() {
  return (
    <View>
      <PageTitle title="About me" color="violet" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 64, rowGap: 40 }}>
        <View style={{ flexGrow: 2, flexShrink: 1, flexBasis: 'min(520px, 100%)' as never, gap: 18 }}>
          <P style={{ fontSize: 19, lineHeight: 30 }}>I’m Challen, a web developer in the Philippines. I like building things people actually use, whether that is a booking page for a cottage in Australia or a tool that saves someone from typing out a form.</P>
          <P>I freelance alongside my job as an IT helpdesk for a Canadian company. There, I prepare reports for its clients, fix problems for about 90 agents, and help keep everyone working when a system goes down. One report took me about 30 minutes when I started. It now takes 2.</P>
          <P>That job shapes how I build. I’ve seen what messy data does to a report, and I’ve sat beside people while the software got in their way.</P>
          <P>Web development is what I want to do most. I take on full stack, backend and mobile projects, from short contracts to full-time roles, and I’m happy to mix in data or IT support.</P>
          <TextLink href="/contact">Get in touch</TextLink>
        </View>
        <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 300, gap: 32 }}>
          <View style={{ gap: 6 }}>
            <H>Education</H>
            <P>Bachelor of Science in Information Technology, Leyte Normal University, 2020 to 2024</P>
          </View>
          <View style={{ gap: 12 }}>
            <H>Recognition</H>
            <Points color="violet" items={['DOST-SEI Scholar', 'Practicum Proficiency Award, Leyte Normal University', 'Third place, Research Pageant, Leyte Normal University', 'Certificate of Recognition, HMP Consulting Co.']} />
          </View>
        </View>
      </View>
    </View>
  );
}
