networkx 3.5
============

We're happy to announce the release of networkx 3.5!

API Changes
-----------

- Save Layouts on Graphs (`[ref] <[ref]>`_).
- Expire d_separated and minimum_d_separator functions (`[ref] <[ref]>`_).
- Expire all_triplets deprecation (`[ref] <[ref]>`_).
- Expire random_triad deprecation (`[ref] <[ref]>`_).
- DEP: Raise an exception for k_core functions with multigraphs (`[ref] <[ref]>`_).
- Deprecate graph_could_be_isomorphic (`[ref] <[ref]>`_).
- Expire total_spanning_tree_weight deprecation (`[ref] <[ref]>`_).
- Expire deprecation of create kwarg in nonisomorphic_trees (`[ref] <[ref]>`_).
- New draw API (`[ref] <[ref]>`_).

Enhancements
------------

- perf: optimise ``random_k_out_graph`` (`[ref] <[ref]>`_).
- Clausets local community detection algorithm (`[ref] <[ref]>`_).
- ``find_asteroidal_triple`` improvement (`[ref] <[ref]>`_).
- Add ``weight`` to harmonic_diameter (`[ref] <[ref]>`_).
- Densest Subgraph Problem: Greedy Peeling and Greedy++ Implementations (`[ref] <[ref]>`_).
- single_source_all_shortest_paths: don't loop over all nodes (`[ref] <[ref]>`_).
- Error message improvement for nbunch_iter ( NetworkXError raised with specific message on TypeError with "iter" in msg ) (`[ref] <[ref]>`_).
- Faster computation of energy in Laplacian centrality (`[ref] <[ref]>`_).
- Make ``forceatlas2_layout`` dispatchable (`[ref] <[ref]>`_).
- Update dispatchable for ``forceatlas2_layout`` (`[ref] <[ref]>`_).
- Enable backend-only functions where NetworkX is just an API (`[ref] <[ref]>`_).
- Steinertree kou enhancement in response to issue 5889 type:Enhancements (`[ref] <[ref]>`_).
- Add Leiden as a backend-only algorithm (`[ref] <[ref]>`_).
- Bipartite layout nodes optional (`[ref] <[ref]>`_).
- Densest Subgraph Problem: FISTA based algorithm + Large scale tests (`[ref] <[ref]>`_).
- Dispatch ``get_node_attributes`` and a few more from ``nx.classes.function`` (`[ref] <[ref]>`_).
- Faster ``could_be_isomorphic`` and ``number_of_cliques`` (`[ref] <[ref]>`_).
- Add square_clustering to algorithm benchmarks (`[ref] <[ref]>`_).
- Faster Implementation of Structural Holes (`[ref] <[ref]>`_).
- Improve runtime of number_of_nonisomorphic_trees() (`[ref] <[ref]>`_).
- Fix write_gexf timeformat for dynamic Graphs (`[ref] <[ref]>`_).
- Consolidate could_be_isomorphic (`[ref] <[ref]>`_).
- Improving rooted_tree_isomorphism for deep trees (`[ref] <[ref]>`_).
- Fixing nx.diameter inconsistent results with usebounds=True (`[ref] <[ref]>`_).
- Faster ``square_clustering`` (`[ref] <[ref]>`_).
- Avoid repeated cache conversion failures for backends (`[ref] <[ref]>`_).
- Improve _sparse_fruchterman_reingold with L-BFGS (`[ref] <[ref]>`_).
- Improve Performance of Tree Isomorphism and Center Calculation (`[ref] <[ref]>`_).
- Add option for ``biadjacency_matrix`` to be returned as a dense NumPy array (`[ref] <[ref]>`_).
- Add Functions for Finding Connected Dominating Sets (`[ref] <[ref]>`_).
- Add feature to make storing node contraction data optional (`[ref] <[ref]>`_).
- Added "initial_node" param to generate_random_paths() to allow a starting node to be specified for generated walks (`[ref] <[ref]>`_).
- Fix behavior for iterable ``sources`` argument in ``bfs_layers`` (`[ref] <[ref]>`_).
- Speed up ``connected_components`` and ``weakly_connected_components`` (`[ref] <[ref]>`_).
- BiRank Algorithm Implementation (`[ref] <[ref]>`_).
- Enforce correct graph types for graph matchers (`[ref] <[ref]>`_).

