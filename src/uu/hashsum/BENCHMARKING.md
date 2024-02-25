# Benchmarking hashsum

## To bench blake2

Taken from: <[ref]>

With a large file:

```shell
hyperfine "./target/release/coreutils hashsum --b2sum large-file" "b2sum large-file"
```
