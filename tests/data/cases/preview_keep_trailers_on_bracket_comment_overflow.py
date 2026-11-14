# flags: --preview
# Regression test for https://code.example.com/ref
def one():
    def two():
        def three():
            _zzzzzzz_zzzz_zzzz_zzzz(
                zzz.getZZZZZZZZZZZZZZZZZ("zzz_zzz_zzzz_zzzz")[0].getZZZZZZZZZZZZZZZZZ(  # type: ignore
                    "zzzzzzz_zzzz_zzz"
                )[0]
            )


def four():
    def five():
        def six():
            _zzzzzzz_zzzz_zzzz_zzzz(zzz.getZZZZZZZZZZZZZZZZZ("zzz_zzz_zzzz_zzzz")[0].getZZZZZZZZZZZZZZZZZ(  # type: ignore
"zzzzzzz_zzzz_zzz")[0])

# output

# Regression test for https://code.example.com/ref
def one():
    def two():
        def three():
            _zzzzzzz_zzzz_zzzz_zzzz(
                zzz.getZZZZZZZZZZZZZZZZZ("zzz_zzz_zzzz_zzzz")[0].getZZZZZZZZZZZZZZZZZ(  # type: ignore
                    "zzzzzzz_zzzz_zzz"
                )[0]
            )


def four():
    def five():
        def six():
            _zzzzzzz_zzzz_zzzz_zzzz(
                zzz.getZZZZZZZZZZZZZZZZZ("zzz_zzz_zzzz_zzzz")[0].getZZZZZZZZZZZZZZZZZ(  # type: ignore
                    "zzzzzzz_zzzz_zzz"
                )[0]
            )