Bug Fixes
---------

- Update ``_raise_on_directed`` to work with ``create_using`` pos arg (`[ref] <[ref]>`_).
- trophic_levels now checks for paths from each node to a basal node (`[ref] <[ref]>`_).
- Fix TSP weight parameter issues (`[ref] <[ref]>`_).
- Fix for filtered MultiGraph views from ``edge_subgraph`` ([ref]) (`[ref] <[ref]>`_).
- BUG: fixed the ``if`` condition in ``asadpour_atsp`` (`[ref] <[ref]>`_).
- Implement Bar ConnectionStyle for labels (`[ref] <[ref]>`_).
- Fixed a divide by zero error in forceatlas2 (`[ref] <[ref]>`_).
- Fix for issue [ref]: Do not preserve 'cw' and 'ccw' attributes in PlanarEmbedding.to_undirected() (`[ref] <[ref]>`_).
- fix typo in ramanujan branch (`[ref] <[ref]>`_).
- Fix ``with nx.config(backend_priority=backends):`` (`[ref] <[ref]>`_).
- Fix handling of faux_infinite values in network_simplex (`[ref] <[ref]>`_).
- Fixed the return type from an empty dict to an empty set (`[ref] <[ref]>`_).
- Add ``edge_attrs="weight"`` to ``forceatlas2_layout`` dispatch decorator (`[ref] <[ref]>`_).
- Fix graph_hash iteration counts and DiGraph handling (`[ref] <[ref]>`_).
- Refactored the working of chordless_cycles to handle self loops (`[ref] <[ref]>`_).
- Fix bc scale with k endpoints (`[ref] <[ref]>`_).
- Fix BC scaling for source nodes with k and endpoints=False (`[ref] <[ref]>`_).
- BUG: graph6 format invariant to trailing newline (`[ref] <[ref]>`_).
- Fix ``random_degree_sequence_graph`` when input is an iterator (`[ref] <[ref]>`_).
- Improve special cases in dispatch testing (paying off tech debt) (`[ref] <[ref]>`_).
- Fix bug when assigning list to ``nx.config.backend_priority`` (`[ref] <[ref]>`_).
- A minimal fix for ``is_aperiodic`` (`[ref] <[ref]>`_).
- fix bug of _sparse_fruchterman_reingold and remove try/except idiom (`[ref] <[ref]>`_).
- Fix edge case in ISMAGS symmetry detection (`[ref] <[ref]>`_).

Documentation
-------------

