export type RemoveIndexSignature<TRecord> = {
  [
    Key in keyof TRecord as string extends Key
      ? never
      : number extends Key
        ? never
        : symbol extends Key
          ? never
          : Key
  ]: TRecord[Key];
};
