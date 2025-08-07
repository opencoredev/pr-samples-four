NetworkX 3.2
============

Release date: 18 October 2023

Supports Python 3.9, 3.10, 3.11, and 3.12.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our :ref:`gallery of examples <examples_gallery>`.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

- Add ``@nx._dispatch`` decorator to most algorithms (`[ref] <[ref]>`_).

API Changes
-----------

- Remove ``topo_order`` kwarg from ``is_semiconnected`` without deprecation (`[ref] <[ref]>`_).
- deprecate Edmonds class (`[ref] <[ref]>`_).
- Make weight part of the API for functions which had default assumptions (`[ref] <[ref]>`_).
- ENH: let users set a default value in get_attr methods (`[ref] <[ref]>`_).
- Rename function ``join`` as ``join_trees`` (`[ref] <[ref]>`_).
- API: Add a decorator to deprecate positional args (`[ref] <[ref]>`_).
- Expire deprecation for ``attrs`` kwarg in node_link module (`[ref] <[ref]>`_).
- Minor touchup to the sort_neighbors deprecation (`[ref] <[ref]>`_).
- Rm deprecated ``create_using`` kwarg from scale_free_graph (`[ref] <[ref]>`_).
- Make position part of the API for geometric_edges (`[ref] <[ref]>`_).
- Undeprecate literal_(de)stringizer (`[ref] <[ref]>`_).
- Make new dtype param for incidence_matrix kwarg-only (`[ref] <[ref]>`_).
- Make weight and seed for ``fast_label_propagation_communities`` kwarg only (`[ref] <[ref]>`_).
- API: Rm default value from time_delta for cd_index (`[ref] <[ref]>`_).
- Deprecate strongly_connected_components_recursive (`[ref] <[ref]>`_).
- Rm deprecated clique helper functions (`[ref] <[ref]>`_).

Enhancements
------------

- Update calculation of triangles (`[ref] <[ref]>`_).
- Add single_source_all_shortest_paths and all_pairs_all_shortest_paths (`[ref] <[ref]>`_).
- Add ``@nx._dispatch`` decorator to most algorithms (`[ref] <[ref]>`_).
- Move benchmarks inside main repo (`[ref] <[ref]>`_).
- ENH -- Replaced for-loops in :function:``rescale_layout`` with numpy vectorized methods (`[ref] <[ref]>`_).
- Fast label propagation algorithm for community detection (`[ref] <[ref]>`_).
- Add time series Visibility Graph generator (`[ref] <[ref]>`_).
- Random trees & forests (`[ref] <[ref]>`_).
- Add support for tuple-nodes to default gml parser (`[ref] <[ref]>`_).
- Add Kemeny's constant (`[ref] <[ref]>`_).
- Speedup resistance_distance (`[ref] <[ref]>`_).
- Allow graph generators and conversion functions to be dispatched (`[ref] <[ref]>`_).
- adding extendability problem (2nd try) (`[ref] <[ref]>`_).

Bug Fixes
---------

- Fixing DOT format for to_agraph() (`[ref] <[ref]>`_).
- Remove ``topo_order`` kwarg from ``is_semiconnected`` without deprecation (`[ref] <[ref]>`_).
- Stabilize test of approximation.connected_components (`[ref] <[ref]>`_).
- Fix minimum_cycle_basis and change to return cycle instead of set (`[ref] <[ref]>`_).
- Refix minimum_cycle_basis and scipy.sparse conversions and add tests (`[ref] <[ref]>`_).
- number_of_walks might use a weighted edge attribute (`[ref] <[ref]>`_).
- GML: added support for reading multi-line values (`[ref] <[ref]>`_).
- Avoid directed_laplacian_matrix causing nans in some cases (`[ref] <[ref]>`_).
- Add test about zero weight cycles and fix goldberg-radzik (`[ref] <[ref]>`_).
- Modify ``s_metric`` ``normalized`` default so function doesn't raise (`[ref] <[ref]>`_).
- Error handling for invalid prufer sequence ``from_prufer_sequence``: issue [ref] (`[ref] <[ref]>`_).
- FIX: Better default behaviour for percolation centrality with no node attrs (`[ref] <[ref]>`_).
- FIX: MultiDiGraphs keys got lost in weighted shortest paths (`[ref] <[ref]>`_).
- Handle edge cases in Laplacian centrality (`[ref] <[ref]>`_).
- adding a formula that ignores self-loops at the each level of directed louvain algorithm (`[ref] <[ref]>`_).
- Fix ``````is_k_edge_connected`````` for case of k=2 (`[ref] <[ref]>`_).

