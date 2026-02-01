/**
 * @providesModule ES6_Default_NamedClass1
 * @flow
 */

declare export default class FooImpl { givesANum(): number; };

// Regression test for https://code.example.com/ref
//
// Default-exported class should also be available in local scope
declare export { FooImpl as Foo }
declare export function getAFoo(): FooImpl;
