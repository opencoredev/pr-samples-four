.. _networkx_2.7:

NetworkX 2.7
============

Release date: 28 February 2022

Supports Python 3.8, 3.9, and 3.10

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our :ref:`gallery of examples <examples_gallery>`.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

This release is the result of 7 months of work with over 166 pull requests by
33 contributors. Highlights include:

.. warning::
   Hash values observed in outputs of
   `~networkx.algorithms.graph_hashing.weisfeiler_lehman_graph_hash`
   have changed in version 2.7 due to bug fixes. See gh-4946_ for details.
   This means that comparing hashes of the same graph computed with different
   versions of NetworkX (i.e. before and after version 2.7)
   could wrongly fail an isomorphism test (isomorphic graphs always have matching
   Weisfeiler-Lehman hashes). Users are advised to recalculate any stored graph
   hashes they may have on upgrading.

.. _gh-4946: [ref]

- Dropped support for Python 3.7.
- Added the Asadpour algorithm for solving the asymmetric traveling salesman
  problem: `~networkx.algorithms.approximation.traveling_salesman.asadpour_atsp`.
- Added the Louvain community detection algorithm:
  `~networkx.algorithms.community.louvain.louvain_communities` and
  `~networkx.algorithms.community.louvain.louvain_partitions`
- Removed all internal usage of the `numpy.matrix` class, and added a
  `FutureWarning` to all functions that return a `numpy.matrix` instance.
  The `numpy.matrix` class will be replaced with 2D `numpy.ndarray` instances
  in NetworkX 3.0.
- Added support for the `scipy.sparse` array interface. This includes
  `~networkx.convert_matrix.to_scipy_sparse_array` and
  `~networkx.convert_matrix.from_scipy_sparse_array`. In NetworkX 3.0,
  sparse arrays will replace sparse matrices as the primary interface to
  `scipy.sparse`. New code should use ``to_scipy_sparse_array`` and
  ``from_scipy_sparse_array`` instead of their matrix counterparts.
  In addition, many functions that currently return sparse matrices now raise
  a `FutureWarning` to indicate that they will return sparse arrays instead in
  NetworkX 3.0.
- Added generic dtype support to `~networkx.convert_matrix.to_numpy_array`.
  This adds support for generic attributes, such as adjacency matrices with
  complex weights. This also adds support for generic reduction functions in
  handling multigraph weights, such as ``mean`` or ``median``. Finally, this
  also includes support for structured dtypes, which enables the creation of
  multi-attribute adjacency matrices and replaces the less generic
  ``to_numpy_recarray``.
- Added support for computing betweenness centrality on multigraphs
- Added support for directed graphs and multigraphs to ``greedy_modularity_communities``.

GSoC PRs
--------

We added the work from four Google Summer of Code projects:

- `Louvain community detection algorithm`_
    - Program: Google Summer of Code 2021
    - Contributor: a contributor
    - Link to Proposal:  `GSoC 2021: Community Detection Algorithms <https://github.com/networkx/archive/blob/main/proposals-gsoc/GSoC-2021-Community-Detection-Algorithms.pdf>`__

- `Asadpour algorithm for directed travelling salesman problem`_
    - Program: Google Summer of Code 2021
    - Contributor: a contributor
    - Link to Proposal:  `GSoC 2021: Asadpour algorithm <https://github.com/networkx/archive/blob/main/proposals-gsoc/GSoC-2021-Asadpour-Asymmetric-Traveling%20Salesman-Problem.pdf>`__

- Pedagogical notebook: `Directed acyclic graphs and topological sort`_
    - Program: Google Summer of Code 2021
    - Contributor:  a contributor

- Pedagogical notebooks: `Graph assortativity`_ & `Network flow analysis and Dinitz algorithm`_
    - Program: Google Summer of Code 2021
    - Contributor: a contributor

