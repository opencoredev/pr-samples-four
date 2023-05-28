NetworkX 2.8.1
==============

Release date: 18 May 2022

Supports Python 3.8, 3.9, and 3.10

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our :ref:`gallery of examples <examples_gallery>`.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

Minor documentation and bug fixes.


Improvements
------------

- Changed the treatment of directed graphs for `has_eulerian_path` which
  used to allow graphs with isolated nodes, i.e. nodes with zero degree to have
  an eulerian path. For undirected graphs, on the other hand, `has_eulerian_path`
  does not allow isolated nodes. For example:

      >>> G = nx.DiGraph([(0, 1), (1, 2), (2, 0)])
      >>> G.add_node(3)
      >>> nx.has_eulerian_path(G)

  The above snippet used to produce `True` whereas the below one used to produce `False`.

      >>> G = nx.Graph([(0, 1), (1, 2), (2, 0)])
      >>> G.add_node(3)
      >>> nx.has_eulerian_path(G)

  The change makes the method consistent for both undirected and directed graph types so
  that it does not allow isolated nodes. (Both examples produce `False` now.)

- `is_bipartite_node_set` now raises an exception when the tested nodes are
  not distinct (previously this would not affect the outcome).
  This is to avoid surprising behaviour when using node sets in other bipartite
  algorithms, for example it yields incorrect results for `weighted_projected_graph`.

Merged PRs
----------

A total of 52 changes have been committed.

- Fix release notes
- Bump release version
- Change default value of arrowstyle for undirected graphs ([ref])
- added edge labels in weighted graph ([ref])
- Added examples in is_forest() and is_tree() ([ref])
- a hack to force self edges to be ignored on the first node inspected ([ref])
- De-Regression: eagerly evaluate not_implemented_for in decorated generators ([ref])
- Improve documentation of PlanarEmbedding class ([ref])
- PlanarEmbedding in autosummary instead of autoclass. ([ref])
- Added examples in tournament and tree functions ([ref])
- Fixup PlanarEmbedding See Also ([ref])
- Fix min_edge_cover in special cases ([ref])  and correct documentation ([ref])
- Add is_planar function.  Solves issue [ref] ([ref])
- Improve bridges documentation ([ref])
- fix greedy_modularity when multiple components exist. ([ref])
-  Fix issue probably-meant-fstring found at https://codereview.doctor ([ref])
- MAINT: Fix sphinx build errors and warnings ([ref])
- replace induced_subgraph example with directly relevant example ([ref])
- Add examples to compose operation ([ref])
- Fix reference in label_propagation_communities docstring ([ref])
- Use sets instead of lists for collecting flowfuncs in tests. ([ref])
- Update .degree() docs: outdated return type ([ref])
- Update numpydoc ([ref])
- Add a space in an error ([ref])
- improve docstring for read_doc, see issue [ref] ([ref])
- Cache `nodes` property on Graph ([ref])
- Fixes [ref]: Errors on non-distinct bipartite node sets ([ref])
- Added documentation for branching_weight() solving issue [ref] ([ref])
- Distance measures example ([ref])
- Corrected the documentation of find_negative_cycle() solving issue [ref] ([ref])
- Added examples in connected and strongly connected functions ([ref])
- Update GH actions ([ref])
- Remove `_mat_spect_approx` in favor of simpler procedure ([ref])
- Replace np.flip with indexing in layouts. ([ref])
- Cache edges, degree, adj properties of Graph classes ([ref])
- Disallow isolated nodes for Eulerian Path ([ref])
- Fix triadic census ([ref])
- Adjust the usage of nodes_or_number decorator ([ref])
- Use new ubuntu LTS release ([ref])
- Build docs with Py 3.9 ([ref])
- added example on moral graph ([ref])
- Added examples in weakly_connected.py ([ref])
- Designate 2.8.1rc1 release
- Bump release version
- Rm unnecessary input validation from moral_graph. ([ref])
- DOC: fix up links, remove references to directed graphs, add proper cites ([ref])
- Added example under unary operators ([ref])
- Added docstring examples to matching functions ([ref])
- doc: fix typos in docstring and comment ([ref])
- DOC: remove note re: non-existent param ([ref])
- added examples to covering.py ([ref])
- added examples on chain decomposition ([ref])
- Fix typo ([ref])


Contributors
------------

- William Allen
- Ross Barnowski
- Kelly Boothby
- Brit
- Guillem Francès
- Brian A. Heckman
- Horst JENS
- Lukong123
- Jarrod Millman
- Omkaar
- Dan Schult
- Mridul Seth
- Nikita Sharma
- Tatsuya Shimoda
- Dilara Tekinoglu
- Stefan van der Walt
- Aaron Z
- code-review-doctor
- danielolsen
- sheldonkhall
