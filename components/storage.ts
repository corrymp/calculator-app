import { createAsyncStorage } from '@react-native-async-storage/async-storage';
const storage = createAsyncStorage('CalcStorage');

export async function save(location: string, data: unknown) {
    console.log(`saving to ${location}`, data);
    if (typeof data !== 'string') data = JSON.stringify(data);
    await storage.setItem(location, String(data));
    console.log('saved');
}

export async function load(location: string): Promise<string | object | null> {
    let data = null;
    try {
        data = await storage.getItem(location)
        console.log(`loading from ${location}`, data);
        if (data === null) return data;
        return JSON.parse(data);
    } catch {
        return data;
    }
}

export async function safeLoad(location: string, fallback: any) {
    const data = await load(location);
    if (data === null) return fallback;
    return data;
}

export async function append(location: string, data: unknown, keyOrLimit?: string | number) {
    const loaded = await load(location);
    console.log(`appending to ${location} (${keyOrLimit})`, loaded, data);

    let toSave = null;

    if (typeof loaded === 'string') {
        if (typeof data !== 'string') throw 'bad data type: should be string';
        toSave = loaded + data
    }

    else if (Array.isArray(loaded)) {
        toSave = [...loaded, data];
        if (typeof keyOrLimit === 'number' && toSave.length > keyOrLimit) toSave.shift();
    }

    else {
        if (!keyOrLimit) throw 'key needed for appending to object type';
        toSave =  { ...loaded, [keyOrLimit]: data };
    }

    await save(location, toSave);
    console.log('done', toSave);
}

const Storage = { append, load, save, safeLoad };
export default Storage;
