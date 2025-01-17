from __future__ import annotations

import unittest


class MyTestCase(unittest.TestCase):
    first_time = True

    def test_fail_the_first_time(self) -> None:
        """Regression test for issue [ref]."""
        if self.first_time:
            type(self).first_time = False
            self.fail()
