.. _networkx_2.6:

NetworkX 2.6
============

Release date: 08 July 2021

Supports Python 3.7, 3.8, and 3.9.

This release has a larger than normal number of changes in preparation for the upcoming 3.0 release.
The current plan is to release 2.7 near the end of summer and 3.0 in late 2021.
See :doc:`migration_guide_from_2.x_to_3.0` for more details.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our :ref:`gallery of examples <examples_gallery>`
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

This release is the result of 11 months of work with over 363 pull requests by
91 contributors. Highlights include:

- Dropped support for Python 3.6
- Dropped "decorator" library dependency
- Improved example gallery
- Removed code for supporting Jython/IronPython
- The ``__str__`` method for graph objects is more informative and concise.
- Improved import time
- Improved test coverage
- New documentation theme
- Add functionality for drawing self-loop edges
- Add approximation algorithms for Traveling Salesman Problem

New functions:

- Panther algorithm
- maximum cut heuristics
- equivalence_classes
- dedensification
- random_ordered_tree
- forest_str
- snap_aggregation
- networkx.approximation.diameter
- partition_quality
- prominent_group
- prefix_tree_recursive
- topological_generations

NXEPs
-----

**N**\etwork\ **X** **E**\nhancement **P**\roposals capture changes
that are larger in scope than typical pull requests, such as changes to
fundamental data structures.
The following proposals have come under consideration since the previous
release:

- :ref:`NXEP2`
- :ref:`NXEP3`

Improvements
------------

- [`[ref] <[ref]>`_]
  Adds the Panther algorithm for top-k similarity search.
- [`[ref] <[ref]>`_]
  Adds heuristics for approximating solution to the maximum cut problem.
- [`[ref] <[ref]>`_]
  Adds ``equivalence_classes`` to public API.
- [`[ref] <[ref]>`_]
  ``nx.info`` is more concise.
- [`[ref] <[ref]>`_]
  Improve performance of ``transitivity``.
- [`[ref] <[ref]>`_]
  UnionFind.union selects the heaviest root as the new root
- [`[ref] <[ref]>`_]
  Adds ``dedensification`` function in a new ``summarization`` module.
- [`[ref] <[ref]>`_]
  Adds ``forest_str`` for string representation of trees.
- [`[ref] <[ref]>`_]
  pagerank uses scipy by default now.
- [`[ref] <[ref]>`_]
  simrank_similarity uses numpy by default now.
- [`[ref] <[ref]>`_]
  New ``source`` argument to ``has_eulerian_path`` to look for path starting at
  source.
- [`[ref] <[ref]>`_]
  Use ``bidirectional_dijkstra`` in ``shortest_path`` for weighted graphs
  to improve performance.
- [`[ref] <[ref]>`_]
  Adds ``nodelist`` argument to ``triadic_census``
- [`[ref] <[ref]>`_]
  Improve ``group_betweenness_centrality``.
- [`[ref] <[ref]>`_]
  Add ``sources`` parameter to allow computing ``harmonic_centrality`` from a
  subset of nodes.
- [`[ref] <[ref]>`_]
  Adds the ``snap`` summarization algorithm.
- [`[ref] <[ref]>`_]
  Adds the ``diameter`` function for approximating the lower bound on the
  diameter of a graph.
- [`[ref] <[ref]>`_]
  Handle negative weights in clustering algorithms.
- [`[ref] <[ref]>`_]
  Improved performance of ``edge_boundary``.
- [`[ref] <[ref]>`_]
  Adds ``prominent_group`` function to find prominent group of size k in
  G according to group_betweenness_centrality.
- [`[ref] <[ref]>`_]
  Graph intersection now works when input graphs don't have the same node sets.
- [`[ref] <[ref]>`_]
  Adds approximation algorithms for solving the traveling salesman problem,
  including ``christofides``, ``greedy_tsp``, ``simulated_annealing_tsp``,
  and ``threshold_accepting_tsp``.
- [`[ref] <[ref]>`_]
  ``prefix_tree`` now uses a non-recursive algorithm. The original recursive
  algorithm is still available via ``prefix_tree_recursive``.
