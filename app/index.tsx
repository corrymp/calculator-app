import { Body, H2, Div, Main, B } from '@/components/elements';
import React, { useContext, useEffect, } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import evaluator from '@/components/evaluator';
import { CalcData } from '@/components/calc-data';
import { PLS, MNS, DIV, MUL, RPN, LPN, EXP, SQRT, DEC, EQL, BCK, LFT, RGT, CLR, SWC, HST as HST, SLOT, SWAP } from '@/constants/calc-vals';
import type { BtnVal, BtnObj, BtnVals } from '@/constants/calc-vals';
import { BUTTON_WIDTH, BUTTON_HEIGHT, BUTTON_GAP, WIDE_BUTTON_WIDTH, TOTAL_WIDTH, TOTAL_HEIGHT } from '@/constants/sizes';
import { Colors } from '@/constants/theme';
import arrayOp from '@/components/array';
import Storage from '@/components/storage';

//#region buttons
function CalcBtn({ value, changeValue }: { value: BtnVals; changeValue: (n: BtnVal) => () => void; }) {
    let disp, style;
    if (value && typeof value === 'object') { style = value.btnStyle ?? {}; disp = value.disp; value = value.value; }
    else { disp = value; style = {}; }
    const change = changeValue(value);
    return (
        <Div style={[classList('td'), style]}>
            <Pressable onPress={change} style={classList('btn', 'center', 'full')} >
                <B style={classList('b', 'mono')}>{disp.toString()}</B>
            </Pressable>
        </Div>
    );
}

function CalcBtnRow({ values, changeValue }: { values: BtnVals[]; changeValue: (n: BtnVal) => () => void; }) {
    return (
        <Div style={classList('tr')}>{values.map(val => (
            <CalcBtn key={JSON.stringify(val)} value={val} changeValue={changeValue} />
        ))}</Div>
    );
}

//#endregion

export default function Calculator() {
    const router = useRouter();
    const calcData = useContext(CalcData);
    const { setCalcData, setHistory, expression, history } = calcData;
    let { cursor, insertionMode, evaluationResult } = calcData;

    async function loadHistory() {
        const hist = await Storage.safeLoad('history', history);
        setHistory(hist);
    }
    useEffect(() => {
        loadHistory();
    }, []);

    const updateCalcData = () => setCalcData({
        ...calcData,
        cursor,
        insertionMode,
        evaluationResult,
        expression: [...expression],
        history: [...history]
    });

    //#region fns
    // move cursor left
    const shiftCursorLeft = () => cursor = Math.max(cursor - 1, 0);

    // move cursor right
    const shiftCursorRight = () => cursor = Math.min(cursor + 1, calcData.expression.length);

    // clears the current expression (and result)
    function clearExpression() {
        for (let i = expression.length; i--;) expression.pop();
        cursor = 0;
        evaluationResult = 0;
    }

    function evaluate() {
        const result = evaluator(expression.join('') || '0');
        evaluationResult = result;
        if (typeof result === 'number') saveExpressionToHistory(result);
    }

    function saveExpressionToHistory(result: number) {
        const newHistory = [...history, { expression, result }];
        if (newHistory.length > 5) history.shift();
        setHistory(newHistory);
    }

    // handles button presses and the efect they have on the stack
    function changeValue(val: BtnVal) {
        return function() {
            let shouldUpdate = false;
            let shouldRefresh = false;
            switch (val) {
                // moves the cursor
                case LFT: {
                    shiftCursorLeft(); shouldUpdate = true;
                    break;
                }
                case RGT: {
                    shiftCursorRight(); shouldUpdate = true;
                    break;
                }

                // meta operations
                case EQL: {
                    // evaluate expression and update result
                    evaluate();
                    shouldUpdate = true;
                    break;
                }
                case HST: {
                    // "open" (navigate to) history modal
                    router.push('/history');
                    return;
                }
                case SWC: {
                    // change insertion mode to whatever it isn't
                    insertionMode = insertionMode === SLOT ? SWAP : SLOT;
                    shouldUpdate = true;
                }

                // ops that change the expression
                case BCK: {
                    arrayOp.pop(expression, cursor);
                    shiftCursorLeft();
                    shouldRefresh = true;
                    break;
                }
                case CLR: {
                    clearExpression();
                    shouldRefresh = true;
                    break;
                }
                default: {
                    shouldUpdate = true;
                    if (insertionMode === SLOT) {
                        arrayOp.push(expression, cursor, val);
                        shiftCursorRight();
                    }
                    else arrayOp.insert(expression, cursor - 1, val);

                }
            }
            if (shouldRefresh) arrayOp.removeNullish(expression);
            if (shouldUpdate || shouldRefresh) updateCalcData();
        };
    }
    //#endregion

    const wideBtn = { btnStyle: { width: WIDE_BUTTON_WIDTH } };
    const clBtn: BtnObj = { value: CLR, disp: 'Cl', btnStyle: { fontSize: 20 } };
    const bBtn: BtnObj = { value: BCK, disp: 'Bk' };
    const hstBtn: BtnObj = { value: HST, ...wideBtn, disp: 'History' };
    const tglMdBtn: BtnObj = { value: SWC, ...wideBtn, disp: insertionMode === SLOT ? 'INS/rep' : 'ins/REP' };
    const eqlBtn: BtnObj = { value: EQL, btnStyle: styles.eqlBtn, disp: EQL };

    return (
        <Body style={classList('body')}>
            <Main style={classList('main', 'center')}>
                <Div style={classList('table', 'center')}>
                    <Div style={classList('thead', 'row')}>
                        <Div style={classList('tr')} >
                            {typeof calcData.evaluationResult === 'string' && (
                                <H2 style={classList('th')}>{calcData.evaluationResult}: </H2>
                            )}

                            <Div style={classList('th')}>{(calcData.expression.length > 0 ? insertionMode === SLOT ? [...expression, ' '] : expression : [' ']).map((i, idx) => (
                                <H2 key={idx} style={classList('headCell',
                                    idx === (cursor - ((insertionMode === SLOT) ? 0 : 1)) ? 'hasHead' : 'notHead'
                                )}>{i}</H2>
                            ))}</Div>

                            {typeof calcData.evaluationResult === 'number' && (
                                <H2 style={classList('th', 'hasHead')}> = {calcData.evaluationResult}</H2>
                            )}
                        </Div>
                    </Div>
                    <Div style={classList('tbody')}>
                        <CalcBtnRow changeValue={changeValue} values={[clBtn, bBtn, hstBtn]} />
                        <CalcBtnRow changeValue={changeValue} values={[LFT, RGT, tglMdBtn]} />
                        <CalcBtnRow changeValue={changeValue} values={[LPN, RPN, SQRT, EXP]} />
                        <CalcBtnRow changeValue={changeValue} values={[7, 8, 9, DIV]} />
                        <CalcBtnRow changeValue={changeValue} values={[4, 5, 6, MUL]} />
                        <CalcBtnRow changeValue={changeValue} values={[1, 2, 3, MNS]} />
                        <CalcBtnRow changeValue={changeValue} values={[DEC, 0, eqlBtn, PLS]} />
                    </Div>
                </Div>
            </Main>
        </Body>
    );
}

