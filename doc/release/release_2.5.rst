NetworkX 2.5
============

Release date: 22 August 2020

Supports Python 3.6, 3.7, and 3.8.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our `gallery of examples
<https://networkx.org/documentation/latest/auto_examples/index.html>`_.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

This release is the result of 10 months of work with over 200 commits by
92 contributors. Highlights include:

- Dropped support for Python 3.5.
- add Pathlib support to work with files.
- improve performance.
- Updated docs and tests.
- Removed code designed to work with Python 2.

New Functions:

- lukes_partitioning
- triadic analysis functions
- functions for trophic levels analysis
- d_separated
- is_regular and other regular graph measures
- graph_hash using Weisfeiler Lehman methods
- common_neighbor_centrality (CCPA link prediction)
- max_weight_clique
- path_weight and is_path
- rescale_layout_dict
- junction_tree

New generators:

- paley_graph
- interval_graph

New layouts:

- multipartite_layout


Improvements
------------

- Add governance documents, developer guide and community structures
- Implement explicit deprecation policy.
- Initiate an NX Enhancement Proposal (NXEP) system
- optimize single_source_shortest_path
- improved consistent "weight" specification in shortest_path routines
- Reduce numpy.matrix usage which is discouraged by numpy.
- improved line color
- better search engine treatment of docs
- lattice and grid_graph and grid_2d_graph can use dim=tuple
- fix initializer of kamada_kawai_layout algorithm
- moral and threshold functions now included in namespace and docs
- scale arrows better when drawing
- more uniform creation of random lobster graphs
- allow editing graph during iteration over connected_components
- better column handling in conversion of pandas DataFrame
- allow simrank_similarity with directed graph input
- ensure VoteRank ability is nonnegative
- speedup kernighan_lin_bisection
- speedup negative weight cycle detection
- tree_isomorphism
- rooted_tree_isomorphism
- Gexf edge attribute "label" is available


API Changes
-----------

- enabled "copy" flag parameter in `contracted_nodes`
- allow partially periodic lattices
- return value for minimum_st_node_cut now always a set
- removed unused "has_numpy" argument from create_py_random_state
- fixed return values when drawing empty nodes and edges
- allow sets and frozensets of edges as input to nx.Graph()
- "weight" can be function for astar, directional_dijkstra, all_shortest_path
- allow named key ids for GraphML edge writing
- all keywords are now checked for validity in nx.draw and friends
- EdgeDataView "in" operator checks if nodes are "in nbunch"
- remove completeness condition from minimum weight full matching
- option to sort neighbors in bfs traversal
- draw_networkx accepts numpy array for edgelist
- relabel_nodes with 2 nodes mapped to same node can now create multiedge
- steiner_tree works with MultiGraph
- Add `show` kwarg to view_pygraphviz ([ref])
- Prepare for turning chordal_graph_cliques into a generator ([ref])
- GraphML reader keyword force_multigraph creates MultiGraph even w/o multiedges


Deprecations
------------

- [`[ref] <[ref]>`_]
  Deprecate `make_str(x)` for `str(x)`.
  Deprecate `is_string_like(obj)` for `isinstance(obj, str)`.

- [`[ref] <[ref]>`_]
  Deprecate `literal_stringizer` and `literal_destringizer`.

- [`[ref] <[ref]>`_]
  Deprecate `reversed` context manager.

- [`[ref] <[ref]>`_]
  Deprecate `display_pygraphviz`.

- [`[ref] <[ref]>`_]
  Deprecate `chordal_graph_cliques` returning a set.

- [`[ref] <[ref]>`_]
  Deprecate `betweenness_centrality_source`.

- [`[ref] <[ref]>`_]
  Deprecate `edge_betweenness`.

- [`[ref] <[ref]>`_]
  Rename `_naive_greedy_modularity_communities` as `naive_greedy_modularity_communities`.

Merged PRs
----------

A total of 256 changes have been committed.

