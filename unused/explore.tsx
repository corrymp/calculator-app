import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';
import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { TText } from '@/components/themed-text';
import { TView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
export default function TabTwoScreen() {
    return (
        <ParallaxScrollView headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }} headerImage={<IconSymbol size={310} color="#808080" name="chevron.left.forwardslash.chevron.right" style={styles.headerImage} />}>
            <TView style={styles.titleContainer}><TText type="title" style={{ fontFamily: Fonts.rounded }}>Explore everything</TText></TView>

            <TText>This app includes example code to help you get started.</TText>

            <Collapsible title="File-based routing">
                <TText>
                    This app has two screens:{' '}
                    <TText type="defaultSemiBold">app/(tabs)/index.tsx</TText> and{' '}
                    <TText type="defaultSemiBold">app/(tabs)/explore.tsx</TText>
                </TText>

                <TText>The layout file in <TText type="defaultSemiBold">app/(tabs)/_layout.tsx</TText> sets up the tab navigator.</TText>

                <ExternalLink href="https://docs.expo.dev/router/introduction"><TText type="link">Learn more</TText></ExternalLink>
            </Collapsible>

            <Collapsible title="Android, iOS, and web support"><TText>You can open this project on Android, iOS, and the web. To open the web version, press <TText type="defaultSemiBold">w</TText> in the terminal running this project.</TText></Collapsible>

            <Collapsible title="Images">
                <TText>For static images, you can use the <TText type="defaultSemiBold">@2x</TText> and <TText type="defaultSemiBold">@3x</TText> suffixes to provide files for different screen densities</TText>

                <Image source={require('@/assets/images/react-logo.png')} style={{ width: 100, height: 100, alignSelf: 'center' }} />

                <ExternalLink href="https://reactnative.dev/docs/images"><TText type="link">Learn more</TText></ExternalLink>
            </Collapsible>

            <Collapsible title="Light and dark mode components">
                <TText>
                    This template has light and dark mode support. The{' '}
                    <TText type="defaultSemiBold">useColorScheme()</TText> hook lets you inspect
                    what the user&apos;s current color scheme is, and so you can adjust UI colors accordingly.
                </TText>

                <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/"><TText type="link">Learn more</TText></ExternalLink>
            </Collapsible>

            <Collapsible title="Animations">
                <TText>This template includes an example of an animated component. The <TText type="defaultSemiBold">components/HelloWave.tsx</TText> component uses the powerful <TText type="defaultSemiBold" style={{ fontFamily: Fonts.mono }}>react-native-reanimated</TText> library to create a waving hand animation.</TText>

                {Platform.select({ ios: (<TText>The <TText type="defaultSemiBold">components/ParallaxScrollView.tsx</TText>{' '}component provides a parallax effect for the header image.</TText>) })}
            </Collapsible>

        </ParallaxScrollView>
    );
}

const styles = StyleSheet.create({
    headerImage: { color: '#808080', bottom: -90, left: -35, position: 'absolute' },
    titleContainer: { flexDirection: 'row', gap: 8 }
});
