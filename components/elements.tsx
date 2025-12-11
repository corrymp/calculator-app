import { Link, Href } from "expo-router";
import { StyleSheet, StyleProp, ViewStyle, TextStyle } from "react-native";
import { ExternalLink } from "./external-link";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { TText } from "./themed-text";
import { TView } from "./themed-view";
import React from "react";

const BASE_EM = 18;
const fontSize = BASE_EM;

interface Element {
    rest?: object;
    children?: React.ReactNode
}

interface Block extends Element {
    style?: StyleProp<ViewStyle>;
}

interface Textual extends Element {
    style?: StyleProp<TextStyle>;
}

//#region blocks
export function Div(       { style, ...rest }: Block) { return (<TView style={[styles.div,      style]} {...rest} />); }
export function Article(   { style, ...rest }: Block) { return (<Div style={[styles.article,    style]} {...rest} />); }
export function Aside(     { style, ...rest }: Block) { return (<Div style={[styles.aside,      style]} {...rest} />); }
export function Details(   { style, ...rest }: Block) { return (<Div style={[styles.details,    style]} {...rest} />); }
export function Dt(        { style, ...rest }: Block) { return (<Div style={[styles.dt,         style]} {...rest} />); }
export function Figcaption({ style, ...rest }: Block) { return (<Div style={[styles.figcaption, style]} {...rest} />); }
export function Footer(    { style, ...rest }: Block) { return (<Div style={[styles.footer,     style]} {...rest} />); }
export function Form(      { style, ...rest }: Block) { return (<Div style={[styles.form,       style]} {...rest} />); }
export function Header(    { style, ...rest }: Block) { return (<Div style={[styles.header,     style]} {...rest} />); }
export function Hgroup(    { style, ...rest }: Block) { return (<Div style={[styles.hgroup,     style]} {...rest} />); }
export function Html(      { style, ...rest }: Block) { return (<Div style={[styles.html,       style]} {...rest} />); }
export function Main(      { style, ...rest }: Block) { return (<Div style={[styles.main,       style]} {...rest} />); }
export function Nav(       { style, ...rest }: Block) { return (<Div style={[styles.nav,        style]} {...rest} />); }
export function Search(    { style, ...rest }: Block) { return (<Div style={[styles.search,     style]} {...rest} />); }
export function Section(   { style, ...rest }: Block) { return (<Div style={[styles.section,    style]} {...rest} />); }
export function Summary(   { style, ...rest }: Block) { return (<Div style={[styles.summary,    style]} {...rest} />); }
//#endregion

//#region inlines
export function B(      { style, ...rest }: Textual) { return (<TText style={[styles.b,         style]} {...rest} />); }
export function Strong( { style, ...rest }: Textual) { return (<TText style={[styles.strong,    style]} {...rest} />);}
export function I(      { style, ...rest }: Textual) { return (<TText style={[styles.i,         style]} {...rest} />); }
export function Cite(   { style, ...rest }: Textual) { return (<TText style={[styles.cite,      style]} {...rest} />); }
export function Em(     { style, ...rest }: Textual) { return (<TText style={[styles.em,        style]} {...rest} />); }
export function Dfn(    { style, ...rest }: Textual) { return (<TText style={[styles.dfn,       style]} {...rest} />); }
export function U(      { style, ...rest }: Textual) { return (<TText style={[styles.u,         style]} {...rest} />); }
export function Ins(    { style, ...rest }: Textual) { return (<TText style={[styles.ins,       style]} {...rest} />); }
export function Del(    { style, ...rest }: Textual) { return (<TText style={[styles.del,       style]} {...rest} />); }
export function Big(    { style, ...rest }: Textual) { return (<TText style={[styles.big,       style]} {...rest} />); }
export function Small(  { style, ...rest }: Textual) { return (<TText style={[styles.small,     style]} {...rest} />); }
export function Sub(    { style, ...rest }: Textual) { return (<TText style={[styles.sub,       style]} {...rest} />); }
export function Sup(    { style, ...rest }: Textual) { return (<TText style={[styles.sup,       style]} {...rest} />); }
export function S(      { style, ...rest }: Textual) { return (<TText style={[styles.s,         style]} {...rest} />); }
export function Strike( { style, ...rest }: Textual) { return (<TText style={[styles.strike,    style]} {...rest} />); }
export function Mark(   { style, ...rest }: Textual) { return (<TText style={[styles.mark,      style]} {...rest} />); }
//#endregion

