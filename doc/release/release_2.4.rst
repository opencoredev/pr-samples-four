NetworkX 2.4
============

Release date: 16 October 2019

Supports Python 3.5, 3.6, 3.7, and 3.8.
This is the last release to support Python 3.5.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our `gallery of examples
<https://networkx.org/documentation/latest/auto_examples/index.html>`_.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

This release is the result of 6 months of work with over 200 commits by
67 contributors. Highlights include:

- Remove deprecated code from 1.x
- Support for Python 3.8
- Switched to pytest for testing
- Last release to support Python 3.5

New Functions:

- barycenter functions
- Bethe Hessian matrix function
- Eulerian Path methods
- group centrality measures
- subgraph monomorphisms
- k-truss algorithms
- onion decomposition
- resistance distance
- asteroidal triples
- non-randomness measures
- linear prufing
- minimum weight bipartite matching
- Incremental closeness centrality
- ISMAGS subgraph isomorphism algorithm
- create chordal graph of a graph

New generators

- Binomial tree generator
- Directed joint degree generator
- Random internet AS graph generator

New for Layouts

- spiral node layout routine
- support for 3d layouts


Improvements
------------
- allow average shortest path to use Floyd-Warshall method
- improve read/write of GML, GEXF, GraphML
- allow string or json object as input to jit_graph
- attempt to allow numpy.array input in place of lists in more places
- faster strongly connected components
- faster Floyd-Warshall Optimization
- faster global efficiency
- faster transitive closure
- fix unionfind; betweenness_subset; lexico-topo-sort; A*;
  inverse_line_graph; async label propagation; edgelist reading;
  Gomory-Hu flow method; label_propagation; partial_duplication;
  shell_layout with 1 node in shell; from_pandas_edgelist
- Documentation improvement and fixes


API Changes
-----------

A utility function is_list_of_ints became is_bunch_of_ints
and now tests int(item)==item instead of isinstance(_, int)
This allows e.g. floats whose values are integer.

Added utility make_list_of_ints to convert containers of
integer values to lists of integers


Deprecations
------------

Removed functions (marked as deprecated in NetworkX 2.1):

- attracting_component_subgraphs
- connected_component_subgraphs
- weakly_connected_component_subgraphs
- strongly_connected_component_subgraphs
- biconnected_component_subgraphs
- See docs for component functions for how to get subgraphs.

Graph Object methods removed (marked as deprecated 2.1)

- G.add_path
- G.add_cycle
- G.add_star
- G.nodes_with_selfloops
- G.number_of_selfloops
- G.selfloop_edges
- These are now NetworkX functions, e.g. nx.add_star(G, 5)
- G.node   --> use G.nodes
- G.fresh_copy   --> use G.__class__

Remove old names for graphview functions.

- ReverseView
- SubGraph
- SubMultiGraph
- SubMultiDiGraph
- SubDiGraph
- GraphView
- DiGraphView
- MultiGraphView
- MultiDiGraphView
- MultiReverseView
- Use reverse_view, subgraph_view and generic_graph_view.

Merged PRs
----------

A total of 205 changes have been committed.