- Bump release version
- Update release process
- Drop support for Python 3.5
- fix typo docs
- Remove old Python 2 code
- Enable more doctests
- Fix pydot tests
- Unclear how to test the test helper function
- Pathlib introduced in Py 3.4
- Remove code using sys.version_info to detect Python 2
- Use yield from
- PEP8 fixes to tests
- Remove unused imports
- Use pytest.importorskip
- PEP8 fixes
- Remove unused imports
- Add pep8_speaks conf
- Use itertools accumulate
- Fixes issue 3610: Bug in version attribute of gexf.py
- Ignore W503
- Run doctest without optional dependencies
- Skip doctests when missing dependencies
- Remove sed imports
- Enable tests ([ref])
- `contracted_nodes` copy flag added ([ref])
- Deprecate make_str
- Deprecate is_string_like
- Fix PEP8 issues
- Enable ThinGraph tests ([ref])
- Optimize _single_shortest_path_length ([ref])
- Fix issue 3431: Return error in case of bad input to make_small_graph ([ref])
- avoid duplicate tests due to imports ([ref])
- Fix typo: Laplacian -> Laplacian ([ref])
- Add tests
- Lukes algorithm implementation ([ref])
- Remove shim that worked around using starmap
- Add back to gallery
- Add colormap and color limits to LineCollection ([ref])
- Fix matplotlib deprecation ([ref])
- Adapt SciPy CoC
- Update docs to be more accurate about speed of G.neighbors ([ref])
- Use canonical url to help search engines
- Remove duplicate license parameter ([ref])
- Fix documentation issues for exceptions in a few places
- Fix more documentation issues with exceptions
- Remove old Python 2 code
- Remove boiler plate from top of modules
- Remove superfluous encoding information
- Update examples
- Simplify package docstring
- Remove shebang from non-executables
- Add contributors
- K-truss is defined for edges being in (k-2) triangles and not for k triangles ([ref])
- Enable optional tests on Python 3.8
- Fix test_numpy_type to pass under Python 3.8
- Add links to data files
- Deprecate Python 2/3 compatibility code
- Update style
- Update style
- Separate easy and hard to install optional requirements
- Install optional dependencies by default
- Refactor tests
- Sample code for subgraph copy: add parenthesis to is_multigraph ([ref])
- Fixed typo ([ref])
- fix citation links ([ref])
- remove f strings from setup.py for clear error message < py3.6 ([ref])
- 3511 gml list support ([ref])
- added linestyle as argument ([ref])
- Link to files needed for example ([ref])
- fixed a typo
- Merge pull request [ref] from yohm/patch-1
- remove unused variable so grid_graph supports dim=tuple ([ref])
- Sudoku generator issue 3756 ([ref])
- Fix scaling of single node shells in shall_layout ([ref])
- Adding triadic analysis functions ([ref])
- Improve test coverage
- Update contribs script
- Convert %-format to fstring
- Upgrade to Py36 syntax
- Upgrade to Py36 syntax
- Update string format
- Fix scipy deprecation warnings
- Update year
- Silence known warnings ([ref])
- Fix docstring for asyn_fluidc ([ref])
- Fix [ref] ([ref])
- fix initializer for kamada_kawai_layout (networkx [ref]) ([ref])
- Minor comments issue ([ref])
- Adding moral and threshold packages to main namespace ([ref])
- Add weight functions to bidirectional_dijkstra and astar ([ref])
- Shrink the source side of an arrow properly when drawing a directed edge. [ref] ([ref])
- option for partially-periodic lattices (networkx [ref]) ([ref])
- Prevent KeyError on subgraph_is_monomorphic ([ref])
- Trophic Levels [ref] ([ref])
- UnionFind's union doesn't accurately track set sizes ([ref])
- Remove whitespace ([ref])
- reconsider the lobster generator ([ref])
- Fix typo ([ref])
- fix typo slightly confusing the meaning ([ref])
- Added fix for issue [ref] ([ref])
- Remove unused variable has_numpy from create_py_random_state ([ref])
- Fix return values when drawing empty nodes and edges  [ref] ([ref])
- Make connected_components safe to component set mutation ([ref])
- Fix example in docstring ([ref])
- Update README.rst website link to https ([ref])
- typo ([ref])
- Made CONTRIBUTING.rst more clearer ([ref])
- Fixing docs for nx.info(), along with necessary tests ([ref])
- added default arg for json dumps for jit_data func ([ref])
- Fixed nx.Digraph to nx.DiGraph ([ref])
- Use Sphinx 3.0.1
- Fix Sphinx deprecation
- Add logo to docs
- allow set of edge nodes ([ref])
- Add extra information when casting 'id' to int() fails. (Resolves [ref]) ([ref])
- add paley graph ([ref])
- add paley graph to doc ([ref])
- Update astar.py ([ref])
- use keywords for positional arguments ([ref])
- fix documentation ([ref])
- Add option for named key ids to GraphML writing. ([ref])
- fix documentation ([ref])
- Correct handling of zero-weight edges in all_shortest_paths ([ref])
- Fix documentation typo ([ref])
- Fix: documentation of simrank_similarity_numpy ([ref])
- Fix for [ref] (source & target columns not overwritten when converting to pd.DataFrame) ([ref])
- Add weight function for shortest simple paths for [ref] ([ref])
- Fix definition of communicability ([ref])
- Fix simrank_similarity with directed graph input ([ref])
- Fixed weakening of voting ability ([ref])
- implemented faster sweep algorithm for kernighan_lin_bisection ([ref])
- Fix issue [ref] ([ref])
- Update CONTRIBUTORS.rst ([ref])
- Deprecate context_manager reversed in favor of reversed_view ([ref])
- Update CONTRIBUTORS.rst ([ref])
- Enhancement for voterank ([ref])
- add d-separation algorithm ([ref])
- DOC: added see also section to find_cycle ([ref])
- improve docs for subgraph_view filter_edge ([ref])
- Fix exception causes in dag.py ([ref])
- use raise from for exceptions in to_networkx_graph ([ref])
- Fix exception causes and messages in 12 modules ([ref])
- Fix typo: `np.int` -> `np.int_` ([ref])
- fix a typo ([ref])
- change documentation ([ref])
- algorithms for regular graphs ([ref])
- Typo Hand should be Hans ([ref])
- DOC: Add testing bullet to CONTRIBUTING. ([ref])
- Update Sphinx
- Update optional/test deps
- Add governance/values/nexp/roadmap
- Improve formatting of None in tutorial ([ref])
- Fixes DiGraph spelling in docstring ([ref])
- Update links to Py3 docs ([ref])
- Add method to clear edges only ([ref])
- Fix exception causes and messages all over the codebase ([ref])
- Handle kwds explicitly in draw_networkx ([ref])
- return empty generator instead of empty list ([ref])
- Correctly infer numpy float types ([ref])
- MAINT: Update from_graph6_bytes arg/docs. ([ref])
- Add URLs/banner/titlebar to documentation ([ref])
- Add negative cycle detection heuristic ([ref])
- Remove unused imports ([ref])
- Fixed Bug in generate_gml(G, stringizer=None) ([ref])
- Raise NetworkXError when k < 2 ([ref])
- MAINT: rm np.matrix from alg. conn. module
- MAINT: rm np.matrix from attribute_ac.
- MAINT,TST: Parametrize methods in TestAlgebraicConnectivity.
- MAINT,TST: parametrize buckminsterfullerene test.
- MAINT,TST: Remove unused _methods class attr
- MAINT,TST: Parametrize TestSpectralOrdering.
- excluded self/recursive edges  ([ref])
- WIP: Change EdgeDataView __contains__ feature (2nd attempt) ([ref])
- Index edges for multi graph simple paths ([ref])
- ENH: Add new graph_hashing feature
- Fix pandas deprecation
- Organize removal of deprecated code
- Update sphinx
- ENH: Add roots and timeout to GED ([ref])
- Make gallery more prominent
- Add an implementation for interval_graph and its unit tests ([ref])
- Fixed typo in kamada_kawai_layout docstring ([ref])
- Remove completeness condition from minimum weight full matching ([ref])
- Implemented multipartite_layout ([ref])
- added new Link Prediction algorithm (CCPA) ([ref])
- add the option of sorting node's neighbors during bfs traversal  ([ref])
- TST: remove int64 specification from test. ([ref])
- Ran pyupgrade --py36plus
- Remove trailing spaces
- Tell psf/black to ignore specific np.arrays
- Format w/ black
- Add pre-commit hook to for psf/black
- Merge pull request [ref] from jarrodmillman/black
- Fix a few typos in matching docstrings ([ref])
- fix bug for to_scipy_sparse_matrix function ([ref])
- Update documentation of minimum weight full matching ([ref])
- Add maximum weight clique algorithm ([ref])
- Clear pygraphviz object after creating networkx object ([ref])
- Use newer osx on travis ([ref])
- Install Python after updating brew ([ref])
- Add link to black ([ref])
- Improves docs regarding aliases of erdos-reyni graph generators ([ref])
- MAINT: Remove dependency version info from INSTALL ([ref])
- Simplify top-level directory ([ref])
- DOC: Fix return types in laplacianmatrix. ([ref])
- add modularity to the docs ([ref])
- Allow G.remove_edges_from(nx.selfloops_edges(G)) ([ref])
- MAINT: rm private fn in favor of numpy builtin. ([ref])
- Allow custom keys for multiedges in from_pandas_edgelist ([ref])
- Fix planar_layout docstring ([ref])
- DOC: Rewording re: numpy.matrix
- MAINT: rm to/from_numpy_matrix internally
- Merge pull request [ref] from rossbar/rm_npmatrix
- Remove copyright boilerplate ([ref])
- Update contributor guide ([ref])
- Add function to calculate path cost for a specified path ([ref])
- Update docstring for from_pandas_edgelist ([ref])
- Add max_weight_clique to doc ([ref])
- Update deprecation policy ([ref])
- Improve modularity calculation ([ref])
- Add team gallery ([ref])
- CI: Setup circle CI for documentation builds ([ref])
- Build pdf ([ref])
- DOC: Suggestions and improvements from tutorial readthrough ([ref])
- Enable 3.9-dev on travis ([ref])
- Fix parse_edgelist behavior with multiple attributes ([ref])
- CI: temporary fix for CI latex installation issues ([ref])
- Updated draw_networkx to accept numpy array for edgelist ([ref])
- Add tree isomorphism ([ref])
- MAINT: Switch to abc-based isinstance checks in to_networkx_graph ([ref])
- Use dict instead of OrderedDict since dict is ordered by default from Python 3.6. ([ref])
- MAINT: fixups to parse_edgelist. ([ref])
- Update apt-get on circleci image ([ref])
- add rescale_layout_dict to change scale of the layout_dicts ([ref])
- Update dependencies
- Remove gdal from requirements
- relabel_nodes now preserves edges in multigraphs ([ref])
- MAINT,TST: Improve coverage of nx_agraph module ([ref])
- Get steiner_tree to work with MultiGraphs by postprocessing ([ref])
- junction_tree for [ref] ([ref])
- API: Add `show` kwarg to view_pygraphviz. ([ref])
- Prepare for turning chordal_graph_cliques into a generator ([ref])
- Docs update ([ref])
- Remove unnecessary nx imports from doctests ([ref])
- MultiGraph from graphml with explicit edge ids [ref] ([ref])
- Update sphinx dep ([ref])
- Add edge label in GEXF writer as an optional attribute ([ref])
- First Draft of Release Notes for v2.5 ([ref])
- Designate 2.5rc1 release
- Bump release version
- Update deprecations in release notes ([ref])
- DOC: Update docstrings for public functions in threshold module ([ref])
- Format python in docstrings ([ref])
- DOC,BLD: Fix doc build warning from markup error. ([ref])

