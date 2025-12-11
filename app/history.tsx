import { Pressable, StyleSheet } from 'react-native';
import { H1, Div, Main, P, B, I } from '@/components/elements';
import { useContext, useEffect, useState } from 'react';
import { CalcData } from '@/components/calc-data';
import { IconSymbol, IconSymbolName } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useRouter } from 'expo-router';
import type { StorageItem } from '@/components/calc-data';
import Storage from '@/components/storage';

function Icon({ color, name }: { color: string; name: IconSymbolName; }) {
    return (
        <IconSymbol style={style.icon} size={30} color={color} name={name} />
    );
}

function Action({ onPress, color, name, srTxt }: { onPress: () => void; color: string; name: IconSymbolName; srTxt: string; }) {
    return (
        <Pressable style={style.action} onPress={onPress}><Icon color={color} name={name} /><P style={style.srOnly}>{srTxt}</P></Pressable>
    );
}

function HistoryItem({ item, remove, load }: { item: StorageItem; remove: () => void; load: () => void; }) {
    return (
        <Div style={style.row}>
            <P style={style.expression}><I style={style.lhs}>{item.expression}</I> = <B style={style.rhs}>{item.result}</B></P>
            <Div style={style.actions}>
                <Action onPress={remove} color={Colors.any.red} name="clear" srTxt="Remove" />
                <Action onPress={load} color={Colors.any.tan.light} name="forward" srTxt="Load" />
            </Div>
        </Div>
    );
}

export default function ModalScreen() {
    const router = useRouter();
    const calcData = useContext(CalcData);
    const [history, setHistory] = useState(calcData.history);
    
    async function saveHistory() {
        try {
            await Storage.save('history', history);
        } catch (e) {
            console.warn("Looks like history won't save... good luck", e);
        }
    }

    async function loadHistory() {
        const hist = await Storage.safeLoad('history', history);
        setHistory(hist);
    }

    useEffect(() => void loadHistory(), []);

    function remove(id: number) {
        return function() {
            const newHist = [
                ...calcData.history.slice(0, id),
                ...calcData.history.slice(id + 1)
            ];
            calcData.setHistory(newHist);
            saveHistory();
        };
    }

    function load(id: number) {
        const exp = calcData.history[id];
        return function() {
            calcData.setCalcData({
                ...calcData,
                evaluationResult: exp.result,
                expression: exp.expression
            });
            router.back();
        };
    }

    return (
        <Main style={style.container}>
            <H1 style={style.h1}>Past Expressions</H1>
            <Div style={style.list}>
                {
                    history.length > 0 ? (
                        calcData.history.map((h, i) => (
                            <HistoryItem
                                item={h}
                                key={i}
                                remove={remove(i)}
                                load={load(i)}
                            />
                        ))
                    ) : (<B>You havent used the calculator yet</B>)
                }
            </Div>
        </Main>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
        position: 'absolute',
        inset: 0,
    },
    h1: {
        color: Colors.any.brightYellow.light
    },
    list: {
        marginTop: 16,
        gap: 8,
        width: '100%'
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: Colors.any.rusticWhite.light,
        borderRadius: 8,
        padding: 4,
        gap: 4
    },
    expression: {
        borderColor: Colors.any.brightYellow.light,
        borderWidth: 2,
        borderRadius: 6,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingInline: 12,
        flex: 1
    },
    lhs: {
        flex: 4
    },
    rhs: {
        flex: 2
    },
    actions: {
        flexDirection: 'row',
        backgroundColor: '#0000',
        gap: 4
    },
    icon: {
        backgroundColor: Colors.any.rusticBlack.dark,
        borderRadius: 999,
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center'
    },
    srOnly: {
        visibility: 'hidden',
        width: 0,
        height: 0,
        margin: -1,
        clip: 'rect(0,0,0,0)'
    },
    action: {
    }
});