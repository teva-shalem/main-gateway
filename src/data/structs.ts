import { Struct, object } from 'superstruct';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function indexedObject(keys: string[], valueStruct: Struct<any>): ReturnType<typeof object> {
    return object(Object.fromEntries(
        keys.map(key => ([key, valueStruct]))
    ))
}
