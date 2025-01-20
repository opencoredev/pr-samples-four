// Issue https://code.example.com/ref
type Test<T> = T extends Array<infer U> ? true : false