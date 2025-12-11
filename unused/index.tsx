import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';
import { HelloWave } from '@/components/hello-wave';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { TText } from '@/components/themed-text';
import { TView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
    return (
        <ParallaxScrollView headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }} headerImage={<Image source={require('@/assets/images/partial-react-logo.png')} style={styles.reactLogo} />}>
            <TView style={styles.titleContainer}>
                <TText type="title">Hi Arica!</TText>

                <HelloWave />
            </TView>

            <TView style={styles.stepContainer}>
                <TText type="subtitle">Step 1: Try it</TText>

                <TText>Edit <TText type="defaultSemiBold">app/(tabs)/index.tsx</TText> to see changes. Press <TText type="defaultSemiBold">{Platform.select({ ios: 'cmd + d', android: 'cmd + m', web: 'F12' })}</TText> to open developer tools.</TText>
            </TView>

            <TView style={styles.stepContainer}>
                <Link href="/modal">
                    <Link.Trigger><TText type="subtitle">Step 2: Explore</TText></Link.Trigger>
                    <Link.Preview />
                    <Link.Menu>
                        <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
                        <Link.MenuAction title="Share" icon="square.and.arrow.up" onPress={() => alert('Share pressed')} />
                        <Link.Menu title="More" icon="ellipsis"><Link.MenuAction title="Delete" icon="trash" destructive onPress={() => alert('Delete pressed')} /></Link.Menu>
                    </Link.Menu>
                </Link>

                <TText>{`Tap the Explore tab to learn more about what's included in this starter app.`}</TText>
            </TView>

            <TView style={styles.stepContainer}>
                <TText type="subtitle">Step 3: Get a fresh start</TText>

                <TText>{`When you're ready, run `}<TText type="defaultSemiBold">npm run reset-project</TText> to get a fresh <TText type="defaultSemiBold">app</TText> directory. This will move the current <TText type="defaultSemiBold">app</TText> to <TText type="defaultSemiBold">app-example</TText>.</TText>
            </TView>
        </ParallaxScrollView>
    );
}

const styles = StyleSheet.create({
    titleContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    stepContainer: { gap: 8, marginBottom: 8 },
    reactLogo: { height: 178, width: 290, bottom: 0, left: 0, position: 'absolute' }
});
