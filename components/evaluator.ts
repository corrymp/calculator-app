import { PLS, MNS, DIV, MUL, RPN, LPN, EXP, SQRT } from '@/constants/calc-vals';

//#region types
// I hope I'm not missing any... (other than `e` notation, I don't care to handle that)
type NumberAsString = `${number}` | `.${number}` | `${number}.${number}`;
type ExpressionOperator = '+' | '-' | '*' | '/' | '^' | '√';
type ExpressionOperatorWithPerens = ExpressionOperator | '(' | ')';
type ExpressionComponentWithNums = ExpressionOperatorWithPerens | NumberAsString;
type NumericExpressionComponent = number;
type ExpressionComponent = NumericExpressionComponent | ExpressionOperatorWithPerens;
//#endregion

/**
 * @param val - number to round
 * @param places - number of places after the decimal point to keep (if present: will not pad the result)
 * @returns {number} the number rounded
 */
function round(val: number, places: number = 5): number {
    const precision = 10 ** places;
    return Math.round(precision * val) / precision;
}

// digit(s)(decimal+digits) || +, -, *, /, ^, (, ), √
const regex = /(\d+\.?\d*)|[+\-*/^()√]/g;

// PEMDAS ()^√, */, +-
const bp = {
    [EXP]: 3, [SQRT]: 3,
    [MUL]: 2, [DIV]: 2,
    [PLS]: 1, [MNS]: 1
};

const getBp = (op: ExpressionComponentWithNums) => {
    if (bp.hasOwnProperty(op)) {
        const _op = op as ExpressionOperator;
        return bp[_op] ?? 0;
    }
    else return 0;
};

class Stack<T> extends Array<T> {
    add = (item: T) => this.push(item);
    take = (): T | undefined => this.pop();
    peek = (): T => this[this.length - 1];
    until = (item: T): boolean => this.peek() && this.peek() !== item;
}

export default function evaluator(expression: string) {

    // token and operator stacks
    const tokens = new Stack<ExpressionComponent>();
    const operators = new Stack<ExpressionOperatorWithPerens>();

    function tokenize() {
        for (const token of expression.match(regex) as ExpressionComponentWithNums[]) {
            const numericToken = parseFloat(token);

            if (isNaN(numericToken)) { // the token is NaN, I.E. the token is an operator or perens

                // the token is `(`: add to ops
                if (token === LPN) operators.add(token);

                // the token is `)`
                else if (token === RPN) { 

                    // while the next op is not `(`, add the next op to the tokens
                    while (operators.until(LPN)) tokens.add(operators.take()!);

                    // throw out the next op (`(`) <- that looks like a face... \(`)`)/  \(`(`)/
                    operators.take();
                }
                // the token is NaN and not perens, so it is an operator
                else { 

                    // while the next op is not `(` and the current token has a lower BP than the next op, add the next op to the tokens
                    while (operators.until(LPN) && getBp(token) <= (getBp(operators.peek()) ?? 0)) tokens.add(operators.take()!);

                    // add the current token to the ops
                    operators.add(token as ExpressionOperator);
                }
            }
            // the token is a number: add to tokens
            else tokens.add(numericToken);
        };

        // keep adding the next operator to the tokens until there are none left
        while (operators.peek()) tokens.add(operators.take()!);
    }

    function parse() {
        // go over clone of tokens so modifications don't break them
        for (const token of [...tokens]) {
            // if the token is a number, add it to the tokens
            if (typeof token === 'number') tokens.add(token);
            // otherwise...
            else {
                // get the right-hand-side of the operator
                const rhs = tokens.take();

                // run the appropriate operation based on the token
                switch (token) {
                    case PLS: tokens.add((tokens.take() as number) + (rhs as number)); break;
                    case MNS: tokens.add((tokens.take() as number) - (rhs as number)); break;
                    case MUL: tokens.add((tokens.take() as number) * (rhs as number)); break;
                    case DIV: tokens.add((tokens.take() as number) / (rhs as number)); break;
                    case EXP: tokens.add((tokens.take() as number) ** (rhs as number)); break;
                    case SQRT: tokens.add(Math.sqrt(rhs as number)); break;
                }
            }
        }
    }

    // convert the expression to tokens
    tokenize();

    // parse the tokens
    parse();

    // take the final token as the result
    const result = tokens.take();

    // if it's undefined, return 0
    if (result === undefined) return 0;

    // if it's not a number (unlike NaN, which IS a number), proclaim the expression to be invalid from the moutaintops
    if (typeof result !== 'number') return 'Invalid expression';

    // return the result rounded to 5 decimal places
    return round(result);
}