- [`[ref] <[ref]>`_]
  New ``initial_graph`` argument to ``barabasi_albert_graph`` and
  ``dual_barabasi_albert_graph`` to supply an initial graph to the model.
- [`[ref] <[ref]>`_]
  ``modularity_max`` now supports edge weights.
- [`[ref] <[ref]>`_]
  Improved performance of ``scale_free_graph``.
- [`[ref] <[ref]>`_]
  Added `argmap` function to replace the decorator library dependence
- [`[ref] <[ref]>`_]
  Adds ``topological_generations`` function for DAG stratification.
- [`[ref] <[ref]>`_]
  Improved reproducibility of geometric graph generators.
- [`[ref] <[ref]>`_]
  Adds ``margins`` keyword to ``draw_networkx_nodes`` to control node clipping
  in images with large node sizes.
- [`[ref] <[ref]>`_]
  Use ``scipy`` implementation for ``hits`` algorithm to improve performance.
- [`[ref] <[ref]>`_]
  Improve performance of ``scipy`` implementation of ``hits`` algorithm.

API Changes
-----------

- [`[ref] <[ref]>`_]
  ``partition`` argument of `quotient_graph` now accepts dicts
- [`[ref] <[ref]>`_]
  Removed ``tracemin_chol``.  Use ``tracemin_lu`` instead.
- [`[ref] <[ref]>`_]
  In `to_*_array/matrix`, nodes in nodelist but not in G now raise an exception.
  Use G.add_nodes_from(nodelist) to add them to G before converting.
- [`[ref]  <[ref]>`_]
  Internally `.nx_pylab.draw_networkx_edges` now always generates a
  list of `matplotlib.patches.FancyArrowPatch` rather than using
  a `matplotlib.collections.LineCollection` for un-directed graphs.  This
  unifies interface for all types of graphs.  In
  addition to the API change this may cause a performance regression for
  large graphs.
- [`[ref] <[ref]>`_]
  Added ``edge_key`` parameter for MultiGraphs in to_pandas_edgelist
- [`[ref] <[ref]>`_]
  Added ``create_using`` parameter to ``binomial_tree``
- [`[ref] <[ref]>`_]
  `relabel_nodes` used to raise a KeyError for a key in `mapping` that is not
  a node in the graph, but it only did this when `copy` was `False`. Now
  any keys in `mapping` which are not in the graph are ignored.
- [`[ref] <[ref]>`_]
  Moves ``maximum_independent_set`` to the ``clique`` module in ``approximation``.
- [`[ref] <[ref]>`_]
  Deprecate ``performance`` and ``coverage`` in favor of ``partition_quality``,
  which computes both metrics simultaneously and is more efficient.
- [`[ref] <[ref]>`_]
  `label_propagation_communities` returns a `dict_values` object of community
  sets of nodes instead of a generator of community sets. It is still iterable,
  so likely will still work in most user code and a simple fix otherwise:
  e.g., add ``iter( ... )`` surrounding the function call.
- [`[ref] <[ref]>`_]
  `prefix_tree` used to return `tree, root` but root is now always 0
  instead of a UUID generate string. So the function returns `tree`.
- [`[ref] <[ref]>`_]
  The variable `NIL` ="NIL" has been removed from `networkx.generators.trees`
- [`[ref] <[ref]>`_]
  The function `naive_greedy_modularity_communities` now returns a
  list of communities (like `greedy_modularity_communities`) instead
  of a generator of communities.
- [`[ref] <[ref]>`_]
  Deprecate the ``attrs`` keyword argument in favor of explicit keyword
  arguments in the ``json_graph`` module.
- [`[ref] <[ref]>`_]
  The unused ``normalized`` parameter has been removed
  from ``communicability_betweenness_centrality``
- [`[ref] <[ref]>`_]
  Added ``dtype`` parameter to adjacency_matrix
- [`[ref] <[ref]>`_]
  Output of `numeric_mixing_matrix` and `degree_mixing_matrix` no longer
  includes rows with all entries zero by default. The functions now accept
  a parameter `mapping` keyed by value to row index to identify each row.
