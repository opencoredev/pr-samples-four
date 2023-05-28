NetworkX 2.1
============

Release date: 22 January 2018

Supports Python 2.7, 3.4, 3.5, and 3.6.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our `gallery of examples
<https://networkx.org/documentation/latest/auto_examples/index.html>`_.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

This release is the result of four months of work with 75 pull requests by
37 contributors. Highlights include:

  - Arrows for drawing DiGraph edges are vastly improved!
    And an example to show them.

  - More than 12 new functions for graph generation, manipulation and/or
    new graph algorithms.

    - Add a large clique size heuristic function ([ref])
    - Add rooted product function ([ref])
    - Label Propagation Community Detection ([ref])
    - Minimum cycle basis ([ref])
    - Add Mycielski Operator ([ref])
    - Adds prefix_tree, dag_to_branching, and example. ([ref])
    - Add inverse_line_graph generator from [ref] ([ref])
    - Steiner tree and metric closure. ([ref])
    - Add flow based node and edge disjoint paths. ([ref])
    - Update geometric networks with new models ([ref])
    - Graph edit distance ([ref])
    - Added function for finding a k-edge-augmentation ([ref])

  - G.name is no longer processed by graph operators. It remains as a
    property mechanism to access ``G.graph['name']`` but the user is in
    charge of updating or changing it for copies, subgraphs, unions and
    other graph operations.

Improvements
------------

  - Many bug fixes, documentation changes.
  - Speed improvements especially for subgraphs.
  - Changed input variable names for functions using ``**kwds``
    to avoid name collisions -- especially ``add_node``
  - New examples for arrows and spectral embedding of the grid graph.

API Changes
-----------

* [`[ref] <[ref]>`_]
  In ``geographical_threshold_graph``, starting in NetworkX 2.1 the parameter
  ``alpha`` is deprecated and replaced with the customizable ``p_dist``
  function parameter, which defaults to r^-2
  if ``p_dist`` is not supplied. To reproduce networks of earlier NetworkX
  versions, a custom function needs to be defined and passed as the ``p_dist``
  parameter. For example, if the parameter ``alpha`` = 2 was used in NetworkX 2.0,
  the custom function def custom_dist(r): r**-2 can be passed in versions >=2.1
  as the parameter p_dist = custom_dist to produce an equivalent network.
  Note the change in sign from +2 to -2 in this parameter change.

* [`[ref] <[ref]>`_]
  New algorithms for finding k-edge-connected components and k-edge-connected
  subgraphs in directed and undirected graphs. Efficient implementations are
  provided for the special case of k=1 and k=2. The new functionality is
  provided by:

     :func:`k_edge_components()`

     :func:`k_edge_subgraphs()`

* [`[ref] <[ref]>`_]
  New algorithm finding for finding k-edge-augmentations in undirected graphs.
  Efficient implementations are provided for the special case of k=1 and k=2.
  New functionality is provided by:

   - :func:`k_edge_augmentation()`

* [`[ref] <[ref]>`_]
  Removed ``bellman_ford``, please use
  ``bellman_ford_predecessor_and_distance``.

* [`[ref] <[ref]>`_]
  Removed ``to_pandas_dataframe`` and ``from_pandas_dataframe``, please use
  ``to_pandas_adjacency``, ``from_pandas_adjacency``, ``to_pandas_edgelist``,
  or ``from_pandas_edgelist``.

* [`[ref] <[ref]>`_]
  Add seed keyword argument to random_layout and spring_layout

* [`[ref] <[ref]>`_]
  Add threshold option to spring layout

* [`[ref] <[ref]>`_]
  max_weight_matching returns set of edges

* [`[ref] <[ref]>`_]
  Add directed graphs support for jit_graph reading

* [`[ref] <[ref]>`_]
  Control node-border color in draw_networkx_nodes

Deprecations
------------

* [`[ref] <[ref]>`_]
  Deprecate ``connected_component_subgraphs``, ``biconnected_component_subgraphs``,
  ``attracting_component_subgraphs``, ``strongly_connected_component_subgraphs``,
  ``weakly_connected_component_subgraphs``.
  Instead use: ``[G.subgraph(c) for c in *_components]``

Contributors
------------

- Jack Amadeo
- Boskovits
- Daniel Bradburn
- David Bradway
- Ariel Chinn
- Jon Crall
- Rodrigo Dorantes-Gilardi
- Bradley Ellert
- Adam Erispaha
- Ioannis Filippidis
- ForFer
- Louis Gatin
- Aric Hagberg
- Harry
- Huston Hedinger
- Charles Tapley Hoyt
- James Lamb
- Sanghack Lee
- MD
- Cole MacLean
- Marco
- Jarrod Millman
- Sanggyu Nam
- Viraj Parimi
- Dima Pasechnik
- Richard Penney
- Naresh Peshwe
- Zachary Sailer
- Dan Schult
- Jordi Torrents
- John Wegis
- aparamon
- aweltsch
- gfyoung
- md0000
- mddddd
- talhum


