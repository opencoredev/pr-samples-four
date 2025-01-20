// [ref]

class Foo {
  [bar.bar]?() {}
}

// https://code.example.com/ref
const s = Symbol();
class A {
  protected [s]?() {

  }
}
