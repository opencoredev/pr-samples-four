NetworkX 3.0
============

Release date: 7 January 2023

Supports Python 3.8, 3.9, 3.10, and 3.11.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our :ref:`gallery of examples <examples_gallery>`.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

This release is the result of 8 months of work with over 180 changes by
41 contributors. We also have a `guide for people moving from NetworkX 2.X
to NetworkX 3.0 <https://networkx.org/documentation/latest/release/migration_guide_from_2.x_to_3.0.html>`_. Highlights include:

- Better syncing between G._succ and G._adj for directed G.
  And slightly better speed from all the core adjacency data structures.
  G.adj is now a cached_property while still having the cache reset when
  G._adj is set to a new dict (which doesn't happen very often).
  Note: We have always assumed that G._succ and G._adj point to the same
  object. But we did not enforce it well. If you have somehow worked
  around our attempts and are relying on these private attributes being
  allowed to be different from each other due to loopholes in our previous
  code, you will have to look for other loopholes in our new code
  (or subclass DiGraph to explicitly allow this).
- If your code sets G._succ or G._adj to new dictionary-like objects, you no longer
  have to set them both. Setting either will ensure the other is set as well.
  And the cached_properties G.adj and G.succ will be rest accordingly too.
- If you use the presence of the attribute `_adj` as a criteria for the object
  being a Graph instance, that code may need updating. The graph classes
  themselves now have an attribute `_adj`. So, it is possible that whatever you
  are checking might be a class rather than an instance. We suggest you check
  for attribute `_adj` to verify it is like a NetworkX graph object or type and
  then `type(obj) is type` to check if it is a class.
- We have added an `experimental plugin feature <[ref]>`_,
  which let users choose alternate backends like GraphBLAS, CuGraph for computation. This is an
  opt-in feature and may change in future releases.
- Improved integration with the general `Scientific Python ecosystem <https://networkx.org/documentation/latest/release/migration_guide_from_2.x_to_3.0.html#improved-integration-with-scientific-python>`_.
- New drawing feature (module and tests) from NetworkX graphs to the TikZ library of TeX/LaTeX.
  The basic interface is ``nx.to_latex(G, pos, **options)`` to construct a string of latex code or
  ``nx.write_latex(G, filename, as_document=True, **options)`` to write the string to a file.
- Added an improved subgraph isomorphism algorithm called VF2++.

Improvements
------------
- [`[ref] <[ref]>`_]
  Implements edge swapping for directed graphs.
- [`[ref] <[ref]>`_]
  Replace the implementation of ``lowest_common_ancestor`` and
  ``all_pairs_lowest_common_ancestor`` with a "naive" algorithm to fix
  several bugs and improve performance.
- [`[ref] <[ref]>`_]
  The ``mapping`` argument of the ``relabel_nodes`` function can be either a
  mapping or a function that creates a mapping. ``relabel_nodes`` first checks
  whether the ``mapping`` is callable - if so, then it is used as a function.
  This fixes a bug related for ``mapping=str`` and may change the behavior for
  other ``mapping`` arguments that implement both ``__getitem__`` and
  ``__call__``.
- [`[ref] <[ref]>`_]
  Implements computing and checking for minimal d-separators between two nodes.
  Also adds functionality to DAGs for computing v-structures.
- [`[ref] <[ref]>`_]
  ``is_path`` used to raise a `KeyError` when the ``path`` argument contained
  a node that was not in the Graph. The behavior has been updated so that
  ``is_path`` returns `False` in this case rather than raising the exception.
- [`[ref] <[ref]>`_]
  ``avg_shortest_path_length`` now raises an exception if the provided
  graph is directed but not strongly connected. The previous test (weak
  connecting) was wrong; in that case, the returned value was nonsensical.

API Changes
-----------

- [`[ref] <[ref]>`_]
  OrderedGraph and other Ordered classes are replaced by Graph because
  Python dicts (and thus networkx graphs) now maintain order.
- [`[ref] <[ref]>`_]
  The `attrs` keyword argument will be replaced with keyword only arguments
  `source`, `target`, `name`, `key` and `link` for `json_graph/node_link` functions.

Deprecations
------------

- [`[ref] <[ref]>`_]
  ``nx.nx_pydot.*`` will be deprecated in the future if pydot isn't being
  actively maintained. Users are recommended to use pygraphviz instead. 
- [`[ref] <[ref]>`_]
  The `attrs` keyword argument will be replaced with keyword only arguments
  `source`, `target`, `name`, `key` and `link` for `json_graph/node_link` functions.

Merged PRs
----------

- Bump release version
- Add characteristic polynomial example to polynomials docs ([ref])
- Remove deprecated function is_string_like ([ref])
- Remove deprecated function make_str ([ref])
- Remove unused 'name' parameter from `union` ([ref])
- Remove deprecated function is_iterator ([ref])
- Remove deprecated `euclidean` from geometric.py ([ref])
- Remove deprecated function utils.consume ([ref])
- Rm `to_numpy_recarray` ([ref])
- Remove deprecated function utils.empty_generator ([ref])
- Rm jit.py ([ref])
- Remove deprecated context managers ([ref])
- Remove deprecated function utils.to_tuple ([ref])
- Remove deprecated display_pygraphviz ([ref])
- Remove to_numpy_matrix & from_numpy_matrix ([ref])
- Remove deprecated decorator preserve_random_state ([ref])
- Remove deprecated function is_list_of_ints ([ref])
- Remove decorator random_state ([ref])
- remove `adj_matrix` from `linalg/graphmatrix.py` ([ref])
- Remove betweenness_centrality_source ([ref])
- Remove deprecated simrank_similarity_numpy ([ref])
- Remove networkx.testing subpackage ([ref])
- Change PyDot PendingDeprecation to Deprecation ([ref])
- Remove deprecated numeric_mixing_matrix ([ref])
- Remove deprecated functions make_small_graph and make_small_undirected_graph ([ref])
- Remove _naive_greedy_modularity_communities ([ref])
- Make chordal_graph_cliques a generator ([ref])
- update cytoscape functions to drop old signature ([ref])
- Remove deprecated functions dict_to_numpy_array2 and dict_to_numpy_array1 ([ref])
- Remove deprecated function utils.default_opener ([ref])
- Remove deprecated function iterable ([ref])
- remove old attr keyword from json_graph/tree ([ref])
- Remove generate_unique_node ([ref])
- Replace node_classification subpackage with a module ([ref])
- Remove gpickle ([ref])
- Remove deprecated function extrema_bounding ([ref])
- Remove coverage and performance from quality ([ref])
- Update return type of google_matrix to numpy.ndarray ([ref])
- Remove deprecated k-nearest-neighbors ([ref])
- Remove gdal dependency ([ref])
- Update return type of attrmatrix ([ref])
- Remove unused deprecated argument from to_pandas_edgelist ([ref])
- Remove deprecated function edge_betweeness ([ref])
- Remove pyyaml dependency ([ref])
- Remove copy methods for Filter* coreviews ([ref])
- Remove deprecated function nx.info ([ref])
- Remove deprecated n_communities argument from greedy_modularity_communities ([ref])
- Remove deprecated functions hub_matrix and authority_matrix ([ref])
- Make HITS numpy and scipy private functions ([ref])
- Add Triad example plot ([ref])
- Add gallery example visualizing DAG with multiple layouts ([ref])
- Make pagerank numpy and scipy private functions ([ref])
- Implement directed edge swap ([ref])
- Update relabel.py to preserve node order ([ref])
- Modify DAG example to show topological layout. ([ref])
- Add docstring example for self-ancestors/descendants ([ref])
- Update precommit linters ([ref])
- remove to/from_scipy_sparse_matrix ([ref])
- Clean up from PR [ref] ([ref])
- Corona Product ([ref])
- Add direct link to github networkx org sponsorship ([ref])
- added examples to efficiency_measures.py ([ref])
- added examples to regular.py ([ref])
- added examples to degree_alg.py ([ref])
- Add docstring examples for triads functions ([ref])
- Fix docbuild warnings: is_string_like is removed and indentation in corona product ([ref])
- Use py_random_state to control randomness of random_triad ([ref])
- Remove OrderedGraphs ([ref])
- Drop NumPy 1.19 ([ref])
- Speed up unionfind a bit by not adding root node in the path ([ref])
- Minor doc fixups ([ref])
- Attempt to reverse slowdown from hasattr  needed for cached_property ([ref])
- make lazy_import private and remove its internal use ([ref])
- strategy_saturation_largest_first now accepts partial colorings ([ref])
- Add weight distance metrics ([ref])
- docstring updates for `union`, `disjoint_union`, and `compose` ([ref])
- Update precommit hooks ([ref])
- Remove old Appveyor cruft ([ref])
- signature change for `node_link` functions: for issue [ref] ([ref])
- Replace LCA with naive implementations ([ref])
- Bump nodelink args deprecation expiration to v3.2 ([ref])
- Update mapping logic in `relabel_nodes` ([ref])
- Update pygraphviz ([ref])
- Further improvements to strategy_saturation_largest_first ([ref])
- Arf layout ([ref])
- [ENH] Find and verify a minimal D-separating set in DAG ([ref])
- Add Mehlhorn Steiner approximations ([ref])
- Preliminary VF2++ Implementation ([ref])
- Minor docstring touchups and test refactor for `is_path` ([ref])
- Switch to relative import for vf2pp_helpers. ([ref])
- Add vf2pp_helpers subpackage to wheel ([ref])
- Enhance biconnected components to avoid indexing ([ref])
- Update mentored projects list ([ref])
- Add concurrency hook to cancel jobs on new push. ([ref])
- Make all.py generator friendly ([ref])
- Only run scheduled pytest-randomly job in main repo. ([ref])
- Fix steiner tree test ([ref])
- Update doc requirements ([ref])
- VF2++ for Directed Graphs ([ref])
- Fix defect and update docs for MappedQueue, related to gh-5681 ([ref])
- Update pydata-sphinx-theme ([ref])
- Update numpydoc ([ref])
- Fixed test for average shortest path in the case of directed graphs ([ref])
- Update deprecations after 3.0 dep sprint ([ref])
- Use scipy.sparse array datastructure ([ref])
- Designate 3.0b1 release
- Bump release version
- Use org funding.yml
- Update which flow functions support the cutoff argument ([ref])
- Update GML parsing/writing to allow empty lists/tuples as node attributes ([ref])
- Warn on unused visualization kwargs that only apply to FancyArrowPatch edges ([ref])
- Fix weighted MultiDiGraphs in DAG longest path algorithms + add additional tests ([ref])
- Circular center node layout ([ref])
- Fix doc inconsistencies related to cutoff in connectivity.py and disjoint_paths.py ([ref])
- Remove deprecated maxcardinality parameter from min_weight_matching ([ref])
- Remove deprecated `find_cores` ([ref])
- Remove deprecated project function from bipartite package. ([ref])
- Improve test coverage for voterank algorithm ([ref])
- plugin based backend infrastructure to use multiple computation backends ([ref])
- Undocumented parameters in dispersion ([ref])
- Swap.py coverage to 100 ([ref])
- Improve test coverage for current_flow_betweenness module ([ref])
- Completed Testing in community.py resolves issue [ref] ([ref])
- Added an example to algebraic_connectivity ([ref])
- Add ThinGraph example to Multi*Graph doc_strings ([ref])
- Fix defect in eulerize, replace reciprocal edge weights ([ref])
- For issue [ref] Add test coverage for algorithms in beamsearch.py ([ref])
- Improve test coverage expanders stochastic graph generators ([ref])
- Update developer requirements  ([ref])
- Designate 3.0rc1 release
- Bump release version
- Tests added in test_centrality.py ([ref])
- add laplacian_spectrum example ([ref])
- PR for issue [ref] Improve test coverage for algorithms in betweenness_subset.py [ref] ([ref])
- Di graph edges doc fix ([ref])
- Improve coverage for core.py ([ref])
- Add clear edges method as a method to be frozen by nx.freeze ([ref])
- Adds LCA test case for self-ancestors from gh-4458. ([ref])
- Minor Python 2 cleanup ([ref])
- Add example laplacian matrix  ([ref])
- Revert 6219 and delete comment. ([ref])
- fix wording in error message ([ref])
- Rm incorrect test case for connected edge swap ([ref])
- add missing `seed` to function called by `connected_double_edge_swap` ([ref])
- Hide edges with a weight of None in A*. ([ref])
- Add dfs_labeled_edges reporting of reverse edges due to depth_limit. ([ref])
- Warn users about duplicate nodes in generator function input ([ref])
- Re-enable geospatial examples ([ref])
- Draft 3.0 release notes ([ref])
- Add 2.8.x release notes ([ref])
- doc: clarify allowed `alpha` when using nx.draw_networkx_edges ([ref])
- Add a contributor ([ref])
- Allow MultiDiGraphs for LCA ([ref])
- Update simple_paths.py to improve readability of the BFS. ([ref])
- doc: update documentation when providing an iterator over current graph to add/remove_edges_from. ([ref])
- Fix bug vf2pp is isomorphic issue 6257 ([ref])
- Improve test coverage for Eigenvector centrality  ([ref])
- Bug fix in swap: directed_edge_swap and double_edge_swap  ([ref])
- Adding a test to verify that a NetworkXError is raised when calling n… ([ref])
- Pin to sphinx 5.2.3 ([ref])
- Update pre-commit hooks ([ref])
- Update GH actions ([ref])
- Fix links in release notes ([ref])
- bug fix in smallworld.py: random_reference and lattice_reference ([ref])
- [DOC] Follow numpydoc standard in barbell_graph documentation ([ref])
- Update simple_paths.py: consistent behaviour for `is_simple_path` when path contains nodes not in the graph. ([ref])
- Correctly point towards 2.8.8 in release notes ([ref])
- Isomorphism improve documentation ([ref])
- Improvements and test coverage for `line.py` ([ref])
- Fix typo in Katz centrality comment ([ref])
- Broken link in isomorphism documentation ([ref])
- Update copyright years to 2023 ([ref])
- fix warnings for make doctest ([ref])
- fix whitespace issue in test_internet_as_graph ([ref])
- Create a Tikz latex drawing feature for networkx ([ref])
- Fix docstrings ([ref])
- Fix documentation deployment ([ref])
- Fix links to migration guide ([ref])
- Fix links to migration guide ([ref])
- Fix typo in readme file ([ref])
- Fix typos in the networkx codebase ([ref])
- Refactor vf2pp modules and test files ([ref])

Contributors
------------

- 0ddoe_s
- Abangma Jessika
- Adam Li
- Adam Richardson
- Ali Faraji
- Alimi Qudirah
- Anurag Bhat
- Ben Heil
- Brian Hou
- Casper van Elteren
- danieleades
- Dan Schult
- ddelange
- Dilara Tekinoglu
- Dimitrios Papageorgiou
- Douglas K. G. Araujo
- Erik Welch
- George Watkins
- Guy Aglionby
- Isaac Western
- Jarrod Millman
- Jim Kitchen
- Juanita Gomez
- Kevin Brown
- Konstantinos Petridis
- ladykkk
- Lucas H. McCabe
- Ludovic Stephan
- Lukong123
- Matt Schwennesen
- Michael Holtz
- Morrison Turnansky
- Mridul Seth
- nsengaw4c
- Okite chimaobi Samuel
- Paula Pérez Bianchi
- Radoslav Fulek
- reneechebbo
- Ross Barnowski
- Sebastiano Vigna
- stevenstrickler
- Sultan Orazbayev
- Tina Oberoi
