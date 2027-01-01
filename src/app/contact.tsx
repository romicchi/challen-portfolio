import { View } from 'react-native';
import { Button, c, H, P, PageTitle } from '@/components/ui';
import { site } from '@/data/site';

export const generateMetadata = () => ({ title: 'Contact | Challen Uykieng', description: 'Email Challen Uykieng about freelance or full-time work.' });

export default function Contact() {
  return (
    <View>
      <PageTitle title="Contact">Tell me what you need built, reported or fixed. I’m open to remote freelance and full-time work.</PageTitle>
      <View style={{ backgroundColor: c.mask, borderRadius: 6, padding: 28, gap: 20, alignItems: 'flex-start' }}>
        <View style={{ gap: 4 }}>
          <H style={{ color: c.onMask, fontSize: 'clamp(20px, 4vw, 30px)' as never, lineHeight: 38 }}>{site.email}</H>
          <P style={{ color: '#b3b4ba' }}>{site.location}</P>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <Button label="Email me" url={`mailto:${site.email}`} />
          <Button label="Download resume" url={site.cv} secondary download />
          {site.showGithub ? <Button label="View GitHub" url={site.github} secondary /> : null}
        </View>
      </View>
    </View>
  );
}