Merged PRs
----------

- Update Release Notes for v2.1 ([ref])
- Update release notes ([ref])
- Update copyright ([ref])
- Add a large clique size heuristic function ([ref])
- Remove automatic processing of G.name attribute ([ref])
- Add rooted product function ([ref])
- Label Propagation Community Detection ([ref])
- change variable names to avoid kwargs clobber ([ref])
- Minimum cycle basis ([ref])
- Deprecate component_subgraphs functions ([ref])
- Temporarily disable sphinx doctests ([ref])
- Adjust docs for graph class edge attrib assignment ([ref])
- Add directed graphs support for jit_graph reading ([ref])
- Arrows as a plot example. ([ref])
- Fix bug in len(edges) for self-loops ([ref])
- MRG: Remove ``to_pandas_dataframe`` and ``from_pandas_dataframe`` ([ref])
- Fix Pydot tests so works with new version 1.2.4 ([ref])
- MRG: Remove ``bellman_ford`` ([ref])
- Combine generator modules and tweak docs ([ref])
- Legacy array printing for NumPy 1.14+ ([ref])
- Fix rare structurally forbidden mappings bug. ([ref])
- Digraph Arrows to fix [ref] ([ref])
- use a generic Integral type for parameters check ([ref])
- Control node-border color in draw_networkx_nodes ([ref])
- Add seed keyword argument to random_layout and spring_layout ([ref])
- Add Mycielski Operator ([ref])
- Adds prefix_tree, dag_to_branching, and example. ([ref])
- Add inverse_line_graph generator from [ref] ([ref])
- Add docs for steiner_tree and metric_closure ([ref])
- Steiner tree and metric closure. ([ref])
- Correct docstring for weight parameter ([ref])
- Switch to xcode 7.3 for osx_image in .travis.yml ([ref])
- Change how sparse6 tests filenames ([ref])
- Add flow based node and edge disjoint paths. ([ref])
- Update geometric networks with new models ([ref])
- [WIP] Graph edit distance 2361 ([ref])
- max_weight_matching returns set of edges ([ref])
- Avoid keyword and attribute clash ([ref])
- Add threshold option to spring layout ([ref])
- Fix bug in expected_degree_graph generator ([ref])
- Add support for incomplete partitions in quotient_graph. ([ref])
- Fix SOURCE_DATE_EPOCH ignored bug ([ref]) ([ref])
- Makes write_graph6 less memory-intensive. ([ref])
- all_simple_paths should not return cycles. Fix issue [ref] ([ref])
- Fix typo in write_gml and add test ([ref])
- Fix bug and add checks for non-convergent fiedler_vector ([ref])
- Dictionary comprehensions from [ref] merged conflicts ([ref])
- Fix 2763: Typo `furether` in networkx tutorial documentation ([ref])
- Fix [ref]: ensure add_path to add the first node ([ref])
- a minor correction in docs ([ref])
- Speedups for subgraph and copy methods ([ref])
- fix typo in tutorial ([ref])
- Expand documentation regarding strong connectivity ([ref])
- Correct when we raise NetworkXNotImplemented ([ref])
- removed list conversion from _triangles_and_degree_iter ([ref])
- nx_shp fixes ([ref])
- removed reference to create_using from union docs ([ref])
- Copy graph in transitive closure algorithm. ([ref])
- Fix dag_longest_path bug ([ref])
- Fix for inter_community_edges ([ref])
- Fix shortest_simple_paths. Issue [ref] ([ref])
- Update migration_guide_from_1.x_to_2.0.rst ([ref])
- mention `doc.txt` in `requirements/README.md` ([ref])
- docs(centrality/dispersion): updating contributor email address ([ref])
- Fixes bug [ref] by removing arrow labels ([ref])
- Add example of spectral embedding of the grid graph ([ref])
- Fix create_using of nx.from_pandas_adjacency() ([ref])
- Added function for finding a k-edge-augmentation ([ref])
- rm arg `strict` from function `networkx.drawing.nx_pydot.to_pydot` ([ref])
- Fixed problem parsing graphml with nodes in groups ([ref])
- Remove unused imports ([ref])
- Improve subgraph node iteration ([ref])
- Added Kamada-Kawai functions to Sphinx documentation ([ref])
- unpacked dict to provide kwargs when creating nodes from shapefiles ([ref])
- Fix typo in documentation ([ref])