It contained the following 3 merges:

- fixed a typo ([ref])
- Use psf/black ([ref])
- MAINT: Replace internal usage of to_numpy_matrix and from_numpy_matrix ([ref])


Contributors
------------

- Adnan Abdulmuttaleb
- Abhi
- Antoine-H
- Salim BELHADDAD
- Ross Barnowski
- Lukas Bernwald
- Isaac Boates
- Kelly Boothby
- Matthias Bruhns
- Mahmut Bulut
- Rüdiger Busche
- Gaetano Carpinato
- Nikos Chan
- Harold Chan
- Camden Cheek
- Daniel
- Daniel-Davies
- Bastian David
- Christoph Deil
- Tanguy Fardet
- 赵丰 (Zhao Feng)
- Andy Garfield
- Oded Green
- Drew H
- Alex Henrie
- Kang Hong Jin
- Manas Joshi
- Søren Fuglede Jørgensen
- Aabir Abubaker Kar
- Folgert Karsdorp
- Suny Kim
- Don Kirkby
- Katherine Klise
- Steve Kowalik
- Ilia Kurenkov
- Whi Kwon
- Paolo Lammens
- Zachary Lawrence
- Sanghack Lee
- Anton Lodder
- Lukas Lösche
- Eric Ma
- Mackyboy12
- Christoph Martin
- Alex Marvin
- Mattwmaster58
- James McDermott
- Jarrod Millman
- Ibraheem Moosa
- Yohsuke Murase
- Neil
- Harri Nieminen
- Danny Niquette
- Carlos G. Oliver
- Juan Orduz
- Austin Orr
- Pedro Ortale
- Aditya Pal
- PalAditya
- Jose Pinilla
- PranayAnchuri
- Jorge Martín Pérez
- Pradeep Reddy Raamana
- Ram Rachum
- David Radcliffe
- Federico Rosato
- Tom Russell
- Craig Schmidt
- Jonathan Schneider
- Dan Schult
- Mridul Seth
- Karthikeyan Singaravelan
- Songyu-Wang
- Kanishk Tantia
- Jeremias Traub
- James Trimble
- Shashi Tripathi
- Stefan van der Walt
- Jonatan Westholm
- Kazimierz Wojciechowski
- Jangwon Yie
- adnanmuttaleb
- anentropic
- arunwise
- beckedorf
- ernstklrb
- farhanbhoraniya
- fj128
- gseva
- haochenucr
- johnthagen
- kiryph
- muratgu
- ryan-duve
- sauxpa
- tombeek111
- willpeppo