.. _`Louvain community detection algorithm`: [ref]
.. _`Asadpour algorithm for directed travelling salesman problem`: [ref]
.. _`Directed acyclic graphs and topological sort`: [ref]
.. _`Graph assortativity`: [ref]
.. _`Network flow analysis and Dinitz algorithm`: [ref]

Improvements
------------

- [`[ref] <[ref]>`_]
  Add the Asadpour algorithm for solving the asymmetric traveling salesman
  problem.
- [`[ref] <[ref]>`_]
  Improve the validation and performance of ``nx.is_matching``,
  ``nx.is_maximal_matching`` and ``nx.is_perfect_matching``.
- [`[ref] <[ref]>`_]
  Fix handling of disconnected graphs when computing
  ``nx.common_neighbor_centrality``.
- [`[ref] <[ref]>`_]
  Add Louvain community detection.
- [`[ref] <[ref]>`_]
  Add Weisfeiler-Lehman hashing subgraph hashing.
- [`[ref] <[ref]>`_]
  Add an ``n_communities`` parameter to ``greedy_modularity_communities`` to
  terminate the search when the desired number of communities is found.
- [`[ref] <[ref]>`_] and
  [`[ref] <[ref]>`_]
  Fix handling of relabeled nodes in ``greedy_modularity_communities``.
- [`[ref] <[ref]>`_]
  Add betweenness centrality for multigraphs.
- [`[ref] <[ref]>`_]
  Fix ``degree_assortativity_coefficient`` for directed graphs.
- [`[ref] <[ref]>`_]
  Add support for directed graphs and multigraphs to ``greedy_modularity_communities``.
- [`[ref] <[ref]>`_]
  Improve implementation and documentation of ``descendants`` and ``ancestors``
- [`[ref] <[ref]>`_]
  Improve documentation and testing for directed acyclic graph module.
- [`[ref] <[ref]>`_]
  Improve documentation and testing of ``descendants_at_distance``.
- [`[ref] <[ref]>`_]
  Improve performance of ``complement_edges``.
- [`[ref] <[ref]>`_]
  Add ``geometric_edges`` to the ``nx`` namespace.
- [`[ref] <[ref]>`_]
  Add support for comment characters for reading data with ``read_edgelist``.
- [`[ref] <[ref]>`_]
  Improve performance and add support for undirected graphs and multigraphs to
  ``transitive_closure``.
- [`[ref] <[ref]>`_]
  Improve exception handling for writing data in GraphML format.
- [`[ref] <[ref]>`_]
  Improve support for floating point weights and resolution values in
  ``greedy_modularity_communities``.
- [`[ref] <[ref]>`_]
  Fix edge probability in ``fast_gnp_random_graph`` for directed graphs.
- [`[ref] <[ref]>`_]
  Fix defect in ``lowest_common_ancestors``.
- [`[ref] <[ref]>`_]
  Add ``find_negative_cycle`` for finding negative cycles in weighted graphs.
- [`[ref] <[ref]>`_]
  Improve documentation and testing of binary operators.
- [`[ref] <[ref]>`_]
  Add support for self-loop edges and improve performance of ``vertex_cover``.
- [`[ref] <[ref]>`_]
  Improve performance of ``*_all`` binary operators.
- [`[ref] <[ref]>`_]
  Allow ``edge_style`` to be a list of styles when drawing edges for DiGraphs.
- [`[ref] <[ref]>`_]
  Add support for the `scipy.sparse` array interface.
- [`[ref] <[ref]>`_]
  Improve readability of ``node_classification`` functions.
- [`[ref] <[ref]>`_]
  Adopt `math.hypot` which was added in Python 3.8.
- [`[ref] <[ref]>`_]
  Fix ``multipartite_layout`` for graphs with non-numeric nodes.
- [`[ref] <[ref]>`_]
  Allow ``arrowsize`` to be a list of arrow sizes for drawing edges.
- [`[ref] <[ref]>`_]
  Add a ``nodes`` keyword argument to ``find_cliques`` to add support for
  finding maximal cliques containing only a set of nodes.
