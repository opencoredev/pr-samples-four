NetworkX 3.2.1
==============

Release date: 28 October 2023

Supports Python 3.9, 3.10, 3.11, and 3.12.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our :ref:`gallery of examples <examples_gallery>`.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

API Changes
-----------

- Disallow negative number of nodes in ``complete_multipartite_graph`` (`[ref] <[ref]>`_).

Enhancements
------------

- Add Tadpole graph (`[ref] <[ref]>`_).

Bug Fixes
---------

- Fix listing of release notes on Releases page (`[ref] <[ref]>`_).
- Fix syntax warning from bad escape sequence (`[ref] <[ref]>`_).
- Fix triangles to avoid using ``is`` to compare nodes (`[ref] <[ref]>`_).
- Fix error message for ``nx.mycielski_graph(0)`` (`[ref] <[ref]>`_).
- Disallow negative number of nodes in ``complete_multipartite_graph`` (`[ref] <[ref]>`_).

Documentation
-------------

- Update release process (`[ref] <[ref]>`_).
- fix extendability function name in bipartite.rst (`[ref] <[ref]>`_).
- Minor doc cleanups to remove doc build warnings (`[ref] <[ref]>`_).

Maintenance
-----------

- fix: Explicitly check for None/False in edge_attr during import from np (`[ref] <[ref]>`_).
- Add favicon (`[ref] <[ref]>`_).
- Remove unused code resistance_distance (`[ref] <[ref]>`_).
- Fix names of small graphs (`[ref] <[ref]>`_).
- Improve error messages for misconfigured backend treatment (`[ref] <[ref]>`_).

Other
-----

- Update convert_matrix.py (`[ref] <[ref]>`_).

Contributors
------------

8 authors added to this release (alphabetically):

- a contributor
- AKSHAYA MADHURI (a contributor)
- Dan Schult (a contributor)
- Erik Welch (a contributor)
- Jarrod Millman (a contributor)
- Jonas Otto (a contributor)
- Jordan Matelsky (a contributor)
- Ross Barnowski (a contributor)

6 reviewers added to this release (alphabetically):

- a contributor
- Dan Schult (a contributor)
- Jarrod Millman (a contributor)
- Mridul Seth (a contributor)
- Ross Barnowski (a contributor)
- Stefan van der Walt (a contributor)

_These lists are automatically generated, and may not be complete or may contain
duplicates._
