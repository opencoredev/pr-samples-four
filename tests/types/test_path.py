from pathlib import Path

from pydantic import BaseModel


def test_path_default():
    """Regression test for https://code.example.com/ref"""

    class Config(BaseModel):
        path: Path = Path('config.toml')

    assert Config.model_json_schema()['properties']['path']['default'] == 'config.toml'
