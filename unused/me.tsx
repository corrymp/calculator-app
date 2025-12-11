import ParallaxScrollView from "@/components/parallax-scroll-view";
import { TText } from '@/components/themed-text';
import { TView } from '@/components/themed-view';

import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import { Link } from 'expo-router';

import {
    Body,
    H1,
    H2,
    H3,
    H4,
    H5,
    H6,
    Div,
    Article,
    Aside,
    Details,
    Dt,
    Figcaption,
    Footer,
    Form,
    Header,
    Hgroup,
    Html,
    Main,
    Nav,
    Search,
    Section,
    Summary,
    P,
    B,
    Strong,
    I,
    Cite,
    Em,
    Dfn,
    U,
    Ins,
    Del,
    Big,
    Small,
    Sub,
    Sup,
    S,
    Strike,
    Mark,
    Q,
} from '@/components/elements';

export default function MyScreen() {
    return (
        <Body>
            <H1>Hello!</H1>
            <H2>Hello!</H2>
            <H3>Hello!</H3>
            <H4>Hello!</H4>
            <H5>Hello!</H5>
            <H6>Hello!</H6>
            <P>Hello there!</P>
            <B>How are you?</B>
            <I>Good I hope</I>
            <Q>Good</Q>
            <Strong>Hello, Strong</Strong>
            <Cite>Hello, Cite</Cite>
            <Em>Hello, Em</Em>
            <Dfn>Hello, Dfn</Dfn>
            <U>Hello, U</U>
            <Ins>Hello, Ins</Ins>
            <Del>Hello, Del</Del>
            <Big>Hello, Big</Big>
            <Small>Hello, Small</Small>
            <Sub>Hello, Sub</Sub>
            <Sup>Hello, Sup</Sup>
            <S>Hello, S</S>
            <Strike>Hello, Strike</Strike>
            <Mark>Hello, Mark</Mark>
        </Body>
    );
}
