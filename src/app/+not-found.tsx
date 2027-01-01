import { View } from 'react-native';
import { PageTitle, TextLink } from '@/components/ui';

export default function NotFound() {
  return (
    <View>
      <PageTitle title="Page not found" color="coral">This address doesn’t match any page here.</PageTitle>
      <TextLink href="/">Go to the home page</TextLink>
    </View>
  );
}