- set nx-arangodb link to github (`[ref] <[ref]>`_).
- Re-submission of gh-7087 with better file provenance (`[ref] <[ref]>`_).
- Fix code formatting of some examples (`[ref] <[ref]>`_).
- Add examples for custom graph in the doc of ``soft_random_geometric_graph`` and ``thresholded_random_geometric_graph`` (`[ref] <[ref]>`_).
- Gallery example: bipartite a/b-core motif (`[ref] <[ref]>`_).
- Add blurb about pytest-mpl dependency to contributing guide (`[ref] <[ref]>`_).
- Minor updates to ``single_source_shortest_path_length`` docstring (`[ref] <[ref]>`_).
- Added a note to the contributor guideline to avoid numpy scalars as a… (`[ref] <[ref]>`_).
- Correcting the example given under subgraph_is_monomorphic.py (`[ref] <[ref]>`_).
- [easy] Add to Contributor List (`[ref] <[ref]>`_).
- doc: mention the second major update (`[ref] <[ref]>`_).
- DOC: Add details about more grants (`[ref] <[ref]>`_).
- Refactor: Moving backend docs from ``backends.py`` to ``backends.rst`` (`[ref] <[ref]>`_).
- Update readwrite docstrings for the ``path`` parameter (`[ref] <[ref]>`_).
- Fix docstring example of ``nx.generate_random_paths(index_map=...)`` (`[ref] <[ref]>`_).
- Adds NVIDIA Corporation to list of supporters (`[ref] <[ref]>`_).
- Fix use of triple backticks in docstrings (`[ref] <[ref]>`_).
- Add paragraph about university classes to mentored projects (`[ref] <[ref]>`_).
- Fix pygraphviz_layout example (`[ref] <[ref]>`_).
- Add test-extras to optional dependencies (`[ref] <[ref]>`_).
- doc: hash size are in bytes (`[ref] <[ref]>`_).
- DOC: Clean up mentored projects page: move visualization project to completed section (`[ref] <[ref]>`_).
- added 2 projects for GSoC 2025 (`[ref] <[ref]>`_).
- Add missing usebounds param descr to distance docstrings (`[ref] <[ref]>`_).
- Add examples to graph_atlas_g docstring (`[ref] <[ref]>`_).
- Add missing ``weight`` and ``gravity`` attribute to ``forceatlas2_layout`` docstring (`[ref] <[ref]>`_).
- DOC: Update first docstring example and add a serialization example (`[ref] <[ref]>`_).
- DOC: Remove myself from the mentor list for projects (`[ref] <[ref]>`_).
- Fix typo in forceatlas2_layout (`[ref] <[ref]>`_).
- Add ``tournament_matrix`` to docs (`[ref] <[ref]>`_).
- Add function descriptions in the threshold.py file (`[ref] <[ref]>`_).
- bugfix: use supergraph to compute superpos in plot_clusters example (`[ref] <[ref]>`_).
- More ``random_paths`` docstring improvements (`[ref] <[ref]>`_).
- Add nx-guides link to navbar without dropdown (`[ref] <[ref]>`_).
- Clarifying backend graph class interface is_directed+is_multigraph (`[ref] <[ref]>`_).
- Fix all sphinx build warnings (`[ref] <[ref]>`_).
- Add a new gallery spring layout (`[ref] <[ref]>`_).
- Add note about cycles in ``maximum_flow()`` (`[ref] <[ref]>`_).
- Clarify subgraph node/edge order is not preserved (`[ref] <[ref]>`_).
- Fix typo in ``min_edge_cover`` docstring (`[ref] <[ref]>`_).

Maintenance
-----------