- Bump release version
- algorithms/traversal/edgebfs name fix ([ref])
- Add see also links ([ref])
- Add the reference for the Harary graph generators ([ref])
- typo: swap source and target ([ref])
- Fix spring_layout bug with fixed nodes ([ref])
- Move LFR_benchmark to generators ([ref])
- Add barycenter algorithm ([ref])
- Add bethe hessian matrix ([ref])
- Binomial trees generator ([ref])
- Fix edge_color inconsistency with node_color and description. ([ref])
- Adding module for group centrality measures ([ref])
- Improve edgelist See Also ([ref])
- Typo fix ([ref])
- Add doc warning about self-loops for adamic_adar_index ([ref])
- Fix UnionFind set extraction ([ref])
- add required argument to `write_graphml` example ([ref])
- Fix centrality betweenness subset ([ref])
- Add two versions of Simrank similarity ([ref])
- Fixed typo
- Merge pull request [ref] from nandahkrishna/fix-typo-betweenness-centrality-subset-test
- Reorder and complete doc ([ref])
- added topo_order parameter to functions that rely on topological_sort ([ref])
- Implemented subgraph monomorphism ([ref])
- Set seed in random_degree_sequence_graph docstring test ([ref])
- Replace cb.iterable with np.iterable ([ref])
- don't remove ticks of other pyplot axes ([ref])
- Fix typo in "G>raph Modelling Language" ([ref])
- Naive k-truss algorithm implementation. ([ref])
- Adding onion decomposition ([ref])
- New Feature - Resistance Distance ([ref])
- No multigraphs for betweenness ([ref])
- Wheels are python 3 only
- Fix deprecation warning with Python 3.7 ([ref])
- Fix dfs_preorder_nodes docstring saying "edges" instead of "nodes" ([ref])
- Added group closeness and group degree centralities ([ref])
- Fixed incorrect docs ([ref])
- Fixes Issue [ref] - Bug in lexicographical_topological_sort() ([ref])
- AT-free graph recognition ([ref])
- Update introduction.rst ([ref])
- Full join operation and cograph generator ([ref])
- Optimize the strongly connected components algorithm. ([ref])
- Adding non-randomness measures for graphs ([ref])
- Added safeguards (input graph G) for non-randomness measures  ([ref])
- Optimize the strongly connected components algorithm - Take 2 ([ref])
- Small fix for bug found @ issue [ref] ([ref])
- Restore checking PyPy3 ([ref])
- Linear prufer coding ([ref])
- Fix inverse_line_graph. ([ref])
- Fix A* returning wrong solution ([ref])
- Implement minimum weight full matching of bipartite graphs ([ref])
- Get chordal graph for [ref] ([ref])
- Faster transitive closure computation for DAGs ([ref])
- Write mixed-type attributes correctly in write_graphml_lxml ([ref])
- Fixes some edge cases for inverse_line_graph(). ([ref])
- explicitly stated i.j convention in to_numpy_array
- Incremental Closeness Centrality (undirected, unweighted graphs) ([ref])
- Implement ISMAGS subgraph isomorphism algorithm ([ref])
- Fixes bug in networkx.algorithms.community.label_propagation.asyn_lpa_communities ([ref])
- When exporting to GML, write non 32-bit numbers as strings. ([ref])
- Try to bug Fix [ref] ([ref])
- add Directed Joint Degree Graph generator ([ref])
- typo ([ref])
- Fix a few documentation issues for the bipartite algorithm reference ([ref])
- i,j convention in adj mat i/o in relevant funcs
- Merge pull request [ref] from malch2/doc/update
- Add 3.8-dev to travis
- Fix dict iteration for Py3.8
- Ignore other failures for now
- Fix a typo in docstring for get_edge_data ([ref])
- Fix wrong title ([ref])
- Fix typo in docstring ([ref])
- Fix and Improve docstrings in graph.py ([ref])
- Improved graph class selection table ([ref])
- Add spiral layout for graph drawing ([ref])
- [ref] return coordinates of 3d layouts ([ref])
- Handle k==n within the Watts-Strogatz graph generator ([ref])
- Floyd-Warshall Optimization ([ref])
- Use Sphinx 2.2
- Add missing link to asteroidal docs
- Fix Sphinx warnings
- Fix Sphinx latexpdf build
- Updated Contributor list ([ref])
- Prim from list to set ([ref])
- Fix issue 3491 ([ref])
- Make Travis fail on Python 3.8 failures
- Fix test_gexf to handle default serialisation order of the XML attributes
- Remove future imports needed by Py2
- add internet_as_graph generator ([ref])
- remove cyclical references from OutEdgeDataView ([ref])
- Add minimum source and target margin to draw_networkx_edges. ([ref])
- fix to_directed function ([ref])
- Fixes [ref]:GEXF output problem ([ref])
- Global efficiency attempt to speed up ([ref])
- Bugfix: Added flexibility in reading values for label and id ([ref])
- Add method floyd-warshall to average_shortest_path_length ([ref])
- Replaced is with == and minor pycodestyle fixes ([ref])
- Fix many documentation based Issues ([ref])
- Resolve many documentation issues ([ref])
- Fixes [ref]  transitive_closure now returns self-loops when cycles present ([ref])
- Add support for initializing pagerank_scipy ([ref])
- Add last 7 lines of Gomory-hu algorithm Fixes [ref] ([ref])
- Implemented Euler Path functions ([ref])
- Fix the direction of edges in label_propagation.py ([ref])
- Removed unused import of random module ([ref])
- Fix operation order in partial_duplication_graph ([ref])
- Keep shells with 1 node away from origin in shell_layout ([ref])
- Allow jit_graph to read json string or json object ([ref])
- Fix typo within incode documentation ([ref])
- pycodestyle and update docs for greedy_coloring.py+tests ([ref])
- Add version badges
- Load long description from README
- Add missing code block ([ref])
- Change is_list_of_ints to make_list_of_ints ([ref])
- Handle edgeattr in from_pandas_edgelist when no columns match request ([ref])
- Make draft of release notes for v2.4
- Shift notes from dev to v2.4 filename.
- Use recent pypy
- Test Py 3.8 on macos
- add check of attr type before converting inf/nan in GEXF ([ref])
- Fix sphinx errors And add links to single_source_dijkstra in docs for dijkstra_path/length ([ref])
- Document subgraph_view ([ref])
- First round of pytest fixes
- Use class methods for class setup/teardown
- Have CIs use pytest
- Use class methods for class setup/teardown, cont.
- Do less testing (until we get it working)
- replace idiom from networkx import * in test files
- Fix assert funcs override
- Fix static methods in link_prediction
- Partially fix v2userfunc tests
- Fix graph/digraph tests
- Fix multigraph checks
- Fix multidigraph checks
- Fix test_function checks
- Fix distance_measures tests
- Fix decorators tests
- Fix some raises in test_mst
- Fix clique tests
- Fix yaml tests
- Fix tests in reportviews
- Fix vf2 tests
- Fix mst tests
- Fix gdal tests
- Convert nose.tools.assert_* functions into asserts
- Remove unused imports
- Fix some warnings
- Update testing instructions
- Re-enable all test platforms
- Fix some __init__ warnings
- replace nose yield tests in test_coloring.py
- Add testing, coverage, and dev environment info
- Try pytestimportorskip
- Another pair of variations on pytest.importorskip
- fix typo and try again
- Remove deprecated weakly_connected_component_subgraphs
- replace assert_almost_equal and raises in algorithms/tests
- set places=0 on tests that use old almost_equal
- Update nx.test()
- Have pytest run doctests / not sphinx
- Revert "Remove deprecated weakly_connected_component_subgraphs"
- remove warnings for using deprecated function
- Remove deprecated functions and methods. add to release notes.
- Fix subgraph_view testing
- remove tests of deprecated views and fix use of deprecated G.node
- tracking down use of deprecated functions
- Fix deprecated use of add_path/star/cycle
- reduce warnings for deprecated functions
- skirt issues with raises in test_harmonic
- reduce the number of warnings by removing deprecated functions
- convert_matrix demo of one way to get doctests to work
- Remove deprecated from examples
- Changes to convert_matrix and others that depend on np.matrix
- clean up doctest deprecated code
- More doctest corrections
- Fix examples
- Remove nose from generators
- Remove nose from utils
- Remove nose from classes
- Replace nose.assert_raises with pytest.raises
- Replace nose.raises with pytest.raises context manager
- Replace `eq_`, `ok_` with assert
- Use pytest for doctest
- Highlight switch to pytest in release notes
- Remove `from nose.tools import *`
- Remove nose.tools.SkipTest
- Finalize transition to pytest
- Merge pull request [ref] from stefanv/pytest-port
- Test Python 3.8 with AppVeyor
- Merge pull request [ref] from jarrodmillman/windows-py3.8
- Remove deprecated weakly_connected_component_subgraphs
- Update release notes
- Update README
- Announce Python 3.8 support
- Designate 2.4rc1 release
- Bump release version
- Remove remaining SkipTests
- fix documentation notes ([ref]) ([ref])
- Test Py 3.8.0 on AppVeyor
- Speed up AppVeyor
- Cleanup travis config
- Improve CI caching
- Update Py 3.8 on travis
- Merge pull request [ref] from jarrodmillman/speedup-appveyor
- Finalize release notes

