# Regression test for https://code.example.com/ref
def foo():
    arr = (
        (3833567325051000, 5, 1, 2, 4229.25, 6, 0),
        # fmt: off
    )


# Regression test for https://code.example.com/ref
dependencies = {
    a: b,
    # fmt: off
}


# Regression test for https://code.example.com/ref
# fmt: off inside brackets with an f-string should not crash.
(
    # fmt: off
    f"""
"""
    # fmt: on
)

[
    # fmt: off
    f"{x}"
    # fmt: on
]

# Same as above but unindented inside brackets.
(
# fmt: off
f"""
"""
# fmt: on
)

[
# fmt: off
f"{x}"
# fmt: on
]

# output

# Regression test for https://code.example.com/ref
def foo():
    arr = (
        (3833567325051000, 5, 1, 2, 4229.25, 6, 0),
        # fmt: off
    )


# Regression test for https://code.example.com/ref
dependencies = {
    a: b,
    # fmt: off
}


# Regression test for https://code.example.com/ref
# fmt: off inside brackets with an f-string should not crash.
(
    # fmt: off
    f"""
"""
    # fmt: on
)

[
    # fmt: off
    f"{x}"
    # fmt: on
]

# Same as above but unindented inside brackets.
(
    # fmt: off
f"""
"""
    # fmt: on
)

[
    # fmt: off
f"{x}"
    # fmt: on
]
