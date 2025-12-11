import { Body, Div, Main, P } from "@/components/elements";
import React, { useState, useEffect, useRef } from 'react';
import { CameraView, CameraMode, CameraType, useCameraPermissions } from 'expo-camera';
import { View, Text, Button, ActivityIndicator, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";

export default function PhotoView() {
    return (
        <Body>
            <Camera />
        </Body>
    );
}

function Camera() {
    const [facing, setFacing] = useState<CameraType>('back');
    const [perms, requestPerms] = useCameraPermissions();
    const [uri, setUri] = useState<string | null>(null);
    const ref = useRef<CameraView>(null);

    if (!perms) {
        return (
            <Div>
                <ActivityIndicator size={'small'} color='#22b14c' />
                <P>Loading...</P>
            </Div>
        );
    }

    if (!perms.granted) {
        return (
            <Div style={{
                margin: 'auto'
            }}>
                <P>This app requires permission to use your camera to function.</P>
                <Button title='Grant permission' onPress={requestPerms} />
            </Div>
        );
    }

    function toggleCameraFacing() {
        setFacing(current => current === 'back' ? 'front' : 'back');
    }

    async function takePicture() {
        const photo = await ref.current?.takePictureAsync();
        if (photo?.uri) setUri(photo.uri);
    }

    function RenderPicture({ uri }: { uri: string; }) {
        return (
            <Div>
                <Image source={{ uri }} contentFit="contain" style={{ width: 300, aspectRatio: 1 }} />
                <Button title="Another one" onPress={() => setUri(null)}></Button>
            </Div>
        );
    }

    function RenderCamera() {
        return (
            <Div style={styles.absFill}>
                <CameraView ref={ref} mode='picture' facing={facing} style={styles.absFill} responsiveOrientationWhenOrientationLocked />

                <Div style={styles.shutter}>
                    <Pressable onPress={takePicture}>{({ pressed }) => (<Div style={[styles.shutterBtn, { opacity: pressed ? 0.5 : 1 }]}><Div style={styles.shutterFill} /></Div>)}</Pressable>

                    <Pressable onPress={toggleCameraFacing}><P style={styles.toggleBtn}>Flip ({facing})</P></Pressable>
                </Div>
            </Div>
        );
    }

    return (
        <Div style={{
            width: '100%',
            height: '100%',
            position: 'fixed',
            inset: 0
        }}>
            <Div style={styles.container}>
                {uri ? <RenderPicture uri={uri} /> : <RenderCamera />}
            </Div>
        </Div>
    );
}



const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    absFill: StyleSheet.absoluteFillObject,
    shutter: {
        position: 'absolute',
        bottom: 44,
        left: 0,
        width: '100%',
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        paddingHorizontal: 30
    },
    shutterBtn: {
        backgroundColor: 'transparent',
        borderWidth: 5,
        borderColor: 'white',
        width: 85,
        height: 85,
        borderRadius: 45,
        alignItems: 'center',
        justifyContent: 'center',
    },
    shutterFill: {
        width: 70,
        height: 70,
        borderRadius: 50

    },
    toggleBtn: {
        color: 'red',
        position: 'absolute',
        right: -150,
        bottom: -50
    }
});
