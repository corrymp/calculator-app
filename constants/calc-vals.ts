export const PLS = '+';
export const MNS = '-';
export const DIV = '/';
export const MUL = '*';
export const RPN = ')';
export const LPN = '(';
export const EXP = '^';
export const SQRT = '√';
export const DEC = '.';

export type Op = '+' | '-' | '/' | '*' | '^' | '√' | '(' | ')' | '.';
export const OP = { PLS, MNS, DIV, MUL, EXP, SQRT, RPN, LPN, DEC };

export type Val = number | Op;

export const EQL = '=';
export const BCK = '~';
export const LFT = '<';
export const RGT = '>';
export const CLR = 'cl';
export const SWC = 'sw';
export const HST = 'hst';

export type Meta = '=' | '~' | '<' | '>' | 'cl' | 'sw' | 'hst';
export const META = { EQL, BCK, LFT, RGT, CLR, SWC, SVE: HST };


export type BtnVal = Val | Meta;
export interface BtnObj { value: BtnVal; disp: string; btnStyle?: object; };
export type BtnVals = BtnVal | BtnObj;
export const BTNVAL = { ...OP, ...META };

export const SLOT = 'slot';
export const SWAP = 'swap';
export type InsertionStates = typeof SLOT | typeof SWAP;