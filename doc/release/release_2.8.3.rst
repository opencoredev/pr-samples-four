NetworkX 2.8.3
==============

Release date: 4 June 2022

Supports Python 3.8, 3.9, and 3.10.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our :ref:`gallery of examples <examples_gallery>`.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

Minor documentation and bug fixes.

Merged PRs
----------

- Bump release version
- Update release process
- added example to closeness.py ([ref])
- Extract valid kwds from the function signature for draw_networkx_* ([ref])
- Error out when pydot fails to correctly parse node names ([ref])
- Remove redundant py2 numeric conversions ([ref])
- Correcting a typo in the references ([ref])
- Add workaround for pytest failures on 3.11-beta2 ([ref])
- Moved random_spanning_tree to public API ([ref])
- More tests for clustering (upstreaming from graphblas-algorithms) ([ref])
- Remove unused logic in nonisomorphic_trees ([ref])
- equitable_coloring: Get lazily first item instead of creating whole list ([ref])
- Update subgraph views tests to pass with out of order execution ([ref])
- Use isort with pre-commit to enforce import guidelines ([ref])
- ignore isort commit from git blame ([ref])
- Another catch by pytest-randomly ([ref])
- Remove unused file from utils.test ([ref])
- Update release requirements ([ref])
- Update developer requirements ([ref])
- Fix old release notes

Contributors
------------

- Ross Barnowski
- Jon Crall
- Lukong123
- Jarrod Millman
- RATCOinc
- Matt Schwennesen
- Mridul Seth
- Matus Valo
- Erik Welch