Documentation
-------------

- Fix links in laplacian_centrality and laplacian_matrix (`[ref] <[ref]>`_).
- Add Greedy Coloring Example to Gallery (`[ref] <[ref]>`_).
- Add linting to contributor guide (`[ref] <[ref]>`_).
- Minor fixups to equitable_coloring docstring (`[ref] <[ref]>`_).
- Remove survey banner (`[ref] <[ref]>`_).
- fix: make messages readable (`[ref] <[ref]>`_).
- add docs for source input of dfs_predecessor and dfs_successor (`[ref] <[ref]>`_).
- Clarify that basis generates simple cycles only (`[ref] <[ref]>`_).
- Revert "Clarify that basis generates simple cycles only" (`[ref] <[ref]>`_).
- updating TSP example docs (`[ref] <[ref]>`_).
- MAINT: Point the PR template to pre-commit (`[ref] <[ref]>`_).
- fix doc build errors/warnings (`[ref] <[ref]>`_).
- DOC: stray backtick and double instead of simple backtick (`[ref] <[ref]>`_).
- DOC: Add example for self loop multidigraph in contraction (`[ref] <[ref]>`_).
- Fix sphinx docs rendering of dispatched functions (`[ref] <[ref]>`_).
- added more examples on graphical degree sequence (`[ref] <[ref]>`_).
- Minor touchup to the sort_neighbors deprecation (`[ref] <[ref]>`_).
- Warning comment for float weights in betweenness.py (`[ref] <[ref]>`_).
- DOC: Misc typos (`[ref] <[ref]>`_).
- Fixing typo in effective_size documentation (`[ref] <[ref]>`_).
- fix examples in tournament.py (`[ref] <[ref]>`_).
- Fix a reference (`[ref] <[ref]>`_).
- Add missing parameter to snap_aggregation docstring (`[ref] <[ref]>`_).
- Update developer deprecation todo list (`[ref] <[ref]>`_).
- Add "networkx.plugin_info" entry point and update docstring (`[ref] <[ref]>`_).
- document graph type; add links; rm unused import (`[ref] <[ref]>`_).
- Add GraphBLAS backend to online docs (`[ref] <[ref]>`_).
- Add 3.2rc0 release notes (`[ref] <[ref]>`_).
- Update release process for changelist (`[ref] <[ref]>`_).
- Update contributing guide for changelist workflow (`[ref] <[ref]>`_).
- Fix definition of $m$ parameter in docstring of ``modularity`` function (`[ref] <[ref]>`_).
- updated docs of SA_tsp and TA_tsp (`[ref] <[ref]>`_).
- Update katz_centrality missing default alpha value (`[ref] <[ref]>`_).

Maintenance
-----------

