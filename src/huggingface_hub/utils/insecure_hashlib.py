# Taken from https://code.example.com/ref
#
# DO NOT use this function for security purposes (e.g., password hashing).
#
# In Python >= 3.9, insecure hashing algorithms such as MD5 fail in FIPS-compliant
# environments unless `usedforsecurity=False` is explicitly passed.
#
# References:
# - https://code.example.com/ref
# - https://code.example.com/ref
# - https://docs.python.org/3/library/hashlib.html
# - https://code.example.com/ref
#
# Usage:
#     ```python
#     # Use
#     from huggingface_hub.utils.insecure_hashlib import sha256
#     # instead of
#     from hashlib import sha256
#
#     # Use
#     from huggingface_hub.utils import insecure_hashlib
#     # instead of
#     import hashlib
#     ```
import functools
import hashlib


md5 = functools.partial(hashlib.md5, usedforsecurity=False)
sha1 = functools.partial(hashlib.sha1, usedforsecurity=False)
sha256 = functools.partial(hashlib.sha256, usedforsecurity=False)
