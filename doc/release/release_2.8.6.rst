NetworkX 2.8.6
==============

Release date: 22 August 2022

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

- Add random_spanning_tree to documentation ([ref])
- DOC: Switch to enumerated list in quotient_graph docstring ([ref])
- Add warning to nx_agraph about layout nondeterminism. ([ref])
- Update docs to include description of the `return_seen` kwarg ([ref])
- Add cache reset for when G._node is changed ([ref])
- Allow classes to relabel nodes -- casting ([ref])
- Update lattice.py ([ref])
- Add to about_us.rst ([ref])
- Update precommit hooks ([ref])
- Remove old Appveyor cruft ([ref])
- signature change for `node_link` functions: for issue [ref] ([ref])
- Allow unsortable nodes in approximation.treewidth functions ([ref])
- Fix Louvain_partitions by yielding a copy of the sets in the partition gh-5901 ([ref])
- Adds ```nx.bfs_layers``` method ([ref])
- Add function bfs_layers to docs ([ref])
- Propose to make new node_link arguments keyword only. ([ref])
- Bump nodelink args deprecation expiration to v3.2 ([ref])
- Add examples to lowest common ancestors algorithms ([ref])
- Naive lowest common ancestor implementation ([ref])
- Add examples for the condensation function ([ref])
- Minor doc fixups ([ref])
- update all_pairs_lca docstrings ([ref])
- Improve LCA input validation ([ref])
- Replace LCA with naive implementations ([ref])
- Update release notes
- docstring update to lexicographical_topological_sort issue 5681 ([ref])
- Support matplotlib 3.6rc1 failure ([ref])

Improvements
------------

- [`[ref] <[ref]>`_]
  Replace the implementation of ``lowest_common_ancestor`` and
  ``all_pairs_lowest_common_ancestor`` with a "naive" algorithm to fix
  several bugs and improve performance.

Contributors
------------

- Tanmay Aeron
- Ross Barnowski
- Kevin Brown
- Matthias Bussonnier
- Tigran Khachatryan
- Dhaval Kumar
- Jarrod Millman
- Sultan Orazbayev
- Dan Schult
- Matt Schwennesen
- Dilara Tekinoglu
- kpetridis
