import { B, Div, I, P } from "@/components/elements";
import { IconSymbol, IconSymbolName } from "@/components/ui/icon-symbol";
import { useState, useContext } from 'react';
import { Pressable, StyleSheet } from "react-native";
import { CalcData } from '@/components/calc-data';
import { Colors } from "@/constants/theme";
import type { StorageItem } from '@/components/calc-data';

function loadHistory() { return JSON.parse(localStorage.getItem('history') || '[]'); }
function Icon({ color, name }: { color: string; name: IconSymbolName; }) { return (
    <IconSymbol style={style.icon} size={30} color={color} name={name} />
); }
function Action({ onPress, color, name, srTxt }: { onPress: () => void; color: string; name: IconSymbolName; srTxt: string;}) { return (
    <Pressable style={style.action} onPress={onPress}><Icon color={color} name={name} /><P style={style.srOnly}>{srTxt}</P></Pressable>
); }

function HistoryItem({ item, remove, load }: { item: StorageItem; remove: () => void; load: () => void; }) {
    return (
        <Div style={style.row}>
            <P style={style.expression}><I style={style.lhs}>{item.expression}</I> = <B style={style.rhs}>{item.result}</B></P>
            <Div style={style.actions}>
                <Action onPress={remove} color={Colors.any.red} name="clear" srTxt="Remove"/>
                <Action onPress={load} color={Colors.any.tan.light} name="forward" srTxt="Load"/>
            </Div>
        </Div>
    );
}

export default function HistoryScreen() {
    const calcData = useContext(CalcData);
    const [history, setHistory] = useState<StorageItem[]>([...loadHistory()]);
    localStorage.setItem('history', JSON.stringify(history));

    function remove(id: number) {
        return function() {
            setHistory([
                ...history.slice(0, id),
                ...history.slice(id + 1)
            ]);
        };
    }

    function load(id: number) {
        const item = history[id];
        return function() {
            calcData.setCalcData({
                ...calcData,
                evaluationResult: item.result,
                expression: item.expression
            });
        };
    }

    return (
            <Div style={style.list}>
                {history.map((h, i) => (
                    <HistoryItem
                        item={h}
                        key={i}
                        remove={remove(i)}
                        load={load(i)}
                    />
                ))}
            </Div>
    );
}

const style = StyleSheet.create({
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
    list: {
        gap: 8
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
    action: {
    }
});