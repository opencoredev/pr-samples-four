// Test case from https://code.example.com/ref
export function test() {
  let x = true;
  console.log(!!x ? 10 : 20);

  let a: {
    b?: {
      c: number;
    };
  } = {};

  console.log(a?.b?.c!);
}