- [`[ref] <[ref]>`_]
  Improve ``resistance_distance`` with advanced indexing.
- [`[ref] <[ref]>`_]
  Make ``omega()`` closer to the published algorithm. The value changes slightly.
  The ``niter`` parameter default changes from 1->5 in ``lattice_reference()``
  and from 100->5 in ``omega``.
- [`[ref] <[ref]>`_]
  Improve performance and readability of ``betweenness_centrality``.
- [`[ref] <[ref]>`_]
  Add support for `None` edge weights to bidirectional Dijkstra algorithm.
- [`[ref] <[ref]>`_]
  Improve performance of asynchronous label propagation algorithm for
  community detection, ``asyn_lpa_communities``.
- [`[ref] <[ref]>`_]
  Add generic dtype support to ``to_numpy_array``.
- [`[ref] <[ref]>`_]
  Improve ``karate_club_graph`` by updating to the weighted version from the original
  publication.
- [`[ref] <[ref]>`_]
  Improve input validation for ``json_graph``.
- [`[ref] <[ref]>`_]
  Improve performance of ``strongly_connected_components``.
- [`[ref] <[ref]>`_]
  Add support for structured dtypes to ``to_numpy_array``.
- [`[ref] <[ref]>`_]
  Add support for the `numpy.random.Generator` interface for random number
  generation.

API Changes
-----------

- The values in the dictionary returned by
  `~networkx.drawing.layout.rescale_layout_dict` are now `numpy.ndarray` objects
  instead of tuples. This makes the return type of ``rescale_layout_dict``
  consistent with that of all of the other layout functions.
- A ``FutureWarning`` has been added to ``google_matrix`` to indicate that the
  return type will change from a ``numpy.matrix`` object to a ``numpy.ndarray``
  in NetworkX 3.0.
- A ``FutureWarning`` has been added to ``attr_matrix`` to indicate that the
  return type will change from a ``numpy.matrix`` object to a ``numpy.ndarray``
  object in NetworkX 3.0.
- The ``is_*_matching`` functions now raise exceptions for nodes not in G in
  any edge.

Deprecations
------------

- [`[ref] <[ref]>`_]
  Deprecate the ``random_state`` alias in favor of ``np_random_state``
- [`[ref] <[ref]>`_]
  Deprecate the ``name`` kwarg from ``union`` as it isn't used.
- [`[ref] <[ref]>`_]
  Deprecate ``euclidean`` in favor of ``math.dist``.
- [`[ref] <[ref]>`_]
  Deprecate the ``hmn`` and ``lgc`` modules in ``node_classification``.
- [`[ref] <[ref]>`_]
  Deprecate ``to_scipy_sparse_matrix`` and ``from_scipy_sparse_matrix`` in
  favor of ``to_scipy_sparse_array`` and ``from_scipy_sparse_array``, respectively.
- [`[ref] <[ref]>`_]
  Deprecate ``make_small_graph`` and ``make_small_undirected_graph`` from the
  ``networkx.generators.small`` module.
- [`[ref] <[ref]>`_]
  Deprecate ``to_numpy_recarray`` in favor of ``to_numpy_array`` with a
  structured dtype.
- [`[ref] <[ref]>`_]
  Deprecate redundant ``info``.

Merged PRs
----------

A total of 166 changes have been committed.

