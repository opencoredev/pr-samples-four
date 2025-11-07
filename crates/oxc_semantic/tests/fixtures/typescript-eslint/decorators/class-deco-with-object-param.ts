// https://code.example.com/ref

declare function deco(...param: any): (...param: any) => any;

@deco({
  components: {
    val: true,
  },
})
class Foo {}
