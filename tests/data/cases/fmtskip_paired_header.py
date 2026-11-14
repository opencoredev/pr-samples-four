# Regression test for https://code.example.com/ref
if (  # fmt: skip
    True
):  # fmt: skip
    pass

if (
    a in (  # fmt: skip
        1,
    )  # fmt: skip
):  # fmt: skip
    pass

if (
    a in (  # fmt: skip
        1,
    )  #  fmt:skip
):  # fmt: skip
    pass

if (
    a in (  # fmt: skip
        1,
    )  # foobar # fmt:skip
):  # fmt: skip
    pass

if (
    a in (  # fmt: skip
        1,
    )
):  # fmt: skip
    pass

if (
    a in (  # fmt: skip
        1,
    )  # foobar
):  # fmt: skip
    pass

while (
    -(  # fmt: skip
        1
    )):  # fmt: skip
    pass

# output

# Regression test for https://code.example.com/ref
if (  # fmt: skip
    True
):  # fmt: skip
    pass

if (
    a in (  # fmt: skip
        1,
    )  # fmt: skip
):  # fmt: skip
    pass

if (
    a in (  # fmt: skip
        1,
    )  #  fmt:skip
):  # fmt: skip
    pass

if (
    a in (  # fmt: skip
        1,
    )  # foobar # fmt:skip
):  # fmt: skip
    pass

if (
    a in (  # fmt: skip
        1,
    )
):  # fmt: skip
    pass

if (
    a in (  # fmt: skip
        1,
    )  # foobar
):  # fmt: skip
    pass

while (
    -(  # fmt: skip
        1
    )):  # fmt: skip
    pass
