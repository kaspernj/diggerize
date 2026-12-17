type PropertyPath = readonly PropertyKey[]

/** Resolves a literal path while keeping unchecked inputs unknown. */
type DigValue<Target, Path extends PropertyPath> =
  number extends Path["length"] ? unknown :
  0 extends (1 & Target) ? unknown :
  Path extends readonly [infer Key, ...infer Rest extends PropertyPath]
    ? Key extends keyof NonNullable<Target>
      ? DigValue<NonNullable<Target>[Key], Rest>
      : unknown
    : Target

/** A required key must exist, but its value can still be undefined. */
export type PickedValues<Target, Keys extends PropertyPath> = {
  [Key in Keys[number]]: DigValue<Target, readonly [Key]>
}

export type Digg = <Target, const Path extends PropertyPath>(target: Target, ...keys: Path) => DigValue<Target, Path>
export type Digs = <Target, const Keys extends PropertyPath>(target: Target, ...keys: Keys) => PickedValues<Target, Keys>
export type LookupKey = PropertyKey
