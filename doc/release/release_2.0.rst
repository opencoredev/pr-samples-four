NetworkX 2.0
============

Release date: 20 September 2017

Support for Python 3.6 added, drop support for Python 3.3.

See :doc:`migration_guide_from_1.x_to_2.0`.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our `gallery of examples
<https://networkx.org/documentation/latest/auto_examples/index.html>`_.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

This release is the result of over two years of work with 1212 commits and
193 merges by 86 contributors. Highlights include:

- We have made major changes to the methods in the Multi/Di/Graph classes.
  There is a `migration guide for people moving from 1.X to 2.0
  <https://networkx.org/documentation/latest/release/migration_guide_from_1.x_to_2.0.html>`_.

- We updated the documentation system.

API Changes
-----------

* Base Graph Class Changes
  With the release of NetworkX 2.0 we are moving towards a view/iterator reporting API.
  We used to have two methods for the same property of the graph, one that returns a
  list and one that returns an iterator. With 2.0 we have replaced them with a view.
  A view is a read-only object that is quick to create, automatically updated, and
  provides basic access like iteration, membership and set operations where appropriate.
  For example, ``G.nodes()`` used to return a list and ``G.nodes_iter()`` an iterator.
  Now ``G.nodes()`` returns a view and ``G.nodes_iter()`` is removed. ``G.degree()``
  returns a view with ``(node, degree)`` iteration, so that ``dict(G.degree())``
  returns a dict keyed by node with degree as value.
  The old behavior

    >>> G = nx.complete_graph(5)
    >>> G.nodes()  # doctest: +SKIP
    [0, 1, 2, 3, 4]
    >>> G.nodes_iter()  # doctest: +SKIP
    <dictionary-keyiterator at ...>

  has changed to

    >>> G = nx.complete_graph(5)
    >>> G.nodes()
    NodeView((0, 1, 2, 3, 4))
    >>> list(G.nodes())
    [0, 1, 2, 3, 4]

  New feature include lookup of node and edge data from the views, property
  access without parentheses, and set operations.

    >>> G.add_node(3, color='blue')
    >>> G.nodes[3]
    {'color': 'blue'}
    >>> G.nodes & {3, 4, 5}
    {3, 4}

  The following methods have changed:

    * Graph/MultiGraph

      * ``G.nodes()``
      * ``G.edges()``
      * ``G.neighbors()``
      * ``G.adjacency_list()`` and ``G.adjacency_iter()`` to ``G.adjacency()``
      * ``G.degree()``
      * ``G.subgraph()``
      * ``G.copy()``
      * ``G.__class__()`` should be replaced with ``G.fresh_copy()``

    * DiGraph/MultiDiGraph

      * ``G.nodes()``
      * ``G.edges()``
      * ``G.in_edges()``
      * ``G.out_edges()``
      * ``G.degree()``
      * ``G.in_degree()``
      * ``G.out_degree()``
      * ``G.reverse()``

  The following deprecated methods will be removed in a future release (3.0?).
      * ``G.node``, ``G.edge`` (replaced by G.nodes, G.edges)
      * ``G.add_path``, ``G.add_cycle``, ``G.add_star`` (Now ``nx.add_path(G,...``)
      * ``G.selfloop_edges``, ``G.nodes_with_selfloops``, ``G.number_of_selfloops``
        (Now ``nx.selfloop_edges(G)``, etc)

  Many subclasses have been changed accordingly such as:
    * AntiGraph
    * OrderedGraph and friends
    * Examples such as ThinGraph that inherit from Graph

* [`[ref] <[ref]>`_]
  The Graph class methods ``add_edge`` and ``add_edges_from`` no longer
  allow the use of the ``attr_dict`` parameter.  Instead use keyword arguments.
  Thus ``G.add_edge(1, 2, {'color': 'red'})`` becomes
  ``G.add_edge(1, 2, color='red')``.
  Note that this only works if the attribute name is a string. For non-string
  attributes you will need to add the edge and then update manually using
  e.g. ``G.edges[1, 2].update({0: "zero"})``

* [`[ref] <[ref]>`_]
  In addition to minimum spanning trees, a new function for calculating maximum
  spanning trees is now provided. The new API consists of four functions:
  ``minimum_spanning_edges``, ``maximum_spanning_edges``,
  ``minimum_spanning_tree``, and ``maximum_spanning_tree``.
  All of these functions accept an ``algorithm`` parameter which specifies the
  algorithm to use when finding the minimum or maximum spanning tree. Currently,
  Kruskal's and Prim's algorithms are implemented, defined as 'kruskal' and
  'prim', respectively. If nothing is specified, Kruskal's algorithm is used.
  For example, to calculate the maximum spanning tree of a graph using Kruskal's
  algorithm, the function ``maximum_spanning_tree`` has to be called like::

      >>> nx.maximum_spanning_tree(G, algorithm='kruskal')

  The ``algorithm`` parameter is new and appears before the existing ``weight``
  parameter. So existing code that did not explicitly name the optional
  ``weight`` parameter will need to be updated::

      >>> nx.minimum_spanning_tree(G, 'mass')  # old
      >>> nx.minimum_spanning_tree(G, weight='mass') # new

  In the above, we are still relying on the functions being imported into the
  top-level  namespace. We do not have immediate plans to deprecate this approach,
  but we recommend the following instead::

       >>> from networkx.algorithms import tree
       # recommended
       >>> tree.minimum_spanning_tree(G, algorithm='kruskal', weight='mass')
       >>> tree.minimum_spanning_edges(G, algorithm='prim', weight='mass')

* [`[ref] <[ref]>`_]
  Most of the ``shortest_path`` algorithms now raise a ``NodeNotFound`` exception
  when a source or a target are not present in the graph.

* [`[ref] <[ref]>`_]
  Centrality algorithms were harmonized with respect to the default behavior of
  the weight parameter. The default value of the ``weight`` keyword argument has
  been changed from ``weight`` to ``None``.  This affects the
  following centrality functions:

  - :func:`approximate_current_flow_betweenness_centrality()`
  - :func:`current_flow_betweenness_centrality()`
  - :func:`current_flow_betweenness_centrality_subset()`
  - :func:`current_flow_closeness_centrality()`
  - :func:`edge_current_flow_betweenness_centrality()`
  - :func:`edge_current_flow_betweenness_centrality_subset()`
  - :func:`eigenvector_centrality()`
  - :func:`eigenvector_centrality_numpy()`
  - :func:`katz_centrality()`
  - :func:`katz_centrality_numpy()`

* [`[ref] <[ref]>`_]
  New community detection algorithm provided. Fluid Communities is an
  asynchronous algorithm based on the simple idea of fluids interacting in an
  environment, expanding and pushing each other. The algorithm is completely
  described in `"Fluid Communities: A Competitive and Highly Scalable Community
  Detection Algorithm" <https://arxiv.org/pdf/1703.09307.pdf>`_.

* [`[ref] <[ref]>`_ and
  `[ref] <[ref]>`_]
  ``single_source_dijkstra``, ``multi_source_dijkstra`` and functions that use
  these now have new behavior when ``target`` is specified. Instead of
  returning dicts for distances and paths a 2-tuple of ``(distance, path)`` is
  returned.  When ``target`` is not specified the return value is still 2
  dicts.

* [`[ref] <[ref]>`_]
  ``set_node_attributes()`` and ``set_edge_attributes()`` now accept
  dict-of-dict input of shape ``{node/edge: {name: value}}`` in addition to
  previous valid inputs: ``{node/edge: value}`` and ``value``. The order of the
  parameters changed also: The second parameter "values" is the value argument
  and the third parameter "name" is the name of the attribute. "name" has
  default value ``None`` in which case "values" must be the newly allowed form
  containing names. Previously "name" came second without default, and "values"
  came third.

* [`[ref] <[ref]>`_] Move selfloop
  methods out of base classes to networkx functions.
  ``G.number_of_selfloops()``, ``G.selfloop_edges()``,
  ``G.nodes_with_selfloops()`` are now ``nx.number_of_selfloops(G)``,
  ``nx.selfloop_edges(G)``, ``nx.nodes_with_selfloops(G)``.

  ``G.node`` and ``G.edge`` are removed. Their functionality are replaced by
  ``G.nodes`` and ``G.edges``.

* [`[ref] <[ref]>`_]
  Previously, the function ``from_pandas_dataframe`` assumed that the dataframe
  has edge-list like structures, but ``to_pandas_dataframe`` generates an
  adjacency matrix.  We now provide four functions ``from_pandas_edgelist``,
  ``to_pandas_edgelist``, ``from_pandas_adjacency``, and ``to_pandas_adjacency``.

* [`[ref] <[ref]>`_]
  Removed ``draw_nx``, please use ``draw`` or ``draw_networkx``.

* [`[ref] <[ref]>`_]
  Rewrote ``topological_sort`` as a generator.  It no longer accepts
  ``reverse`` or ``nbunch`` arguments and is slightly faster.
  Added ``lexicographical_topological_sort``, which accepts a key.

Deprecations
------------

The following deprecated functions will be removed in 2.1.

- The function ``bellman_ford`` has been deprecated in favor of
  ``bellman_ford_predecessor_and_distance``.

- The functions ``to_pandas_dataframe`` and ``from_pandas_dataframe`` have been
  deprecated in favor of ``to_pandas_adjacency``, ``from_pandas_adjacency``,
  ``to_pandas_edgelist``, and ``from_pandas_edgelist``.

Contributors
------------

- Niels van Adrichem
- Kevin Arvai
- Ali Baharev
- Moritz Emanuel Beber
- Livio Bioglio
- Jake Bogerd
- Moreno Bonaventura
- Raphaël Bournhonesque
- Matthew Brett
- James Clough
- Marco Cognetta
- Jamie Cox
- Jon Crall
- Robert Davidson
- Nikhil Desai
- DonQuixoteDeLaMancha
- Dosenpfand
- Allen Downey
- Enrico
- Jens Erat
- Jeffrey Finkelstein
- Minas Gjoka
- Aravind Gollakota
- Thomas Grainger
- Aric Hagberg
- Harry
- Yawara ISHIDA
- Bilal AL JAMMAL
- Ryan James
- Omer Katz
- Janis Klaise
- Valentin Lorentz
- Alessandro Luongo
- Francois Malassenet
- Arya McCarthy
- Michael-E-Rose
- Peleg Michaeli
- Jarrod Millman
- Chris Morin
- Sanggyu Nam
- Nishant Nikhil
- Rhile Nova
- Ramil Nugmanov
- Juan Nunez-Iglesias
- Pim Otte
- Ferran Parés
- Richard Penney
- Phobia
- Tristan Poupard
- Sebastian Pucilowski
- Alexander Rodriguez
- Michael E. Rose
- Alex Ryan
- Zachary Sailer
- René Saitenmacher
- Felipe Schneider
- Dan Schult
- Scinawa
- Michael Seifert
- Mohammad Hossein Sekhavat
- Mridul Seth
- SkyTodInfi
- Stacey Smolash
- Jordi Torrents
- Martin Törnwall
- Jannis Vamvas
- Luca Verginer
- Prayag Verma
- Peter Wills
- Ianto Lin Xi
- Heqing Ya
- aryamccarthy
- chebee7i
- definitelyuncertain
- jfinkels
- juliensiebert
- leotrs
- leycec
- mcognetta
- numpde
- root
- salotz
- scott-vsi
- thegreathippo
- vpodpecan
- yash14123
- Neil Girdhar

Merged PRs
----------

- Gml read fix. ([ref])
- Small changes leftover from [ref] ([ref])
- Fix k_core for directed graphs. Add tests ([ref])
- Communicability fix ([ref])
- Allows weight functions in shortest path functions ([ref])
- minor doc changes on weighted.py ([ref])
- Fix minimum_st_edge_cut documentation. ([ref])
- Fix all_node_cuts corner cases: cycle and complete graphs. ([ref])
- Change add_path/star/cycle from methods to functions ([ref])
- branch 'edge-subgraph' from a contributor ([ref])
- Corrected eppstein matching ([ref])
- Nose ignore docstrings ([ref])
- Edited Doc Makefile so clean doesn't delete the examples folder ([ref])
- bug fix in convert_matrix.py ([ref])
- Avoid unnecessary eigenval sort in pagerank_numpy ([ref])
- Fix a typo in install.rst ([ref])
- Adds unorderable nodes test for dag_longest_path. ([ref])
- Improve drawing test scripts (typos, newlines, methods) ([ref])
- Improves test coverage for A* shortest path. ([ref])
- Improves test coverage for avg degree connectivity ([ref])
- Fix Graph() docstring to reflect input flexibility ([ref])
-  Fix sphinx autosummary doc generation errors. ([ref])
- Improve gexf.py ([ref])
- Readme.rst should mention Decorator package is required. ([ref])
- fix_duplicate_kwarg: Fix a duplicate kwarg that was causing to_agraph… ([ref])
- Cleans documentation for graph6 and sparse6 I/O. ([ref])
- Remove http server example ([ref])
- Generalize and improve docstrings of node_link.py ([ref])
- fix issue [ref] and PEP8 formatting ([ref])
- Uses weight function for dijkstra_path_length. ([ref])
- Change default role for sphinx to 'obj' ([ref])
- fixed typo s/abritrary/arbitrary/ ([ref])
- Fix bug in dtype-valued matrices ([ref])
- Adds example for using Graph.nodes() with default ([ref])
- Clarifies some examples for relabel_nodes(). ([ref])
- Cleans code and documentation for graph power. ([ref])
- Cleans the classes.function module. ([ref])
- UnboundLocalError if called with an empty graph ([ref])
- Standardized Bellman-Ford function calls ([ref])
- Nobody is in IRC ([ref])
- Uses add_weighted_edges_from function in MST test. ([ref])
- Adds multi-source Dijkstra's algorithm ([ref])
- Adds Voronoi cells algorithm ([ref])
- Fixes several issues with the Girvan-Newman partitioning function. Fixes [ref], [ref], [ref]  ([ref])
- Moves is_path from utils to simple_paths. ([ref])
- add max_iter and tol parameter for numpy version ([ref])
- Remove draw_graphviz function. Fixes [ref] ([ref])
- Fixes [ref] edge_load function needs documentation. ([ref])
- Update fixcoverage.py ([ref])
- Support digraphs in approximate min vertex cover ([ref])
- Simplifies code in functions for greedy coloring. ([ref])
- Allows arbitrary metric in geometric generators. ([ref])
- Fix spring_layout for single node graph. ([ref])
- Updates set_{node,edge}_attributes and docs. ([ref])
- Fixes tests for maximal matching. ([ref])
- Adds LFM benchmark graph generator for communities ([ref])
- Adds global and local efficiency functions. ([ref])
- Apply alphas to individual nodes ([ref])
- Code and tests for temporal VF2 ([ref])
- extend convert_bool in gexf.py and graphml.py to all valid boolean  ([ref])
- Remove encoded ... to plain ascii ([ref])
- Use not_implemented_for() for in_degree_centrality() and out_degree_centrality() ([ref])
- Issue 2072 weighted modularity ([ref])
- Simplifies eigenvector centrality implementation. ([ref])
- Fjmalass nodes as tuples ([ref])
- Generator rename ([ref])
- Ensure links in doc ```See also``` sections ([ref])
- Document integer-only numeric mixing ([ref])
- doc sphinx error removal ([ref])
- Correct see also links ([ref])
- Adjust layout.py function signatures, docs, exposure ([ref])
- Adds missing __all__ attributes. ([ref])
- Fixes 2 bugs in dominance frontier code ([ref])
- Created two new files: joint_degree_seq.py and test_joint_degree_seq.… ([ref])
- Adds Borůvka's minimum spanning tree algorithm. ([ref])
- Adds global/local reaching centrality functions. ([ref])
- Remove conflicts from [ref] (Update Exception Classes) ([ref])
- Add Exceptions for missing source in shortest_path ([ref])
- Docs for compose now warn about MultiGraph edgekeys ([ref])
- Improve Notes section on simplex and friends docs. ([ref])
- Add Dinitz' algorithm for maximum flow problems. ([ref])
- Removed duplicated method/doc (add_edges_from) ([ref])
- Bugfix for generic_multiedge_match (Issue [ref]) ([ref])
- Fix for 2015. ([ref])
- add_node, add_edge attr_dict change. ([ref])
- Handle graph name attribute in relabel_nodes ([ref])
- Fix fruchterman reingold bug and add more tests to layouts. ([ref])
- Adds exception: failed power iteration convergence ([ref])
- Tweak iteration logic of HITS ([ref])
- Fix PageRank personalize docstring ([ref])
- Set default source=None for dfs_tree ([ref])
- Fix docs for maximal_matching and tensor_product ([ref])
- Isolate edge key generation in multigraphs ([ref])
- Sort centralities together and outsource dispersion ([ref])
- Changed classic generators to use generators instead of lists ([ref])
- Adds beam search traversal algorithm with example ([ref])
- Turan graph ([ref])
- Removes irrelevant Notes section from docstring ([ref])
- Corrects logarithm base in example ([ref])
- Minor correction in documentation ([ref])
- Add Boykov Kolmogorov algorithm for maximum flow problems. ([ref])
- Remove temporary files after tests are run. ([ref])
- Add support for subgraphs with no edges in convert_matrix.to_scipy_sparse_matrix. ([ref])
- Add support for reading adjacency matrix in readwrite.pajek.parse_pajek. ([ref])
- Moves Graph Atlas to data file. ([ref])
- Refactor Dinitz' algorithm implementation. ([ref])
- Use arrays instead of matrices in scipy.linalg.expm() ([ref])
- Making in_edges equivalent to out_edges ([ref])
- Fix tests failing because of ordering issues. ([ref])
- Fix code escaping. ([ref])
- Add adjlist_outer_dict_factory. ([ref])
- Typo in scale free network generator documentation ([ref])
- Add link to nx.drawing.layout instead of mentioning nx.layout. ([ref])
- Example not working in tutorial ([ref])
- don't assume nodes are sortable when running dag_longest_path ([ref])
- Correct typo ([ref])
- Use ego graph when computing local efficiency ([ref])
- Make harmonic centrality more memory-efficient ([ref])
- have dag_longest_path_length return path length, not edge count ([ref])
- Added transitive_reduction in dag ([ref])
- alpha kwarg not used in pylab label drawing, added it here.   ([ref])
- Make PyDot Support Great Again ([ref])
- Unnecessary array copying in katz_centrality_numpy ? ([ref])
- Switch to faster smallest-last algorithm implementation. ([ref])
- Adds example for getting all simple edge paths. Fixes [ref]  ([ref])
- Remove obsolete testing tools. ([ref])
- Correct error in minimum_spanning_arborescence ([ref])
- Yield string, not dict, in dfs_labeled_edges. ([ref])
- Removes unnecessary convert_to_(un)directed func ([ref])
- Complete multipartite graph docs ([ref])
- fix LPA bug, see issues/2219 ([ref])
- Generalized degree ([ref])
- Turan docs ([ref])
- Fix broken link to the description of the P2G format. ([ref])
- Test ordering ([ref])
- add example of node weights ([ref])
- added parameter nbunch ([ref])
- Adds unit tests for using dtype with to_numpy_matrix ([ref])
- Adds chain decomposition algorithm. ([ref])
- add the Hoffman-Singleton graph ([ref])
- Allow grid_graph generator to accept tuple dim argument ([ref])
- pseudo -> pseudo (fixing typo) ([ref])
- Corrects navigable small world graph param docs ([ref])
- Fix bug in find_cycle. ([ref])
- flip source target ([ref])
- Simpler version of digitsrep(..) function ([ref])
- change articulation_points so that it only returns every vertex once ([ref])
- Use faster random geometric graph implementation. ([ref])
- Allow community asyn_lpa test to have two answers ([ref])
- Fix broken links and remove pdf files from Makefile ([ref])
- Documents orderable node requirement for isom. ([ref])
- Adds modularity measure for communities. ([ref])
- Simplifies degree sequence graph generators. ([ref])
- Adds tree encoding and decoding functions. ([ref])
- Corrects number_of_edges docs for directed graphs ([ref])
- Adds multigraph keys to Eulerian circuits ([ref])
- Update predecessors/successors in edge subgraph ([ref])
- Fix for [ref] ([ref])
- Raise an Exception for disconnected Graphs in bipartite.sets ([ref])
- fixes typo in NetworkXNotImplemented ([ref])
- Check alternating paths using iterative DFS in to_vertex_cover. ([ref])
- Fix typos in generating NXError in networkx.linalg.graphmatrix.incidence_matrix ([ref])
- [Fixes [ref]] remove calls to plt.hold(), deprecated in mpl2.0 ([ref])
- Fix broken links ([ref])
- Fix all tests for 3.6 ([ref])
- Improve bipartite documentation. ([ref])
- correct logic in GEXFWriter ([ref])
- list optional dependencies in setup.py ([ref])
- Gitwash update ([ref])
- Added cytoscape JSON handling ([ref])
- Fix for issues [ref] and [ref] ([ref])
- Workaround for gdal python3.6 at travis and more doctests fixes ([ref])
- Fixed bug on custom attrs usage: unavailable iteritems method for dict. ([ref])
- Fix sphinx errors and class outlines ([ref])
- Note the precondition that graphs are directed and acyclic ([ref])
- Add CONTRIBUTE file ([ref])
- Remove external module ([ref])
- Ensure `make html` doesn't fail build on exit ([ref])
- Cherry pick missing commits ([ref])
- Document release process ([ref])
- Update copyright ([ref])
- Remove deprecated code ([ref])
- Improve docs ([ref])
- WIP: Add note on how to estimate appropriate values for alpha ([ref])
- Travis refactor ([ref])
- Create separate functions for df as edge-lists and adjacency matrices ([ref])
- Use texext for math_dollar ([ref])
- Add drawing tests ([ref])
- Add threshold tests ([ref])
- Update docs ([ref])
- Prep beta release ([ref])
- Refactor travis tests and deploy docs with travis ([ref])
- matplotlib 2.1 deprecated is_string_like ([ref])
- topological_sort, lexicographical_topological_sort ([ref])