//#region quirky
export function Body({style, ...rest}: Block) { return (
    <SafeAreaProvider>
        <SafeAreaView>
            <TView style={[styles.div, style] }{...rest} />
        </SafeAreaView>
    </SafeAreaProvider>
); }

export function Q({ style, ...rest }: Textual) { return (
    <TText style={[styles.q, style]}>
        <TText style={[styles.q, {fontStyle:'italic'}, style]}>&ldquo;</TText>
        <TText style={[styles.q, style]} {...rest} />
        <TText style={[styles.q, {fontStyle:'italic'}, style]}>&rdquo;</TText>
    </TText>
); }

export function H1({ style, ...rest }: Textual) { return (<TText style={[styles.h1, style]} {...rest} />); }
export function H2({ style, ...rest }: Textual) { return (<TText style={[styles.h2, style]} {...rest} />); }
export function H3({ style, ...rest }: Textual) { return (<TText style={[styles.h3, style]} {...rest} />); }
export function H4({ style, ...rest }: Textual) { return (<TText style={[styles.h4, style]} {...rest} />); }
export function H5({ style, ...rest }: Textual) { return (<TText style={[styles.h5, style]} {...rest} />); }
export function H6({ style, ...rest }: Textual) { return (<TText style={[styles.h6, style]} {...rest} />); }
export function P( { style, ...rest }: Textual) { return (<TText style={[styles.p,  style]} {...rest} />); }

export function A({ href, target, style, ...rest }: Textual & { href: Href & string; target?: '_blank' | '_self' | '_parent' | '_top'; }) {
    if (target === '_blank') return (<ExternalLink href={href} style={[styles.a, style]} {...rest} />);
    return (<Link href={href} style={[styles.a, style]} {...rest} />);
}
//#endregion

const styles = StyleSheet.create({

    body:       { height: '100%', position: 'fixed', left: 0, top: 0, inset: 0},
    h1:         { fontSize: BASE_EM * 2,      marginBlock: BASE_EM * 0.67},
    h2:         { fontSize: BASE_EM * 1.5,    marginBlock: BASE_EM * 0.83},
    h3:         { fontSize: BASE_EM * 1.17,   marginBlock: BASE_EM * 1},
    h4:         { fontSize: BASE_EM * 1,      marginBlock: BASE_EM * 1.33},
    h5:         { fontSize: BASE_EM * 0.83,   marginBlock: BASE_EM * 1.67},
    h6:         { fontSize: BASE_EM * 0.67,   marginBlock: BASE_EM * 2.33},
    q:          { fontSize },

    article:    { },
    aside:      { },
    details:    { },
    div:        { },
    dt:         { },
    figcaption: { },
    figure:     { },
    footer:     { },
    form:       { },
    header:     { },
    hgroup:     { },
    html:       { },
    main:       { },
    nav:        { },
    search:     { },
    section:    { },
    summary:    { },
    a:          { fontSize },
    address:    { fontSize },
    b:          { fontSize, fontWeight: 600},
    blockquote: { fontSize },
    caption:    { fontSize },
    col:        { fontSize },
    colgroup:   { fontSize },
    dd:         { fontSize, marginInline: BASE_EM * 40 },
    dir:        { fontSize },
    dl:         { fontSize },
    fieldset:   { fontSize },
    hr:         { fontSize },
    legend:     { fontSize },
    li:         { fontSize },
    listing:    { fontSize },
    menu:       { fontSize },
    ol:         { fontSize },
    p:          { fontSize, marginBlockStart: 1, marginBlockEnd: 1 },
    pre:        { fontSize },
    table:      { fontSize },
    tbody:      { fontSize },
    td:         { fontSize },
    tfoot:      { fontSize },
    th:         { fontSize },
    thead:      { fontSize },
    tr:         { fontSize },
    ul:         { fontSize },
    strong:     { },
    i:          { fontSize, fontStyle: 'italic' },
    cite:       { },
    em:         { },
    dfn:        { },
    u:          { fontSize, textDecorationLine: 'underline'},
    ins:        { },
    del:        { },
    big:        { fontSize: BASE_EM * 1.25 },
    small:      { fontSize: BASE_EM * 0.75},
    sub:        { fontSize: BASE_EM * 1.25, verticalAlign: 'bottom'},
    sup:        { fontSize: BASE_EM * 0.75, verticalAlign: 'top'},
    s:          { fontSize, textDecorationLine: 'line-through' },
    strike:     { fontSize, textDecorationLine: 'line-through'},
    mark:       { fontSize, backgroundColor: '#ff0', color: '#000'},
});
