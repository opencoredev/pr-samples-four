# To be changed in V3 (see https://code.example.com/ref)
from typing import Final

from pydantic import BaseModel


class Model(BaseModel):
    f: Final[int] = 1


Model()