- Replacing codecov Python CLI with gh action (`[ref] <[ref]>`_).
- Bump pyupgrade minimum Python version to 3.9 (`[ref] <[ref]>`_).
- MAINT: minor coverage cleanup (`[ref] <[ref]>`_).
- Rm unreachable code for validating input (`[ref] <[ref]>`_).
- Pin sphinx<7 as temporary fix for doc CI failures (`[ref] <[ref]>`_).
- Example of improving test granularity related to [ref] (`[ref] <[ref]>`_).
- MAINT: Bump scipy version and take advantage of lazy loading (`[ref] <[ref]>`_).
- Drop support for Python 3.8 per SPEC0 (`[ref] <[ref]>`_).
- Update pygraphviz (`[ref] <[ref]>`_).
- Update core dependencies per SPEC0 (`[ref] <[ref]>`_).
- Test on Python 3.12-beta2 (`[ref] <[ref]>`_).
- update the OSMnx example (`[ref] <[ref]>`_).
- Minor fixups to clear up numpy deprecation warnings (`[ref] <[ref]>`_).
- Add label-check workflow (`[ref] <[ref]>`_).
- Use dependabot (`[ref] <[ref]>`_).
- Bump webfactory/ssh-agent from 0.7.0 to 0.8.0 (`[ref] <[ref]>`_).
- Attach milestone to merged PRs (`[ref] <[ref]>`_).
- Add preserve_all_attrs to convert_from_nx to make it concise (`[ref] <[ref]>`_).
- Bump scientific-python/attach-next-milestone-action from f94a5235518d4d34911c41e19d780b8e79d42238 to bc07be829f693829263e57d5e8489f4e57d3d420 (`[ref] <[ref]>`_).
- Relax threshold in test of ``betweenness_centrality`` (`[ref] <[ref]>`_).
- Add @nx._dispatch to {single_source,all_pairs}_all_shortest_paths, cd_index (`[ref] <[ref]>`_).
- ci: Add distribution verification checks to nightly wheel upload (`[ref] <[ref]>`_).
- MAINT: fix link to nightly releases wheels (`[ref] <[ref]>`_).
- Don't test numpy2 nightlies (`[ref] <[ref]>`_).
- MAINT: replace numpy aliases in scipy namespace (`[ref] <[ref]>`_).
- Unpin scipy upperbound for tests (`[ref] <[ref]>`_).
- Temporary work-around for NEP 51 numpy scalar reprs + NX doctests (`[ref] <[ref]>`_).
- Unpin numpy nightly wheels (`[ref] <[ref]>`_).
- fix: make messages readable (`[ref] <[ref]>`_).
- Revert "Pin sphinx<7 as temporary fix for doc CI failures ([ref])" (`[ref] <[ref]>`_).
- Change ``_dispatch`` to a class instead of a closure (`[ref] <[ref]>`_).
- Move random_state decorators before ``@nx._dispatch`` (`[ref] <[ref]>`_).
- MAINT: Make GEXF and graphml writer work with numpy 2.0 (`[ref] <[ref]>`_).
- Rename function ``join`` as ``join_trees`` (`[ref] <[ref]>`_).
- add missing ``join`` deprecation stuff to release_dev and conftest (`[ref] <[ref]>`_).
- MAINT: move dispatch test workflow as an independent CI job (`[ref] <[ref]>`_).
- MAINT: Use importlib.resources instead of file dunder to access files (`[ref] <[ref]>`_).
- DOC, MAINT: Deduplicate docs instructions (`[ref] <[ref]>`_).
- MAINT: Raise clean error with random_triad for graph with <3 nodes (`[ref] <[ref]>`_).
- Update numpydoc (`[ref] <[ref]>`_).
- MAINT: update pre-commit tools deps (`[ref] <[ref]>`_).
- MAINT: Clean up commented out code in triads (`[ref] <[ref]>`_).
- MAINT: Scipy nightly failing with np alias (`[ref] <[ref]>`_).
- Bump actions/checkout from 3 to 4 (`[ref] <[ref]>`_).
- Add for testing new pydata-sphinx-theme PR (`[ref] <[ref]>`_).
- MAINT: Disable building delaunay geospatial example temporarily (`[ref] <[ref]>`_).
- Revert "MAINT: Disable building delaunay geospatial example temporarily" (`[ref] <[ref]>`_).
- Enhancements change default join trees 6947 (`[ref] <[ref]>`_).
- Update sphinx theme (`[ref] <[ref]>`_).
- Generate requirements files from pyproject.toml (`[ref] <[ref]>`_).
- Use trusted publisher (`[ref] <[ref]>`_).
- Prefer "backend" instead of "plugin" (`[ref] <[ref]>`_).
- CI: Pin scientific-python/upload-nightly-action to 0.2.0 (`[ref] <[ref]>`_).
- Support Python 3.12 (`[ref] <[ref]>`_).
- pip install nx-cugraph from git, not nightly wheels, for docs (`[ref] <[ref]>`_).
- Fix typos (`[ref] <[ref]>`_).

Other
-----