- Support `comments=None` in read/parse edgelist ([ref])
- Add see also refs to de/stringizers in gml docstrings. ([ref])
- Add weisfeiler lehman subgraph hashing ([ref])
- Deprecate `random_state` decorator ([ref])
- Bug fix for issue [ref] :  corner-case bug in single_source_dijkstra ([ref])
- More informative GraphML exceptions ([ref])
- Minor updates to tutorial.rst and add docstring for data method of nodes/edges ([ref])
- Document `geometric_edges` and add it to main namespace ([ref])
- Fix small typo in `trophic_levels` documentation ([ref])
- Refactor `transitive_closure` ([ref])
- Fix fast_gnp_random_graph for directed graphs (issue [ref]) ([ref])
- Get number of edges by calling the proper method ([ref])
- Update mentored projects section in docs ([ref])
- Parametrize shortest path node-checking tests. ([ref])
- Create FUNDING.yml
- Deprecate union name param ([ref])
- Update FUNDING.yml
- vertex_cover: Added support for self-loop nodes ([ref])
- Update core dev team ([ref])
- Faster operators in algorithms/operators/all.py ([ref])
- DOC: Add links to proposals for completed projects ([ref])
- Consistent return type in dictionary output of rescale_layout and rescale_layout_dict ([ref])
- Change exception varname e to err ([ref])
- minor tweaks in assortativity docs and code ([ref])
- Allow edge style to be a list of styles for DiGraphs ([ref])
- Add examples and minor documentation refactor for operators/binary.py ([ref])
- Improve random graphs test suite for gnp generators (issue [ref]) ([ref])
- Add note about checking for path existence to all_simple_paths. ([ref])
- Fix message of raised exception in decorators. ([ref])
- Refactor linestyle test for FancyArrowPatches. ([ref])
- Drop Py37 ([ref])
- Use math.hypot ([ref])
- Add pyupgrade to pre-commit ([ref])
- Test on Python 3.10 ([ref])
- Use black 21.9b0 ([ref])
- Use sphinx 4.2 ([ref])
- Update example requirements ([ref])
- Update nx_pylab drawing edge color and width tests ([ref])
- Refactor node_classification to improve conciseness and readability ([ref])
- Add temporary pyparsing pin to fix CI. ([ref])
- Add option for arrowsize to be a list ([ref])
- List policies ([ref])
- Bugfix for issue 5123 ([ref])
- Test scipy and pandas on py3.10 ([ref])
- Deprecate `hmn` and `lgc` modules from the `node_classification` package ([ref])
- Rm passing ax.transOffset to LineCollection. ([ref])
- Add a function to find the negative cycle using bellman_ford ([ref])
- Add a Q&A to the contributor FAQ about algorithm acceptance policy. ([ref])
- DOC: Fix typo in docs for weighted shortest paths ([ref])
- Revert "Add temporary pyparsing pin to fix CI. ([ref])" ([ref])
- Only compute shortest path lengths when used ([ref])
- Add Mypy type checking infrastructure ([ref])
- xfail pydot tests. ([ref])
- Remove unused internal solver from algebraicconnectivity ([ref])
- Remove check/comment for scipy 1.1 behavior. ([ref])
- Test on Python 3.10 ([ref])
- Add regression test for ancestors/descendants w/ undir. G. ([ref])
- Rm internal function, use advanced indexing instead. ([ref])
- Fix missing import + tests in laplacian fns. ([ref])
- Investigate pre-release test failures ([ref])
- Rm assertion method in favor of assert statements. ([ref])
- Remove unused variable in mycielski.py ([ref])
- used queue instead of ordinary list ([ref])
- Add FutureWarning about matrix->array output to `google_matrix` ([ref])
- A few `np.matrix` cleanups ([ref])
- Rm internal laplacian in favor of laplacian_matrix. ([ref])
- [MRG] Create plot_subgraphs.py example ([ref])
- Add traveling salesman problem to example gallery ([ref])
- Fixed inconsistent documentation for nbunch parameter in DiGraph.edges() ([ref])
- Compatibility updates from testing with numpy/scipy/pytest rc's ([ref])
- Replace internal `close` fn with `math.isclose`. ([ref])
- Fix Python 3.10 deprecation warning w/ int div. ([ref])
- Touchups and suggestions for subgraph gallery example ([ref])
- Use new package name ([ref])
- Allowing None edges in weight function of bidirectional Dijkstra ([ref])
- Add an FAQ about assigning issues. ([ref])
- Update dev deps ([ref])
- Update minor doc issues with tex notation ([ref])
- Minor changes to speed up asynchronous label propagation for community detection. ([ref])
- Docstrings for the small.py module ([ref])
- Use scipy.sparse array datastructure ([ref])
- Update sphinx ([ref])
- Update year ([ref])
- Update extra dependencies ([ref])
- Update gexf website link in documentation ([ref])
- Update numpydoc ([ref])
- Initial setup of lazy_import functions. ([ref])
- Deprecate scipy sparse matrix conversion functions ([ref])
- Fix lowest_common_ancestors (issue [ref]) ([ref])
- Make small graph generator node test more specific. ([ref])
- Use from_dict_of_lists instead of make_small_graph in generators.small ([ref])
- Refactor `to_numpy_array` with advanced indexing ([ref])
- Fix: Update louvain_partitions for threshold (update mod to new_mod in each level) ([ref])
- Add exception for unconnected graph ([ref])
- Fixing Tarjan's strongly connected components algorithm implementation to have `O(|E|+|V|)` time complexity instead of `O(|V|^3)`. ([ref])
- Add weights to karate club graph ([ref])
- Fix functions appearing in variables `__all__` but not in docs for NX2.7 ([ref])
- Update to stable version of black ([ref])
- Add FutureWarning to `attr_matrix` to notify users of return type change ([ref])
- DOC: change status to accepted for NXEP2, add resolution ([ref])
- Update test requirements ([ref])
- Update scipy ([ref])
- DOC: Update documentation to include callables for weight argument ([ref])
- Update pygraphviz ([ref])
- Document default dtype in to_numpy_recarray docstring. ([ref])
- Rm unused AbstractSet. ([ref])
- Deprecate `make_small_graph` and `make_small_undirected_graph` ([ref])
- Update `draw_<layout>` docstrings with usage examples ([ref])
- More numpy.matrix cleanups for NX2.7 ([ref])
- MAINT: Cleanup assortativity module, remove unused variables ([ref])
- Add informative exception for drawing multiedge labels. ([ref])
- Potential resolution to full paths to functions in docs ([ref])
- MAINT: Cleanup link analysis module, remove unused variables ([ref])
- Use pytest-mpl ([ref])
- Keep omega within [-1, 1] bounds ([ref])
- Add support for finding maximal cliques containing a set of nodes ([ref])
- MAINT: Remove unnecessary helper functions, use inbuilt methods for line graph generator ([ref])
- sampling from dict_keys objects is deprecated. ([ref])
- Add support for `numpy.random.Generator` ([ref])
- Update matching functions for error validation and speed ([ref])
- Update release requirements ([ref])
- Add structured dtypes to `to_numpy_array` ([ref])
- Deprecate `to_numpy_recarray` ([ref])
- First pass at 2.7 release notes. ([ref])
- Add pickle and yaml migration info ([ref])
- Deprecate info ([ref])
- Fix pandas warning ([ref])
- Test on 3.11-dev ([ref])
- Designate 2.7rc1 release
- Bump release version
- Update release process ([ref])
- Update mentored project info with the expected time commitment ([ref])
- Use np.random.default_rng in example + other updates. ([ref])
- Remove stuff conda doesn't support ([ref])
- Fix spiral_layout when equidistant=True ([ref])
- Fix docs ([ref])

Contributors
------------

- Will Badart
- Ross Barnowski
- Mathieu Bastian
- Martin Becker
- Anutosh Bhat
- Alejandro Candioti
- Divyansh
- Andrew Eckart
- Yossi Eliaz
- Casper van Elteren
- Simone Gasperini
- Daniel Haden
- Leo Klarner
- Andrew Knyazev
- Fabrizio Kuruc
- Paarth Madan
- Jarrod Millman
- Achille Nazaret
- NikHoh
- Sultan Orazbayev
- Dimitrios Papageorgiou
- Aishwarya Ramasethu
- Ryuki
- Katalin Schmidt
- Dan Schult
- Mridul Seth
- Cirus Thenter
- James Trimble
- Vadim
- Hnatiuk Vladyslav
- Aaron Z
- eskountis
- kpberry
