type PointerFunc = <T extends any>(value: T) => Pointer<T> & {
    typeof: (x: any) => string;
    null: Pointer<null>
}

type Pointer<T extends any> = {
    constructor: PointerFunc,
    resolve: () => T,
    id: number,
    toString: () => string,
    set: (value: T) => void,
    free: () => boolean
}