- Update release process (`[ref] <[ref]>`_).
- Add Lowest Common Ancestor example to Gallery (`[ref] <[ref]>`_).
- Add examples to bipartite centrality.py (`[ref] <[ref]>`_).
- Remove Python 3.8 from CI (`[ref] <[ref]>`_).
- Fix links in eigenvector.py and katz_centrality.py (`[ref] <[ref]>`_).
- Use the correct namespace for girvan_newman examples (`[ref] <[ref]>`_).
- Preserve node order in bipartite_layout (`[ref] <[ref]>`_).
- Make cycle_basis() deterministic (`[ref] <[ref]>`_).
- Added docstrings examples for clique.py (`[ref] <[ref]>`_).
- Fix output of is_chordal for empty graphs (`[ref] <[ref]>`_).
- Allow multiple graphs for ``@nx._dispatch`` (`[ref] <[ref]>`_).
- Adding GitHub Links next to Dheeraj's name in the contributors list (`[ref] <[ref]>`_).
- Adding is_tounament to main namespace (`[ref] <[ref]>`_).
- Use unpacking operator on dicts to prevent constructing intermediate objects (`[ref] <[ref]>`_).
- Added tests to test_correlation.py (`[ref] <[ref]>`_).
- Improve test coverage for neighbor_degree.py (`[ref] <[ref]>`_).
- Added docstring examples for nx_pylab.py (`[ref] <[ref]>`_).
- Improve Test Coverage for current_flow_closeness.py (`[ref] <[ref]>`_).
- try adding circleci artifact secret (`[ref] <[ref]>`_).
- Improve test coverage for reaching.py (`[ref] <[ref]>`_).
- added tests to euler.py (`[ref] <[ref]>`_).
- codespell: pre-commit, config, typos fixed (`[ref] <[ref]>`_).
- Improve test coverage for mst.py (`[ref] <[ref]>`_).
- Handle weights as ``distance=`` in testing dispatch (`[ref] <[ref]>`_).
- remove survey banner (`[ref] <[ref]>`_).
- CircleCI: add token for image redirector (`[ref] <[ref]>`_).
- MAINT: Add subgraph_view and reverse_view to nx namespace directly through graphviews (`[ref] <[ref]>`_).
- Added docstring example for dense.py (`[ref] <[ref]>`_).
- MAINT: Add a github action cron job to upload nightly wheels (`[ref] <[ref]>`_).
- MAINT: fix file path in nightly build workflow (`[ref] <[ref]>`_).
- Add example script for shortest path (`[ref] <[ref]>`_).
- Added doctrings for generic_graph_view (`[ref] <[ref]>`_).
- Doc: wrong underline length (`[ref] <[ref]>`_).
- MAINT: cron job to test against nightly deps every week (`[ref] <[ref]>`_).
- simplify stack in dfs (`[ref] <[ref]>`_).
- optimize generic_bfs_edges function (`[ref] <[ref]>`_).
- Optimize _plain_bfs functions (`[ref] <[ref]>`_).
- Added girth computation function (`[ref] <[ref]>`_).
- MAINT: Stop CI from uploading nightly on forks (`[ref] <[ref]>`_).
- Performance improvement for astar_path (`[ref] <[ref]>`_).
- Skip scipy-1.11.0rc1 due to known issue (`[ref] <[ref]>`_).
- Add an optional argument to the incidence_matrix function to provide … (`[ref] <[ref]>`_).
- Graph walks implementation by jfinkels & dtekinoglu (`[ref] <[ref]>`_).
- DOCS: Add walks to algorithms.index (`[ref] <[ref]>`_).
- Add note about using latex formatting in docstring in the contributor guide (`[ref] <[ref]>`_).
- Fix intersection_all method (`[ref] <[ref]>`_).
- Fix Johnson method for unweighted graphs (`[ref] <[ref]>`_).
- MAINT: Ignore SciPy v1.11 in requirements (`[ref] <[ref]>`_).
- Replace deprecated numpy.alltrue method (`[ref] <[ref]>`_).
- keep out scipy 1.11.1 (`[ref] <[ref]>`_).
- Document additional imports required for building the documentation (`[ref] <[ref]>`_).
- modified max_weight_matching to be non-recursive (`[ref] <[ref]>`_).
- Rewrite NXEP 3 (`[ref] <[ref]>`_).
- Refactor edmonds algorithm (`[ref] <[ref]>`_).
- Docstring improvement for nx_pylab.py (`[ref] <[ref]>`_).
- Use pyproject.toml (`[ref] <[ref]>`_).
- Include missing package_data (`[ref] <[ref]>`_).
- [BUG] Patch doc and functionality for ``is_minimal_d_separator`` (`[ref] <[ref]>`_).
- Update to the documentation of eigenvector centrality (`[ref] <[ref]>`_).
- Fix typo in contributing page (`[ref] <[ref]>`_).
- Fix empty graph zero division error  for louvain (`[ref] <[ref]>`_).
- Vertical chains for network text (`[ref] <[ref]>`_).
- Time dependent module (`[ref] <[ref]>`_).
- Allow user to opt out of edge attributes in from_numpy_array (`[ref] <[ref]>`_).
- modifies ``````bfs_edges`````` and adds warning to ``````generic_bfs_edges`````` (`[ref] <[ref]>`_).
- Spelling (`[ref] <[ref]>`_).
- Added test cases for join operation and fixed join operation to handle label_attributes (`[ref] <[ref]>`_).
- Remove serialisation artifacts on adjacency_graph (`[ref] <[ref]>`_).
- Patch view signature (`[ref] <[ref]>`_).
- Doc add nongraphical examples 6944 (`[ref] <[ref]>`_).
- feat: docstring examples for algorithms/operators/all.py (`[ref] <[ref]>`_).