It contained the following 5 merges:

- Fixed typo in betweenness centrality subset test ([ref])
- explicitly stated i.j convention in to_numpy_array ([ref])
- pytest port ([ref])
- Test Python 3.8 with AppVeyor ([ref])
- Cleanup and speedup CI ([ref])

Contributors
------------

- Rajendra Adhikari
- Antoine Allard
- Antoine
- Salim BELHADDAD
- Luca Baldesi
- Tamás Bitai
- Tobias Blass
- Malayaja Chutani
- Peter Cock
- Almog Cohen
- Diogo Cruz
- Martin Darmüntzel
- Elan Ernest
- Jacob Jona Fahlenkamp
- Michael Fedell
- Andy Garfield
- Ramiro Gómez
- Haakon
- Alex Henrie
- Steffen Hirschmann
- Martin James McHugh III
- Jacob
- Søren Fuglede Jørgensen
- Omer Katz
- Julien Klaus
- Matej Klemen
- Nanda H Krishna
- Peter C Kroon
- Anthony Labarre
- Anton Lodder
- MCer4294967296
- Eric Ma
- Fil Menczer
- Erwan Le Merrer
- Alexander Metz
- Jarrod Millman
- Subhendu Ranajn Mishra
- Jamie Morton
- James Myatt
- Kevin Newman
- Aaron Opfer
- Aditya Pal
- Pascal-Ortiz
- Peter
- Jose Pinilla
- Alexios Polyzos
- Michael Recachinas
- Efraim Rodrigues
- Adam Rosenthal
- Dan Schult
- William Schwartz
- Weisheng Si
- Kanishk Tantia
- Ivan Tham
- George Valkanas
- Stefan van der Walt
- Hsi-Hsuan Wu
- Haochen Wu
- Xiangyu Xu
- Jean-Gabriel Young
- bkief
- daniel-karl
- michelb7398
- mikedeltalima
- nandahkrishna
- skhiuk
- tbalint