- MAINT: wrapping ``partial`` with ``staticmethod()`` in ``test_link_prediction.py`` (`[ref] <[ref]>`_).
- Updating ``pip install``s in benchmarking workflow (`[ref] <[ref]>`_).
- Mv changelist to release deps (`[ref] <[ref]>`_).
- Drop support for Python 3.10 (`[ref] <[ref]>`_).
- Update minimum dependencies (SPEC 0) (`[ref] <[ref]>`_).
- Remove print statements and comments from test suite (`[ref] <[ref]>`_).
- Refactor closeness centrality tests (`[ref] <[ref]>`_).
- Add Python fallback to random_k_out_graph + document dependencies (`[ref] <[ref]>`_).
- Fix sphinx warnings from numpydoc parsing (`[ref] <[ref]>`_).
- MAINT: Updating geospatial example to be compatible with ``osmnx=2.0.0`` (`[ref] <[ref]>`_).
- Add more tests for ``nx.lowest_common_ancestor`` (`[ref] <[ref]>`_).
- Update ``shortest_path`` and ``single_target_shortest_path_length`` for 3.5 (`[ref] <[ref]>`_).
- Parametrize edge_subgraph multigraph test (`[ref] <[ref]>`_).
- Add filters for LOBPCG convergence warnings (`[ref] <[ref]>`_).
- MAINT: Close mpl figures in tests to clear up test env (`[ref] <[ref]>`_).
- Update pre-commit linting (`[ref] <[ref]>`_).
- Small dispatching refactor: simple ``__call__`` when no backends (`[ref] <[ref]>`_).
- Benchmarking: graph atlas (`[ref] <[ref]>`_).
- Improve square clustering test derived from Zhang paper (reference 2) (`[ref] <[ref]>`_).
- Fix exception for backend-only functions (`[ref] <[ref]>`_).
- Add a subplot fixture to automate test cleanup (`[ref] <[ref]>`_).
- MAINT: use nx.layout instead of importing layouts (`[ref] <[ref]>`_).
- MAINT: Move stub func in the correct scope for pickle test (`[ref] <[ref]>`_).
- Ensure standard import conventions are used (`[ref] <[ref]>`_).
- Clean up pygrep pre-commit for import convention checks (`[ref] <[ref]>`_).
- Add a few more square clustering test cases (`[ref] <[ref]>`_).
- Don't use ``assert`` when using ``pytest.raises`` (`[ref] <[ref]>`_).
- Update doc requirements (`[ref] <[ref]>`_).
- Update developer requirements (`[ref] <[ref]>`_).
- MAINT: Minus not underscore in the dep package name (`[ref] <[ref]>`_).
- Update readwrite docstrings for the ``path`` parameter (`[ref] <[ref]>`_).
- Fix docstring example of ``nx.generate_random_paths(index_map=...)`` (`[ref] <[ref]>`_).
- Fix use of triple backticks in docstrings (`[ref] <[ref]>`_).
- Add .mailmap file to consilidate contributors (`[ref] <[ref]>`_).
- TST: Refactor example test case generation functions (`[ref] <[ref]>`_).
- Refactor network_simplex test of faux_infinity (`[ref] <[ref]>`_).
- Change CRLF format of two files (`[ref] <[ref]>`_).
- Fix some typos (`[ref] <[ref]>`_).
- Pre commit hooks to check line endings and trailing whitespace (`[ref] <[ref]>`_).
- MAINT: replace the SHAs for blame and move the changes within pre-commit (`[ref] <[ref]>`_).
- Rm stray instances of sparse matrices from test suite (`[ref] <[ref]>`_).
- Remove unused imports (`[ref] <[ref]>`_).
- Remove unnecessary ``dict(...)`` for SSSP algos that return dicts (`[ref] <[ref]>`_).
- Change function calls to address pandas linting (`[ref] <[ref]>`_).
- Activate pycodestyle in linting pre-commit (`[ref] <[ref]>`_).
- Correct sphinx warnings from doc build (`[ref] <[ref]>`_).
- ``effective_size`` of nodes with only self-loop edges is undefined (`[ref] <[ref]>`_).
- DOC: docstring changes to ``to_dict_of_dicts`` and ``attr_matrix`` and input name change in ``min_fill_in_heuristic`` (`[ref] <[ref]>`_).
- Update layout.py (`[ref] <[ref]>`_).
- Tree isomorphism input validation (`[ref] <[ref]>`_).
- Tweaks and notes from a dive into backends.py (`[ref] <[ref]>`_).
- MAINT: Follow-up to 7945 - rm helper function (`[ref] <[ref]>`_).
- Some light refactoring to make the tree isomorphism tests more readable (`[ref] <[ref]>`_).
- new try at will_call_mutate_inputs (`[ref] <[ref]>`_).
- MAINT: rm debug print from similarity module (`[ref] <[ref]>`_).
- Improve special cases in dispatch testing (paying off tech debt) (`[ref] <[ref]>`_).
- Remove unused import in convert_matrix.py (networkx.utils.not_implemented_for) (`[ref] <[ref]>`_).
- Use ``-n auto`` from pytest-xdist for dispatch and coverage CI jobs (`[ref] <[ref]>`_).
- Make test file names unique to be threadsafe (`[ref] <[ref]>`_).
- Update pre-commit repos (`[ref] <[ref]>`_).
- Minor follow-up to gh-8002 tests (`[ref] <[ref]>`_).
- Add linting for line length in docstrings and comments (`[ref] <[ref]>`_).
- Add sg_execution_times.rst to gitignore (`[ref] <[ref]>`_).
- Support both pydot v3 and pydot v4 (`[ref] <[ref]>`_).
- Update copyright license years (`[ref] <[ref]>`_).
- Fix all sphinx build warnings (`[ref] <[ref]>`_).
- Fix intermittent test failures in expander graph generator tests (`[ref] <[ref]>`_).
- Refactor tree_isomorphism to improve code reuse and readability (`[ref] <[ref]>`_).
- STY: Rm local variable remapping of heappush and heappop (`[ref] <[ref]>`_).
- TST: Minor improvements to layout test suite (`[ref] <[ref]>`_).
- Minor refactor to cleanup/improve matching test suite (`[ref] <[ref]>`_).