Contributors
------------

70 authors added to this release (alphabetically):

- =510 (a contributor)
- a contributor
- a contributor
- a contributor
- a contributor
- `@dependabot[bot] <https://github.com/apps/dependabot>`_
- a contributor
- a contributor
- a contributor
- a contributor
- a contributor
- Adam Li (a contributor)
- Adam Richardson (a contributor)
- Aditi Juneja (a contributor)
- AKSHAYA MADHURI (a contributor)
- Alex Markham (a contributor)
- Alimi Qudirah (a contributor)
- Andreas Wilm (a contributor)
- Anthony Labarre (a contributor)
- Arturo (a contributor)
- Dan Schult (a contributor)
- Davide Bonin (a contributor)
- Davide D'Ascenzo (a contributor)
- Dhaval Kumar (a contributor)
- Dheeraj Ravindranath (a contributor)
- Dilara Tekinoglu (a contributor)
- Efrem Braun (a contributor)
- Eirini Kafourou (a contributor)
- Eran Rivlis (a contributor)
- Erik Welch (a contributor)
- Evgenia Pampidi (a contributor)
- Florine W. Dekker (a contributor)
- Geoff Boeing (a contributor)
- Haoyang Li (a contributor)
- Ian Thompson (a contributor)
- Jarrod Millman (a contributor)
- Jeremy Foote (a contributor)
- Jim Kitchen (a contributor)
- Jon Crall (a contributor)
- Jordan Matelsky (a contributor)
- Josh Soref (a contributor)
- Juanita Gomez (a contributor)
- Kelly Boothby (a contributor)
- Kian-Meng Ang (a contributor)
- Koen van Walstijn (a contributor)
- Lovro Šubelj (a contributor)
- Lukong Anne (a contributor)
- Matt Schwennesen (a contributor)
- Matthew Feickert (a contributor)
- Matthias Bussonnier (a contributor)
- Mohamed Rezk (a contributor)
- Mridul Seth (a contributor)
- Navya Agarwal (a contributor)
- Nishant Bhansali (a contributor)
- Omkar Yadav (a contributor)
- Paul Brodersen (a contributor)
- Paula Pérez Bianchi (a contributor)
- Pieter Eendebak (a contributor)
- Pieter Kuppens (a contributor)
- Purvi Chaurasia (a contributor)
- Ross Barnowski (a contributor)
- Salim BELHADDAD (a contributor)
- Sebastiano Vigna (a contributor)
- Siri (a contributor)
- Stefan van der Walt (a contributor)
- Sultan Orazbayev (a contributor)
- Vanshika Mishra (a contributor)
- William Zijie Zhang (a contributor)
- Yaroslav Halchenko (a contributor)
- Zhaoyuan Deng (a contributor)

41 reviewers added to this release (alphabetically):

- a contributor
- a contributor
- a contributor
- a contributor
- Aaron Z. (a contributor)
- Adam Li (a contributor)
- Adam Richardson (a contributor)
- Alimi Qudirah (a contributor)
- Andreas Wilm (a contributor)
- Anthony Labarre (a contributor)
- Dan Schult (a contributor)
- Davide Bonin (a contributor)
- Dilara Tekinoglu (a contributor)
- Efrem Braun (a contributor)
- Eirini Kafourou (a contributor)
- Eran Rivlis (a contributor)
- Erik Welch (a contributor)
- Evgenia Pampidi (a contributor)
- Ian Thompson (a contributor)
- James Trimble's ONS work (a contributor)
- Jarrod Millman (a contributor)
- Jim Kitchen (a contributor)
- Jordan Matelsky (a contributor)
- Josh Soref (a contributor)
- Kelly Boothby (a contributor)
- Lukong Anne (a contributor)
- Matt Schwennesen (a contributor)
- Matthew Feickert (a contributor)
- Matthias Bussonnier (a contributor)
- Mridul Seth (a contributor)
- Navya Agarwal (a contributor)
- Nishant Bhansali (a contributor)
- Orion Sehn (a contributor)
- Purvi Chaurasia (a contributor)
- Robert (a contributor)
- Ross Barnowski (a contributor)
- Salim BELHADDAD (a contributor)
- Sebastiano Vigna (a contributor)
- Sultan Orazbayev (a contributor)
- Vanshika Mishra (a contributor)
- Yaroslav Halchenko (a contributor)

_These lists are automatically generated, and may not be complete or may contain
duplicates._

