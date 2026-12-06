
declare type ArrayElement<A> = A extends ReadonlyArray<infer T> ? T : never;

declare type Empty = Record<any, never>;

declare interface JustId { id: string }

declare type SetState<T> = (value: (((prevState: T) => T) | T)) => void;

declare type Dict<T> = Partial<Record<string, T>>;

declare interface JustOk { ok: true }

declare type ComponentWrapper<Wrap, Base> = Wrap & Omit<Base, keyof Wrap>;

declare type DeepPartial<T> = { [P in keyof T]?: DeepPartial<T[P]> };

declare type Nullable<T> = { [K in keyof T]: T[K] | null };