Contributors
------------

56 authors added to this release (alphabetically):

- a contributor
- a contributor
- a contributor
- a contributor
- a contributor
- a contributor
- a contributor
- a contributor
- a contributor
- Aditi Juneja (a contributor)
- akshita  (a contributor)
- Alejandro Candioti (a contributor)
- Andrew Knyazev, Professor Emeritus (a contributor)
- Anthony Labarre (a contributor)
- Anthony Mahanna (a contributor)
- Christian Clauss (a contributor)
- Colman Bouton (a contributor)
- Dan Schult (a contributor)
- dgpb (a contributor)
- Elfarouk Harb (a contributor)
- Erik Welch (a contributor)
- Fei Pan (a contributor)
- Fernando Pérez (a contributor)
- Gilles Peiffer (a contributor)
- gmichaeli (a contributor)
- Hesam Sheikh (a contributor)
- Hiroki Hamaguchi (a contributor)
- Jarrod Millman (a contributor)
- Jason Mitchell (a contributor)
- Juanita Gomez (a contributor)
- Keith Hughitt (a contributor)
- Matt Schwennesen (a contributor)
- Matt Thorne (a contributor)
- Maverick18 (a contributor)
- Michael Weinold (a contributor)
- Morteza24 (a contributor)
- Mridul Seth (a contributor)
- Nikolaos Chatzikonstantinou (a contributor)
- Peter C Kroon (a contributor)
- Po-Lin Cho (a contributor)
- Qian Zhang (a contributor)
- Raj Pawar (a contributor)
- Ralph Liu (a contributor)
- Ratan Kulshreshtha (a contributor)
- Ricardo Bittencourt (a contributor)
- Rick Ratzel (a contributor)
- Ross Barnowski (a contributor)
- Shiyun(Arthur) Hu (a contributor)
- Shunyang Li (a contributor)
- Thomas Louf (a contributor)
- Théo Cavignac (a contributor)
- TL Vromen (a contributor)
- Woojin Jung (a contributor)
- Xiao Yuan (a contributor)
- Zhige Xin (a contributor)
- 大王白小甫 (a contributor)

32 reviewers added to this release (alphabetically):

- a contributor
- a contributor
- a contributor
- Aditi Juneja (a contributor)
- Alejandro Candioti (a contributor)
- Anthony Mahanna (a contributor)
- Chuck Hastings (a contributor)
- Colman Bouton (a contributor)
- Dan Schult (a contributor)
- Elfarouk Harb (a contributor)
- Erik Welch (a contributor)
- Fei Pan (a contributor)
- Gilles Peiffer (a contributor)
- gmichaeli (a contributor)
- Hiroki Hamaguchi (a contributor)
- Jarrod Millman (a contributor)
- Keith Hughitt (a contributor)
- Matt Schwennesen (a contributor)
- Matt Thorne (a contributor)
- Michael Martini (a contributor)
- Mridul Seth (a contributor)
- Qian Zhang (a contributor)
- Raj Pawar (a contributor)
- Ricardo Bittencourt (a contributor)
- Rick Ratzel (a contributor)
- Ross Barnowski (a contributor)
- Ruida Zeng (a contributor)
- Shiyun(Arthur) Hu (a contributor)
- Thomas Louf (a contributor)
- TL Vromen (a contributor)
- Woojin Jung (a contributor)
- Xiao Yuan (a contributor)

_These lists are automatically generated, and may not be complete or may contain
duplicates._

