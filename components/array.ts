export function insert<T>(array: T[], index: number, ...items: T[]): number {
    const narr = [...array.slice(0, index), ...items, ...array.slice(index + items.length)];
    const len = Math.max(array.length, narr.length);
    for (let i = index; i < len; i++) array[i] = narr[i];
    return len;
}

export function push<T>(array: T[], index: number, ...items: T[]): number {
    const tail = array.slice(index);
    insert(array, index, ...items, ...tail);
    return array.length;
}

export function pop<T>(array: T[], index: number): T {
    const len = array.length;
    const out = array[index];
    const tail = array.slice(index);
    insert(array, index - 1, ...tail);
    array.length = Math.max(0, len - 1);
    return out;
}

export function removeNullish<T>(array: T[]): number {
    const contents = array.filter(item => item !== null && item !== undefined);
    array.length = 0;
    push(array, 0, ...contents);
    return array.length;
}

export default { insert, push, pop, removeNullish };
