// @target: es2015
// @experimentaldecorators: true

// https://code.example.com/ref
declare function dec(a: any): any;
function fn(value: Promise<number>): any {
  class Class {
    async method(@dec(await value) arg: number) {}
  }
  return Class
}
