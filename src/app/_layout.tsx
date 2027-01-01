import { useFonts } from 'expo-font';
import { Slot, usePathname } from 'expo-router';
import { useEffect, useRef } from 'react';
import { ScrollView, View, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollViewInstance } from 'react-native';
import { Header } from '@/components/header';
import { Wipe } from '@/components/motion';
import { c, P } from '@/components/ui';
import { site } from '@/data/site';

export default function Layout() {
  useFonts({
    BricolageGrotesque_700Bold: require('@expo-google-fonts/bricolage-grotesque/700Bold/BricolageGrotesque_700Bold.ttf'),
    HankenGrotesk_400Regular: require('@expo-google-fonts/hanken-grotesk/400Regular/HankenGrotesk_400Regular.ttf'),
    HankenGrotesk_600SemiBold: require('@expo-google-fonts/hanken-grotesk/600SemiBold/HankenGrotesk_600SemiBold.ttf'),
  });
  const scroll = useRef<ScrollViewInstance>(null);
  const path = usePathname();
  useEffect(() => scroll.current?.scrollTo({ y: 0, animated: false }), [path]);
  const progress = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset: o, contentSize: z, layoutMeasurement: m } = e.nativeEvent;
    document.documentElement.style.setProperty('--p', String(Math.min(1, o.y / Math.max(1, z.height - m.height))));
  };
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Header />
      <ScrollView ref={scroll} onScroll={progress} scrollEventThrottle={16} contentContainerStyle={{ flexGrow: 1 }}>
        <View role="main" style={{ width: '100%', maxWidth: 1180, marginHorizontal: 'auto', paddingHorizontal: 20, flexGrow: 1 }}>
          <Slot />
        </View>
        <View role="contentinfo" style={{ width: '100%', maxWidth: 1180, marginHorizontal: 'auto', paddingHorizontal: 20, paddingTop: 64, paddingBottom: 32 }}>
          <P style={{ fontSize: 15 }}>© {new Date().getFullYear()} {site.name}</P>
        </View>
      </ScrollView>
      <Wipe />
    </View>
  );
}