- [`[ref] <[ref]>`_]
  The function ``spring_layout`` now ignores 'fixed' nodes not in the graph

Deprecations
------------

- [`[ref] <[ref]>`_]
  Deprecate ``to_numpy_matrix`` and ``from_numpy_matrix``.
- [`[ref] <[ref]>`_]
  Deprecate ``networkx.utils.misc.is_iterator``.
  Use ``isinstance(obj, collections.abc.Iterator)`` instead.
- [`[ref] <[ref]>`_]
  Deprecate ``networkx.utils.misc.is_list_of_ints`` as it is no longer used.
  See ``networkx.utils.misc.make_list_of_ints`` for related functionality.
- [`[ref] <[ref]>`_]
  Deprecate ``read_yaml`` and ``write_yaml``.
- [`[ref] <[ref]>`_]
  Deprecate ``read_gpickle`` and ``write_gpickle``.
- [`[ref] <[ref]>`_]
  Deprecate ``read_shp``, ``edges_from_line``, and ``write_shp``.
- [`[ref] <[ref]>`_]
  Deprecate ``pagerank_numpy``, ``pagerank_scipy``.
- [`[ref] <[ref]>`_]
  Deprecate ``copy`` method in the coreview Filtered-related classes.
- [`[ref] <[ref]>`_]
  Deprecate unused ``order`` parameter in to_pandas_edgelist.
- [`[ref] <[ref]>`_]
  Deprecate ``jit_data`` and ``jit_graph``.
- [`[ref] <[ref]>`_]
  Deprecate ``consume``.
- [`[ref] <[ref]>`_]
  Deprecate ``iterable``.
- [`[ref] <[ref]>`_]
  Deprecate ``performance`` and ``coverage`` in favor of ``partition_quality``.
- [`[ref] <[ref]>`_]
  Deprecate ``generate_unique_node``.
- [`[ref] <[ref]>`_]
  Deprecate ``empty_generator``.
- [`[ref] <[ref]>`_]
  Deprecate ``default_opener``.
- [`[ref] <[ref]>`_]
  Deprecate ``hub_matrix`` and ``authority_matrix``
- [`[ref] <[ref]>`_]
  Deprecate the ``Ordered`` graph classes.
- [`[ref] <[ref]>`_]
  The ``nx_yaml`` function has been removed along with the dependency on
  ``pyyaml``. Removal implemented via module ``__getattr__`` to patch security
  warnings related to ``pyyaml.Loader``.
- [`[ref] <[ref]>`_]
  Deprecate ``preserve_random_state``.
- [`[ref] <[ref]>`_]
  Deprecate ``almost_equal``.
- [`[ref] <[ref]>`_]
  Deprecate ``run``.
- [`[ref] <[ref]>`_]
  Deprecate ``assert_nodes_equal``, ``assert_edges_equal``, and ``assert_graphs_equal``.
- [`[ref] <[ref]>`_]
  Deprecate ``adj_matrix``.
- [`[ref] <[ref]>`_]
  Deprecate ``simrank_similarity_numpy``.
- [`[ref] <[ref]>`_]
  Deprecate ``numeric_mixing_matrix``.
- [`[ref] <[ref]>`_]
  Deprecate ``k_nearest_neighbors``.

Merged PRs
----------

