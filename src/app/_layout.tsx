import { useFonts } from 'expo-font';
import { Slot, usePathname } from 'expo-router';
import { useEffect, useRef } from 'react';
import { ScrollView, View, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollViewInstance } from 'react-native';
import { Header } from '@/components/header';
import { data, Wipe } from '@/components/motion';
import { c, P } from '@/components/ui';
import { site } from '@/data/site';

export default function Layout() {
  useFonts({
    BricolageGrotesque_700Bold: require('../../assets/fonts/BricolageGrotesque_700Bold.ttf'),
    HankenGrotesk_400Regular: require('../../assets/fonts/HankenGrotesk_400Regular.ttf'),
    HankenGrotesk_600SemiBold: require('../../assets/fonts/HankenGrotesk_600SemiBold.ttf'),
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
        <View id="footer" role="contentinfo" {...data({ home: path === '/' ? 'yes' : 'no' })} style={{ width: '100%', maxWidth: 1180, marginHorizontal: 'auto', paddingHorizontal: 20, paddingTop: 64, paddingBottom: 32 }}>
          <P style={{ fontSize: 15 }}>© {new Date().getFullYear()} {site.name}</P>
        </View>
      </ScrollView>
      <Wipe />
    </View>
  );
}