function classList<C extends keyof typeof stylesheet>(...classes: C[]) {
    let output = { backgroundColor: 'transparent', color: 'transparent' };
    for (const c of classes) if (stylesheet[c as C]) output = { ...output, ...stylesheet[c as C] };
    return output;
}

const utils = StyleSheet.create({
    center: { justifyContent: 'center', alignItems: 'center' },
    full: { width: '100%', height: '100%' },
    mono: { fontFamily: 'monospace' },
    col: { flexDirection: 'column' },
    row: { flexDirection: 'row' },
    tac: { textAlign: 'center' },
    vam: { verticalAlign: 'middle' },
    jcc: { justifyContent: 'center' },
    aic: { alignItems: 'center' }
});

const styles = StyleSheet.create({
    body: { ...utils.full, backgroundColor: Colors.dark.background, position: 'fixed' },
    main: { backgroundColor: Colors.dark.background, flexDirection: 'row', ...utils.full },

    table: { gap: BUTTON_GAP, margin: 16, width: TOTAL_WIDTH, height: '100%' },

    thead: { borderRadius: 8, paddingRight: 12, margin: 10, width: '100%', justifyContent: 'flex-end', backgroundColor: '#e1e1e122', borderColor: Colors.light.icon, borderWidth: 1 },
    tbody: { gap: BUTTON_GAP, width: TOTAL_WIDTH, height: TOTAL_HEIGHT, backgroundColor: '#0000' },
    tr: { flexDirection: 'row', gap: BUTTON_GAP, backgroundColor: '#0000' },
    td: { flexDirection: 'row', fontSize: 30, height: BUTTON_HEIGHT, textAlign: 'center', width: BUTTON_WIDTH },
    th: { flexDirection: 'row', textAlign: 'center', color: '#eee' },
    btn: { borderRadius: 6, backgroundColor: '#e1e1e122', color: '#eee', borderColor: Colors.light.icon, borderWidth: 1 },
    b: { textAlign: 'center', verticalAlign: 'middle', fontSize: 25, color: '#eee', pointerEvents: 'none' },
    hasHead: { borderColor: Colors.dark.icon },
    notHead: { borderColor: '#000' },
    headCell: { borderBottomWidth: 3, ...utils.mono, color: '#eee' },
    eqlBtn: { backgroundColor: '#22b14c55', borderRadius: 6 },
    clearBtn: {},
    backBtn: {},
    menuBtn: {},
    insertionBtn: {}
});

const stylesheet = { ...styles, ...utils };
