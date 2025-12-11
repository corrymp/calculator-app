import { createContext } from "react";
import type { Val, InsertionStates } from "@/constants/calc-vals";

type EvaluationResult = number | null | 'Invalid expression';

export interface StorageItem {
    expression: Val[];
    result: EvaluationResult;
}

export interface CalcDataType {
    expression: Val[];
    evaluationResult: EvaluationResult;
    cursor: number;
    insertionMode: InsertionStates;
    setCalcData: (data: CalcDataType) => void;
    history: StorageItem[];
    setHistory: (hist: StorageItem[]) => void;
};

export const initialCalcData: CalcDataType = {
    expression: [],
    evaluationResult: null,
    cursor: 0,
    insertionMode: 'slot',
    setCalcData: () => undefined,
    setHistory: () => undefined,
    history: []
};

export const CalcData = createContext(initialCalcData);
