NetworkX 2.8.5
==============

Release date: 18 July 2022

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
- Check that nodes have "pos" attribute in geometric_edges ([ref])
- Correct louvain formula, solve infinite loops ([ref])
- Add more comprehensive tests for pydot ([ref])
- Compute `is_strongly_connected` lazily ([ref])
- Compute `is_weakly_connected` lazily ([ref])
- Updated astar docstring ([ref])
- Fix typo in bipartite closeness_centrality and thought-o in tests ([ref])
- Fix pydot colon check node-to-str conversion ([ref])
- Temporary fix for failing tests w/ scipy1.9. ([ref])
- Update distance parameter description. ([ref])
- Fix [ref] ([ref])
- Attempt to reverse slowdown from hasattr  needed for cached_property ([ref])
- Update tests in base class and simple rename in convert.py ([ref])
- Move factory attributes to the class instead of instance. ([ref])
- Point to the latest URL for the description. ([ref])
- Gallery example: Morse code alphabet as a prefix tree ([ref])
- make lazy_import private and remove its internal use ([ref])
- Run CI against v2.8 branch
- CI: add explicit path while installing pygraphviz wheels on macOS in GHA ([ref])
- Deploy docs on v2.8 branch

Contributors
------------

- Ross Barnowski
- Shaked Brody
- Lior
- Jarrod Millman
- Tomoya Nishide
- Dimitrios Papageorgiou
- Dan Schult
- Matt Schwennesen
- Mridul Seth
- Matus Valo