- Bump release version
- Update release process
- Update website doc
- fix issue [ref]: cytoscape_graph(input_data) did modify the original data ([ref])
- Some docstring fixes for draw_networkx_edge_labels() in nx_pylab.py + one typo ([ref])
- TST: add dtype to pandas test ([ref])
- Partitions for quotient graphs ([ref])
- graphml: re-add graph attribute type 'long' after 857aa81 removed it ([ref])
- Test mac osx via actions ([ref])
- DOC: Update docstrings in cytoscape module ([ref])
- rewrite add_nodes_from to relax code meant to allow ironpython pre-2.7.5 ([ref])
- Speed up transitivity, remove redundant call ([ref])
- NXEP 2 — API design of view slices ([ref])
- Cleanup old platforms ([ref])
- Fixed "topological_sort" typo ([ref])
- Make optional dependencies default on CPython
- Simplify imports
- Populate setup.py requires from requirements
- Update dependencies
- Remove _CholeskySolver
- to_numpy/scipy array functions should not allow non-nodes in nodelist ([ref])
- fix "see also" links in json_graph.tree ([ref])
- MAINT: changed is_string_like to isinstance ([ref])
- Fix UnionFind.union to select the heaviest root as the new root ([ref])
- CI: Configure circleCI to deploy docs. ([ref])
- MAINT: Update nx.info ([ref])
- Fix indexing in kernighan_lin_bisection ([ref])
- CI: Add GH fingerprint ([ref])
- Create ssh dir for circleci
- CI: update circleci doc deployment. ([ref])
- Revert "CI: Configure circleCI to deploy docs. ([ref])" ([ref])
- DOC: Add discussion to NXEP 2.
- Update format dependencies
- Use black for linting
- Format w/ black==20.8b1
- Check formatting of PRs via black ([ref])
- TST: Modify heuristic for astar path test. ([ref])
- MAINT: Deprecate numpy matrix conversion functions ([ref])
- Add roadmap ([ref])
- Add nx.info to str dunder for graph classes ([ref])
- DOC: Minor reformatting of contract_nodes docstring. ([ref])
- Fix betweenness_centrality doc paper links ([ref])
- Fix bug in has_eulerian_path for directed graphs  ([ref])
- Add PR template ([ref])
- Use seed to make plot fixed ([ref])
- Update giant component example ([ref])
- Update "house with colors" gallery example ([ref])
- Replace degree_histogram and degree_rank with a single example ([ref])
- Update Knuth miles example. ([ref])
- Update "four_grids" gallery example ([ref])
- Improve legibility of labels in plot_labels_and_colors example ([ref])
- Improve readability of chess_example in gallery ([ref])
- Fix contracted_edge for multiple edges ([ref])
- Add seeds to gallery examples for reproducibility ([ref])
- Add a 3D plotting example with matplotlib to the gallery ([ref])
- Deprecate `utils.is_iterator` ([ref])
- Deprecate utils.is_list_of_ints ([ref])
- Improve axes layout in plot_decomposition example ([ref])
- Update homepage URL ([ref])
- Build docs for deployment on Travis CI ([ref])
- Add simple graph w/ manual layout ([ref])
- Deprecate nx_yaml ([ref])
- Deprecate gpickle ([ref])
- Improve relabel coverage, tweak docstrings ([ref])
- Switch to travis-ci.com
- TST: Increase test coverage of convert_matrix ([ref])
- Add descriptive error message for Node/EdgeView slicing. NEXP2 ([ref])
- Don't import other people's version.py ([ref])
- TST: Refactor to improve coverage. ([ref])
- Improve readwrite test coverage ([ref])
- Fix typo ([ref])
- Update docstring of to_dict_of_dicts.
- Add tests for edge_data param.
- Minor touchups to docstring
- adds dedensification function ([ref])
- TST: improve multigraph test coverage to 100% ([ref])
- Add rainbow coloring example to gallery. ([ref])
- Test on Python 3.9 ([ref])
- Sphinx33 ([ref])
- fix order of yield and seen.update in all cc routines (see [ref] & [ref] & 3823) ([ref])
- Updates to slicing error message for reportviews ([ref])
- Eulerian path fix ([ref])
- Add FutureWarning in preparation for simplifying cytoscape function signatures. ([ref])
- Move a few imports inside functions to improve import speed of the library ([ref])
- Address comments from code review.
- Cleanup algebraicconnectivity ([ref])
- Switch from travis to gh actions ([ref])
- Fix ([ref])
- Fix travis doc deployment
- Fix gdal version on travis
- Update to_dict_of_dict edge_data ([ref])
- Update adjacency_iter to adjacency ([ref])
- Test and document missing nodes/edges in set_{node/edge}_attributes ([ref])
- Update tests and docs for has_eulerian_path ([ref])
- Deprecate nx_shp ([ref])
- Refactor and improve test coverage for restricted_view and selfloop_edges ([ref])
- Enable mayavi in sphinx gallery. ([ref])
- CI: Add mayavi conf to travis and GH for doc deploy ([ref])
- Fix doc build w/ GH actions
- Install vtk before mayavi
- Install vtk before mayavi
- Install vtk before mayavi
- Use bidirectional_dijkstra as default in weighted shortest_path ([ref])
- Add unit tests for utils.misc.flatten ([ref])
- Improve test coverage for coreviews.py ([ref])
- Update tutorial.rst - Fixes [ref] ([ref])
- Bugfix for issue 4336, moving try/except and adding else clause ([ref])
- Added nodelist attribute to triadic_census ([ref])
- API: always use list of FancyArrowPatch rather than LineCollection ([ref])
- MNT: make the self-loop appear in all cases ([ref])
- Add additional libraries to intersphinx mapping ([ref])
- Make nx.pagerank a wrapper around different implementations, use scipy one by default ([ref])
- MAINT: remove deprecated numpy type aliases. ([ref])
- DOC: Fix return type for random_tournament and hamiltonian_path ([ref])
- Skip memory leak test for PyPy ([ref])
- add OSMnx example ([ref])
- Update docstring for to_pandas_edgelist and add edgekey parameter ([ref])
- TST: Boost test coverage of nx_pylab module ([ref])
- Fixed issue where edge attributes were being silently overwritten during node contraction ([ref])
- CI: Fix CircleCI doc build failure ([ref])
- Improve test coverage of convert module ([ref])
- Add gene-gene network ([ref])
- Ignore expected warnings ([ref])
- Use matrix multiplication operator ([ref])
- code and doc fix for square_clustering algorithm in cluster.py ([ref])
- Remove xml import checks ([ref])
- fix typo in NXEP template ([ref])
- Add Panther algorithm per [ref] ([ref])
- Pagerank followup ([ref])
- Don't import nx from networkx ([ref])
- Modify and document behavior of nodelist param in draw_networkx_edges. ([ref])
- Add circuit plot ([ref])
- Add words graph plot ([ref])
- DOC: Remove repeated words ([ref])
- Add plot for rcm example ([ref])
- Fix small index iteration bug in kernighan_lin algorithm ([ref])
- Use str dunder ([ref])
- Use xetex for uft8 latex backend ([ref])
- Add recommended fonts to travis.yml. ([ref])
- CI: Workaround font naming bug. ([ref])
- DOC: geospatial example using lines ([ref])
- Add plotting examples for geospatial data ([ref])
- Increase coverage in graphviews.py ([ref])
- Refactor gallery ([ref])
- Safer repr format of variables ([ref])
- Updates to docs and imports for classic.py ([ref])
- Remove advanced example section ([ref])
- Add coreview objects to documentation ([ref])
- Add gallery example for drawing self-loops. ([ref])
- Add igraph example ([ref])
- Standard imports ([ref])
- Collect graphviz examples ([ref])
- NXEP 3: Allow generators to yield from edgelists ([ref])
- Update geospatial readme ([ref])
- DOC: Fix broken links in shortest_path docstrings ([ref])
- Improves description bfs_predecessors and bfs_successors. ([ref])
- Deprecate jit ([ref])
- JavaScript example: fix link ([ref])
- Deprecate utils.misc.consume ([ref])
- DOC: Switch from napoleon to numpydoc sphinx extension ([ref])
- Correct networkxsimplex docstring re: multigraph
- Correct networkxsimplex docstring re: multigraph ([ref])
- Maxcut heuristics ([ref])
- binomial_tree() with "create_using parameter ([ref])
- Reorganize tests ([ref])
- Drop Py3.6 support per NEP 29 ([ref])
- Add random_ordered_tree and forest_str ([ref])
- Deprecate iterable ([ref])
- Allow relabel_nodes mapping to have non-node keys that get ignored ([ref])
- Fixed docs + added decorator for k_components approx ([ref])
- Update docs for clustering Fixes [ref] ([ref])
- Handle self-loops for single self-loop (drawing) ([ref])
- Update GH actions links in README ([ref])
- Improve code coverage for cuts.py ([ref])
- Re-enable tests ([ref])
- Update Sphinx ([ref])
- Update pre-commit ([ref])
- Simplify example dependencies ([ref])
- Update geospatial readme ([ref])
- Update year ([ref])
- Drop Travis CI ([ref])
- Run pypy tests separately ([ref])
- Simplify version information ([ref])
- Delete old test ([ref])
- Gallery support for pygraphviz examples ([ref])
- TST: An approach to parametrizing read_edgelist tests. ([ref])
- Setup cross-repo doc deploy via actions. ([ref])
- use issue templates to redirect to discussions tab, add a bug report template ([ref])
- Fix performance issue in nx.edge_boundary ([ref])
- clean up list comp ([ref])
- Improve code coverage of swap.py ([ref])
- Clustering for signed weighted graphs ([ref])
- Fix docstrings and remove unused variables ([ref])
- Improving code coverage of chordal.py ([ref])
- Cliques on multigraph/directed graph types ([ref])
- Approximated Diameter  ([ref])
- `arrows` should be True by default for directed graphs ([ref])
- Remove unnecessary node_list from gallery example ([ref])
- fixing the width argument description of the function draw_networkx ([ref])
- Partially revert [ref] - Modify behavior of nodelist param in draw_networkx_edges. ([ref])
- Replace generate_unique_node internally where not needed ([ref])
- Extend harmonic centrality to include source nodes ([ref])
- improve group betweenness centrality ([ref])
- fixes GitHub Actions failures ([ref])
- updated cutoff def in weighted.py ([ref])
- Less strict on mayavi constraint for doc building. ([ref])
- Update docstring for ancestor and descendents ([ref])
- TST: Fix error in katz centrality test setup. ([ref])
- Correct mu parameter documentation for LFR ([ref])
- Pin pygeos==0.8 ([ref])
- Unpin pygeos ([ref])
- Test Windows via GH actions ([ref])
- Update documentation and testing of arbitrary_element ([ref])
- added test for max_iter argument
- reformatted test_kernighan_lin.py
- Simplify test pylab ([ref])
- Update README.rst
- Fix search ([ref])
- Add test Kernighan Lin Algorithm ([ref])
- Fix typos ([ref])
- Boiler plate for mentored projects documentation ([ref])
- Deprecate generate_unique_node ([ref])
- Check nodelist input to floyd_warshall ([ref])
- Improve intersection function ([ref])
- Pygraphviz choco ([ref])
- Add prominent group algorithm ([ref])
- Add partition_quality to compute coverage and performance  (coverage and perfor… ([ref])
- Use Pillow for viewing AGraph output and deprecate default_opener ([ref])
- Remove mktemp usage ([ref])
- Add an FAQ to the developer guide for new contributors ([ref])
- Improve test coverage and docs for nonrandomness ([ref])
- Collect label propagation communities in one go ([ref])
- Deprecate networkx.utils.empty_generator. ([ref])
- return earlier from `clique.graph_clique_number` ([ref])
- More for projects page: TSP and Graph Isomorphism ([ref])
- add recommended venv directory to .gitignore ([ref])
- adding weight description to centrality metrics ([ref])
- Add a good first issue badge to README  ([ref])
- add test to regular ([ref])
- Add scipy-1.6.1 to blocklist. ([ref])
- Deprecate hub_matrix and authority_matrix ([ref])
- Fix issue [ref]: generalized modularity maximization  ([ref])
- Improve doc example for find_cycle. ([ref])
- Correct and update Atlas example ([ref])
- Remove attr_dict from parameters list in the docstring ([ref])
- Verify edges are valid in is_matching() ([ref])
- Remove old file reference ([ref])
- Deprecate Ordered graph classes ([ref])
- Update CI to use main ([ref])
- Make main default branch (and remove gitwash) ([ref])
- Fix link for Katz centrality definition ([ref])
- fix for negative_edge_cycle weight kwarg to bellman_ford ([ref])
- Refactor bipartite and multipartite layout ([ref])
- Volunteering for mentorship ([ref])
- Adding an iterative version of prefix tree ([ref])
- Increase code coverage tournament ([ref])
- Fix to_vertex_cover ([ref])
- Reorganize minor submodule as subpackage ([ref])
- modularity_max: account for edge weights ([ref])
- Remove instances of random.sample from sets (deprecated in Python 3.9) ([ref])
- Fixing Bug in Transitive Reduction, resulting in loss of node/edge attributes ([ref])
- direct links to the tutorial and discussions in README ([ref])
- Pin upper bound of decorator dep. ([ref])
- fix typo ([ref])
- Updating average_clustering() documentation - Issue [ref] ([ref])
- rm nx import from docstring example. ([ref])
- CI: persist pip cache between circleci runs ([ref])
- Use pydata sphinx theme ([ref])
- O(n^2) -> O(n) implementation for scale_free_graph ([ref])
- TST: be more explicit about instance comparison. ([ref])
- fix typo in docstring (ismorphism -> isomorphism) ([ref])
- CI: Fix cartopy build failure in docs workflow ([ref])
- Add missing __all__'s to utils modules + test. ([ref])
- Add 2 articles for TSP project as references ([ref])
- Improve reproducibility of geometric graphs ([ref])
- Updated decorator requirement for [ref] ([ref])
- Gallery Example: Drawing custom node icons on network using MPL ([ref])
- Get rid of invalid escape sequences. ([ref])
- imread(url) is deprecated, use pillow + urllib to load image from URL ([ref])
- Add auto-margin scaling in draw_networkx_nodes function (fix for issue 3443) ([ref])
- Update documentation dependencies ([ref])
- Fix sphinx warnings during doc build. ([ref])
- Remove mayavi and cartopy dependencies ([ref])
- make plots less dense, enable plotting for igraph ([ref])
- fix urllib import ([ref])
- Improve documentation look ([ref])
- Add approximation algorithms for traveling salesman problem ([ref])
- adds implementation of SNAP summarization algorithm ([ref])
- Update black ([ref])
- Restructure documentation ([ref])
- Pin upper bound on decorator for 2.6 release. ([ref])
- Use `callable()` to check if the object is callable ([ref]) ([ref])
- Remove dictionary from signature of tree_graph and tree_data ([ref])
- Make nx.hits a wrapper around different implementations, use scipy one by default ([ref])
- restructured networksimplex.py and added test_networksimplex.py ([ref])
- Update requirements ([ref])
- Fix Sphinx errors ([ref])
- Add topological_generations function ([ref])
- Add `initial_graph` parameter to simple and dual Barábasi-Albert random graphs ([ref])
- Link to guides ([ref])
- switch alias direction of spring_layout and fruchterman_reingold_layout ([ref])
- Fix to_undirected doc typo ([ref])
- Deprecate preserve_random_state ([ref])
- Fixes read/write_gml with nan/inf attributes ([ref])
- Remove pyyaml dependency via module getattr ([ref])
- Use pytest.approx ([ref])
- DOC: Clarify behaviour of k_crust(G, k) ([ref])
- Limit number of threads used by OMP in circleci. ([ref])
- Deprecate run ([ref])
- Fix a few broken links in the html docs ([ref])
- Refactor testing utilities ([ref])
- Fix edge drawing performance regression ([ref])
- Draft 2.6 release notes ([ref])
- Fix bad import pattern ([ref])
- Add info about testing and examples ([ref])
- Remove unused `normalized` parameter from communicability_betweenness_centrality ([ref])
- add special processing of `multigraph_input` upon graph init ([ref])
- Add dtype argument to adjacency_matrix ([ref])
- Use scipy to compute eigenvalues ([ref])
- Default to NumPy for simrank_similarity ([ref])
- Remove "networkx" from top-level networkx namespace ([ref])
- Designate 2.6rc1 release
- Bump release version
- DOC: point towards web archive link in GML docs ([ref])
- Fix docstring typo ([ref])
- Reformatted  table to address issue [ref] ([ref])
- spring_layout: ignore 'fixed' nodes not in the graph nodes ([ref])
- Deserializing custom default properties graph ml ([ref])
- DOC: Fix links, use DOI links, wayback machine where required ([ref])
- Fix conda instructions ([ref])
- Decode GraphML/yEd shape type ([ref])
- bugfix-for-issue-4353: modify default edge_id format ([ref])
- Raise ValueError if None is added as a node. ([ref])
- Update arrows default value in draw_networkx. ([ref])
- Doc/fix 403 error drawing custom icons ([ref])
- Remove decorator dependency ([ref])
- Update docstrings for dfs and bfs edges and fix cross links ([ref])
- Fix graph_class usage in to_undirected method ([ref])
- Fix assortativity coefficient calculation ([ref])
- Deprecate numeric_mixing_matrix. ([ref])
- Update read_gml docstring with destringizer ex ([ref])
- Update release process ([ref])
- Designate 2.6rc2 release
- Bump release version
- Add 3.0 migration guide ([ref])
- quotient_graph doc fix ([ref])
- Page number for Katz centrality reference ([ref])
- Expand destringizer example in read_gml docstring ([ref])
- move partition checking outside private _quotient_graph function ([ref])
- Fixes [ref] - Add comment to parallel betweenness example ([ref])
- Minor Improvements on Networkx/algorithms/community/quality.py ([ref])
- Fix numeric and degree assortativity coefficient calculation ([ref])
- fix spelling in docstring of conftest.py ([ref])
- fix trouble with init_cycle argument to two TSP functions ([ref])
- split out deprecation. remove all changes to neighbor_degree ([ref])
- Add matrix market to readwrite reference ([ref])
- fix typo for PR number of deprecation ([ref])
- Fix neighbor degree for directed graphs ([ref])
- `descendants_at_distance` also for non-DiGraphs ([ref])
- Changes to rst files to make doctests pass ([ref])
- Fix version pull down ([ref])
- Finalize 2.6 release notes ([ref])

Contributors
------------

- AbhayGoyal
- Suvayu Ali
- Alexandre Amory
- Francesco Andreuzzi
- Salim BELHADDAD
- Ross Barnowski
- Raffaele Basile
- Jeroen Bergmans
- R. Bernstein
- Geoff Boeing
- Kelly Boothby
- Jeff Bradberry
- Erik Brendel
- Justin Cai
- Thomas A Caswell
- Jonas Charfreitag
- Berlin Cho
- ChristopherReinartz
- Jon Crall
- Michael Dorner
- Harshal Dupare
- Andrew Eckart
- Tomohiro Endo
- Douglas Fenstermacher
- Martin Fleischmann
- Martha Frysztacki [frɨʂtat͡skʲ]
- Debargha Ganguly
- CUI Hao
- Floris Hermsen
- Ward Huang
- Elgun Jabrayilzade
- Han Jaeseung
- Mohammed Kashif
- Alex Korbonits
- Mario Kostelac
- Sebastiaan Lokhorst
- Lonnen
- Delille Louis
- Xiaoyan Lu
- Alex Malins
- Oleh Marshev
- Jordan Matelsky
- Fabio Mazza
- Chris McBride
- Abdulelah S. Al Mesfer
- Attila Mester
- Jarrod Millman
- Miroslav Šedivý
- Harsh Mishra
- S Murthy
- Matthias Nagel
- Attila Nagy
- Mehdi Nemati
- Dimitrios Papageorgiou
- Vitaliy Pozdnyakov
- Bharat Raghunathan
- Randy
- Michael Recachinas
- Carlos González Rotger
- Taxo Rubio
- Dan Schult
- Mridul Seth
- Kunal Shah
- Eric Sims
- Ludovic Stephan
- Justin Timmons
- Andrea Tomassilli
- Matthew Treinish
- Milo Trujillo
- Danylo Ulianych
- Alex Walker
- Stefan van der Walt
- Anthony Wilder Wohns
- Levi John Wolf
- Xiangyu Xu
- Shichu Zhu
- alexpsimone
- as1371
- cpurmessur
- dbxnr
- wim glenn
- goncaloasimoes
- happy
- jason-crowley
- jebogaert
- josch
- ldelille
- marcusjcrook
- guy rozenberg
- tom
- walkeralexander
