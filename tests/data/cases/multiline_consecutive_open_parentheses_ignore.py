# This is a regression test. Issue [ref]

a = (  # type: ignore
    int(  # type: ignore
        int(  # type: ignore
            int(  # type: ignore
                6
            )
        )
    )
)

b = (
    int(
        6
    )
)

print(   "111") # type: ignore
print(   "111"                         ) # type: ignore
print(   "111"       ) # type: ignore


# output


# This is a regression test. Issue [ref]

a = (  # type: ignore
    int(  # type: ignore
        int(  # type: ignore
            int(6)  # type: ignore
        )
    )
)

b = int(6)

print("111")  # type: ignore
print("111")  # type: ignore
print("111")  # type: ignore