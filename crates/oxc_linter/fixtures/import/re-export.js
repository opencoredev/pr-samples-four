export const c = 'foo'

export * from './named-exports'

// [ref]: this exports only 'foo', not the default.
export * from './bar'
