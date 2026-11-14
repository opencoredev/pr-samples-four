# flags: --unstable
# Regression test for https://code.example.com/ref
a = b.c(
    d,  # comment
    ("e")
)

x = "aaa\
bbb" + y  # comment

# output
# Regression test for https://code.example.com/ref
a = b.c(d, "e")  # comment

x = "aaabbb" + y  # comment
