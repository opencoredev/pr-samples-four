NetworkX 3.3
============

Release date: 6 April 2024

Supports Python 3.10, 3.11, and 3.12.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our :ref:`gallery of examples <examples_gallery>`.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

API Changes
-----------

- Disallow negative number of nodes in ``complete_multipartite_graph`` (`[ref] <[ref]>`_).
- DEP: Deprecate the all_triplets one-liner (`[ref] <[ref]>`_).
- [A-star] Added expansion pruning via cutoff if cutoff is provided (`[ref] <[ref]>`_).
- Make HITS raise exceptions consistent with power iterations (`[ref] <[ref]>`_).
- DEP: Deprecate random_triad (`[ref] <[ref]>`_).
- Added feature modular graph product (`[ref] <[ref]>`_).
- ENH: Speed up common/non_neighbors by using _adj dict operations (`[ref] <[ref]>`_).
- Deprecate the ``create`` argument of ``nonisomorphic_trees`` (`[ref] <[ref]>`_).
- Improve total_spanning_tree_weight (`[ref] <[ref]>`_).
- Update __init__.py (`[ref] <[ref]>`_).
- add \*\*kwargs to traveling_salesman_problem (`[ref] <[ref]>`_).

Enhancements
------------

- Add Tadpole graph (`[ref] <[ref]>`_).
- [A-star] Added expansion pruning via cutoff if cutoff is provided (`[ref] <[ref]>`_).
- Implementation of $S^1$ model (`[ref] <[ref]>`_).
- [Feat] Random expanders utilities (`[ref] <[ref]>`_).
- Compare graphs for generator functions when running tests with backend (`[ref] <[ref]>`_).
- Add Kirchhoff index / Effective graph resistance (`[ref] <[ref]>`_).
- Changed return types of shortest path methods to improve consistency (`[ref] <[ref]>`_).
- New PR for Fixes minimal d-separator function failing to handle cases where no d-separators exist (`[ref] <[ref]>`_).
- ENH : Provide non-normalized and normalized directed laplacian matrix calculation (`[ref] <[ref]>`_).
- feat: drop the use of node attribute "first_nbr" in PlanarEmbedding (`[ref] <[ref]>`_).
- Add functions to compute Schultz and Gutman Index (`[ref] <[ref]>`_).
- Divisive community algorithms (`[ref] <[ref]>`_).
- Added feature modular graph product (`[ref] <[ref]>`_).
- ENH : added ``sort_neighbors`` to all functions in ``depth_first_search.py`` (`[ref] <[ref]>`_).
- New graph generator for the Kneser graph (`[ref] <[ref]>`_).
- Draw MultiDiGraph edges and labels qa7008 (`[ref] <[ref]>`_).
- Use github actions to run a comparison benchmark (`[ref] <[ref]>`_).
- BFS layout implementation (`[ref] <[ref]>`_).
- Add ``max_level=`` argument to ``louvain_communities`` to limit macro-iterations (`[ref] <[ref]>`_).
- Review and update ``@nx._dispatchable`` usage since 3.2.1 (`[ref] <[ref]>`_).
- Transmogrify ``_dispatchable`` objects into functions (`[ref] <[ref]>`_).
- fix: make ``PlanarEmbedding.copy()`` use ``add_edges_from()`` from parent (closes [ref]) (`[ref] <[ref]>`_).
- Allow seed of np.random instance to exactly produce arbitrarily large integers (`[ref] <[ref]>`_).
- Improve total_spanning_tree_weight (`[ref] <[ref]>`_).
- add seed to ``nx.generate_random_paths`` (`[ref] <[ref]>`_).
- Allow backends to implement ``should_run`` (`[ref] <[ref]>`_).
- Adding tree broadcasting algorithm in a new module (`[ref] <[ref]>`_).
- Option to include initial labels in ``weisfeiler_lehman_subgraph_hashes`` (`[ref] <[ref]>`_).
- Add better error message when trying to get edge that is not present (`[ref] <[ref]>`_).
- Make ``is_negatively_weighted`` dispatchable (`[ref] <[ref]>`_).
- Add option to hide or show tick labels (`[ref] <[ref]>`_).
- ENH: Cache graphs objects when converting to a backend (`[ref] <[ref]>`_).

Bug Fixes
---------

- Fix listing of release notes on Releases page (`[ref] <[ref]>`_).
- Fix syntax warning from bad escape sequence (`[ref] <[ref]>`_).
- Fix triangles to avoid using ``is`` to compare nodes (`[ref] <[ref]>`_).
- Fix error message for ``nx.mycielski_graph(0)`` (`[ref] <[ref]>`_).
- Disallow negative number of nodes in ``complete_multipartite_graph`` (`[ref] <[ref]>`_).
- Handle edge cases for greedy_modularity_communities (`[ref] <[ref]>`_).
- FIX: Match the doc description while copying over data (`[ref] <[ref]>`_).
- fix: Include singleton/trivial paths in all_simple_paths & other functions (`[ref] <[ref]>`_).
- Dinitz correction (`[ref] <[ref]>`_).
- Modify GML test to fix invalid octal character warning (`[ref] <[ref]>`_).
- Fix random_spanning_tree() for single node and empty graphs (`[ref] <[ref]>`_).
- PlanarEmbedding.remove_edge() now updates removed edge's neighbors (`[ref] <[ref]>`_).
- add seed to graph creation (`[ref] <[ref]>`_).
- add seed to tests of fast_label_propatation_communities (`[ref] <[ref]>`_).
- Fix rich_club_coefficient() for single node and empty graphs (`[ref] <[ref]>`_).
- Fix minimum_spanning_arborescence regression (`[ref] <[ref]>`_).
- Move arrowstyle input munging after input validation (`[ref] <[ref]>`_).
- Fix empty GraphML attribute is not parsed (`[ref] <[ref]>`_).
- Add new test result to ``test_asadpour_tsp`` and change ``linprog`` method (`[ref] <[ref]>`_).
- Fix custom weight attribute for Mehlhorn (`[ref] <[ref]>`_).

Documentation
-------------

- Update release process (`[ref] <[ref]>`_).
- Update convert_matrix.py (`[ref] <[ref]>`_).
- fix extendability function name in bipartite.rst (`[ref] <[ref]>`_).
- Minor doc cleanups to remove doc build warnings (`[ref] <[ref]>`_).
- DOC: Add example to generic_bfs_edges to demonstrate the ``neighbors`` param (`[ref] <[ref]>`_).
- Hierarchical clustering layout gallery example (`[ref] <[ref]>`_).
- Fixed an error in the documentation of the katz centrality (`[ref] <[ref]>`_).
- Create 3d_rotation_anime.py (`[ref] <[ref]>`_).
- DOC: Add docstrings to filter view functions (`[ref] <[ref]>`_).
- DOC: Add docstrings to Filter mapping views (`[ref] <[ref]>`_).
- DOCS: Fix internal links to other functions in isomorphvf2 (`[ref] <[ref]>`_).
- added note for the triangle inequality case in TSP (`[ref] <[ref]>`_).
- Add note about importance of testing to contributor guide (`[ref] <[ref]>`_).
- Proposal to add centrality overview to mentored projects (`[ref] <[ref]>`_).
- Improve documentation of Component Algorithms (`[ref] <[ref]>`_).
- Add dot io to readwrite (`[ref] <[ref]>`_).
- Add Python versions to release notes (`[ref] <[ref]>`_).
- DOC: Turn on inline plots in graph generators docstrings (`[ref] <[ref]>`_).
- Fix duplicate numbering in contributor guide (`[ref] <[ref]>`_).
- DOC: remove unnecessary 'or' in planted_partition_graph (`[ref] <[ref]>`_).
- DOC: Link methods in functions to base Graph methods/properties (`[ref] <[ref]>`_).
- Connect docs to doc_string for total_spanning_tree_weight (`[ref] <[ref]>`_).
- Image (3D RGB data) segmentation by spectral clustering with 3D illustrations (`[ref] <[ref]>`_).
- update triadic_census documentation for undirected graphs - issue 4386 (`[ref] <[ref]>`_).
- added 3d and animation to plot_greedy_coloring.py (`[ref] <[ref]>`_).
- DOC: fix URL econded links and doc references (`[ref] <[ref]>`_).
- DOC: add reference to fast_label_propagation_communities (`[ref] <[ref]>`_).
- updated See also sec of argmap class (`[ref] <[ref]>`_).
- DOC : updated examples in mincost.py (`[ref] <[ref]>`_).
- Document the walk_type argument default in directed_laplacian and similar functions (`[ref] <[ref]>`_).
- DOC: Add plots to classic graph generators docs (`[ref] <[ref]>`_).
- Fix a tiny typo in ``structuralholes.py::local_constraint`` docstring (`[ref] <[ref]>`_).
- Added ``subgraph_is_monomorphic`` and ``subgraph_monomorphisms_iter`` in docs (`[ref] <[ref]>`_).
- Fix online docs for ``_dispatch`` (`[ref] <[ref]>`_).
- DOC : Updated docs for panther_similarity (`[ref] <[ref]>`_).
- Fix warnings when building docs (`[ref] <[ref]>`_).
- Improve docs for optimal_edit_paths (`[ref] <[ref]>`_).
- DOC: build with nx-parallel extra documentation information (`[ref] <[ref]>`_).
- Fixed typo in tensor product documentation (Fixes [ref]) (`[ref] <[ref]>`_).
- Add example for cycle detection (`[ref] <[ref]>`_).
- Update general_k_edge_subgraphs docstring (`[ref] <[ref]>`_).
- Update docstring of nonisomorphic_trees (`[ref] <[ref]>`_).
- adding self loops related docs and tests for functions in ``cluster.py`` (`[ref] <[ref]>`_).
- Add minimum_cycle_basis to cycle_basis See Also (`[ref] <[ref]>`_).
- Update CONTRIBUTING.rst (`[ref] <[ref]>`_).
- Fix all sphinx warnings during doc build (`[ref] <[ref]>`_).
- Doc infrastructure: replace ``nb2plot`` with ``myst-nb`` (`[ref] <[ref]>`_).
- Add explicit targets of missing modules for intersphinx (`[ref] <[ref]>`_).
- DOC: add doc suggestions for arbitrarily large random integers tools (`[ref] <[ref]>`_).
- Try/except intermittently failing basemaps in geospatial examples (`[ref] <[ref]>`_).
- Update docstring example with future-proof pandas assignment (`[ref] <[ref]>`_).
- Remove animation from spectral clustering example to improve performance (`[ref] <[ref]>`_).
- Doc Improvements for Approximations Files (`[ref] <[ref]>`_).
- Update ``LCF_graph`` docstring (`[ref] <[ref]>`_).
- Option to include initial labels in ``weisfeiler_lehman_subgraph_hashes`` (`[ref] <[ref]>`_).
- Add eriknw as contributor (`[ref] <[ref]>`_).
- [DOC, DISPATCH] : updated and added ``backend.py``'s docs (`[ref] <[ref]>`_).
- add \*\*kwargs to traveling_salesman_problem (`[ref] <[ref]>`_).
- Move the backend docs and connect the config docs. Both in a single sidebar entry (`[ref] <[ref]>`_).

Maintenance
-----------

- Drop Python 3.9 support (`[ref] <[ref]>`_).
- fix: Explicitly check for None/False in edge_attr during import from np (`[ref] <[ref]>`_).
- Add favicon (`[ref] <[ref]>`_).
- Remove unused code resistance_distance (`[ref] <[ref]>`_).
- Fix names of small graphs (`[ref] <[ref]>`_).
- Improve error messages for misconfigured backend treatment (`[ref] <[ref]>`_).
- MAINT: Fixup union exception message (`[ref] <[ref]>`_).
- MAINT: Minor touchups to tadpole and lollipop graph (`[ref] <[ref]>`_).
- Add ``@not_implemented_for("directed")`` to ``number_connected_components`` (`[ref] <[ref]>`_).
- remove unused code (`[ref] <[ref]>`_).
- Minor touchups to the beamsearch module (`[ref] <[ref]>`_).
- Fix annoying split strings on same line (`[ref] <[ref]>`_).
- Update dispatch decorator for ``hits`` to use ``"weight"`` edge weight (`[ref] <[ref]>`_).
- Remove nbconvert upper pin (revert [ref]) (`[ref] <[ref]>`_).
- Add a step to CI to check for warnings at import time (`[ref] <[ref]>`_).
- Added few tests for /generators/duplication.py and /generators/geomet… (`[ref] <[ref]>`_).
- Test on Python 3.13-dev (`[ref] <[ref]>`_).
- Changed arguments list of GraphMLWriterLxml.dump() (`[ref] <[ref]>`_).
- ``write_graphml``: Small fix for object type description on ``TypeError`` exception (`[ref] <[ref]>`_).
- updated functions in ``core.py`` (`[ref] <[ref]>`_).
- label check on push and change check name (`[ref] <[ref]>`_).
- DEP : adding ``not_implemented_for("multigraph”)`` to ``k_core``, ``k_shell``, ``k_crust`` and ``k_corona`` (`[ref] <[ref]>`_).
- Add label check when pull request is edited instead of push (`[ref] <[ref]>`_).
- Add label workflow pull_request type synchronize and echo message (`[ref] <[ref]>`_).
- adding test coverage for isomorphism when using digraphs (`[ref] <[ref]>`_).
- Remove usage of ``__networkx_plugin__`` (use ``__networkx_backend__`` instead) (`[ref] <[ref]>`_).
- DOC: consistent spelling of neighbor and rename vars (`[ref] <[ref]>`_).
- MAINT: use ruff format instead of black (`[ref] <[ref]>`_).
- Ensure warnings related to changes in shortest_path returns are visible to users (`[ref] <[ref]>`_).
- Sync up behavior of is_{type} for empty graphs (`[ref] <[ref]>`_).
- Added ``NodeNotFound`` exceptions to ``_apply_prediction`` and ``simrank``, and ignored isolated nodes in ``panther_similarity`` (`[ref] <[ref]>`_).
- Fix not_implemented_for decorator for is_regular and related functions (`[ref] <[ref]>`_).
- Fix all_node_cuts output for complete graphs (`[ref] <[ref]>`_).
- Remove ``"networkx.plugins"`` and ``"networkx.plugin_info"`` entry-points (`[ref] <[ref]>`_).
- Bump actions/setup-python from 4 to 5 (`[ref] <[ref]>`_).
- Update test suite for Pytest v8 (`[ref] <[ref]>`_).
- Undeprecate ````nx_pydot```` now that pydot is actively maintained again (`[ref] <[ref]>`_).
- Future-proofing and improve tests (`[ref] <[ref]>`_).
- Drop old dependencies per SPEC 0 (`[ref] <[ref]>`_).
- Update pygraphviz (`[ref] <[ref]>`_).
- Refactor geometric_soft_configuration_model tests for performance (`[ref] <[ref]>`_).
- Rename ``_dispatch`` to ``_dispatchable`` (`[ref] <[ref]>`_).
- Replace tempfile with tmp_path fixture in test suite (`[ref] <[ref]>`_).
- updated test_directed_edge_swap [ref] (`[ref] <[ref]>`_).
- Bump copyright year for 2024 (`[ref] <[ref]>`_).
- Improving test coverage for Small.py (`[ref] <[ref]>`_).
- Test for symmetric edge flow betweenness partition (`[ref] <[ref]>`_).
- MAINT : added ``seed`` to ``gnm_random_graph`` in ``community/tests/test_label_propagation.py`` (`[ref] <[ref]>`_).
- Bump scientific-python/upload-nightly-action from 0.2.0 to 0.3.0 (`[ref] <[ref]>`_).
- adding self loops related docs and tests for functions in ``cluster.py`` (`[ref] <[ref]>`_).
- Improving test coverage for Mycielsky.py (`[ref] <[ref]>`_).
- Use ruff's docstring formatting (`[ref] <[ref]>`_).
- Add docstring formatting change to blame-ignore-revs (`[ref] <[ref]>`_).
- Improve test coverage for random_clustered and update function names (`[ref] <[ref]>`_).
- Doc infrastructure: replace ``nb2plot`` with ``myst-nb`` (`[ref] <[ref]>`_).
- Temporarily rm geospatial examples to fix CI (`[ref] <[ref]>`_).
- Improve test coverage for bipartite extendability (`[ref] <[ref]>`_).
- CI: Update scientific-python/upload-nightly-action from 0.3.0 to 0.4.0 (`[ref] <[ref]>`_).
- CI: Group dependabot updates (`[ref] <[ref]>`_).
- CI: update upload-nightly-action to 0.5.0 (`[ref] <[ref]>`_).
- renaming backend ``func_info`` dictionary's keys (`[ref] <[ref]>`_).
- Add ``mutates_input=`` and ``returns_graph=`` to ``_dispatchable`` (`[ref] <[ref]>`_).
- Avoid creating results with numpy scalars (re: NEP 51) (`[ref] <[ref]>`_).
- Bump changelist from 0.4 to 0.5 (`[ref] <[ref]>`_).
- Improve test coverage for bipartite matrix.py (`[ref] <[ref]>`_).
- Un-dispatch coloring strategies (`[ref] <[ref]>`_).
- Undo change in return type of ``single_target_shortest_path_length`` (`[ref] <[ref]>`_).
- Remove animation from spectral clustering example to improve performance (`[ref] <[ref]>`_).
- Expire steinertree mehlhorn futurewarning (`[ref] <[ref]>`_).
- Update louvain test modularity comparison to leq (`[ref] <[ref]>`_).
- Add aaronzo as contributor (`[ref] <[ref]>`_).
- Fix [ref]. ``shortest_path`` inconsisitent with warning (`[ref] <[ref]>`_).
- Add ``nx.config`` dict for configuring dispatching and backends (`[ref] <[ref]>`_).
- Improve test coverage for Steiner Tree & Docs (`[ref] <[ref]>`_).
- added ``seed`` to ``test_richclub_normalized`` (`[ref] <[ref]>`_).
- Add tests to link_prediction.py (`[ref] <[ref]>`_).
- Fix pydot tests when testing backends (`[ref] <[ref]>`_).
- Future proof xml parsing in graphml (`[ref] <[ref]>`_).
- make doc_string examples order-independent by removing np.set_printoptions (`[ref] <[ref]>`_).
- Close figures on test cleanup (`[ref] <[ref]>`_).
- More numpy scalars cleanup for numpy 2.0 (`[ref] <[ref]>`_).
- Update numpydoc (`[ref] <[ref]>`_).
- Fix pygraphviz tests causing segmentation faults in backend test (`[ref] <[ref]>`_).
- Add dispatching to broadcasting.py (`[ref] <[ref]>`_).
- Update test suite to handle when scipy is not installed (`[ref] <[ref]>`_).
- Rm deprecated np.row_stack in favor of vstack (`[ref] <[ref]>`_).
- Fix exception for ``del config[key]`` (`[ref] <[ref]>`_).
- Bump the GH actions with 3 updates (`[ref] <[ref]>`_).

Contributors
------------

54 authors added to this release (alphabetically):

- a contributor
- `@dependabot[bot] <https://github.com/apps/dependabot>`_
- a contributor
- a contributor
- Aaron Z. (a contributor)
- Aditi Juneja (a contributor)
- AKSHAYA MADHURI (a contributor)
- Alex Markham (a contributor)
- Anders Rydbirk (a contributor)
- Andrew Knyazev (a contributor)
- Ayooluwa (a contributor)
- Baldo (a contributor)
- Benjamin Edwards (a contributor)
- Chiranjeevi Karthik Kuruganti (a contributor)
- Chris Pryer (a contributor)
- d.grigonis (a contributor)
- Dan Schult (a contributor)
- Daniel V. Egdal (a contributor)
- Dilara Tekinoglu (a contributor)
- Dishie Vinchhi (a contributor)
- Erik Welch (a contributor)
- Frédéric Crozatier (a contributor)
- Henrik Finsberg (a contributor)
- Jangwon Yie (a contributor)
- Jaron Lee (a contributor)
- Jarrod Millman (a contributor)
- Jon Crall (a contributor)
- Jonas Otto (a contributor)
- Jordan Matelsky (a contributor)
- Koen van den Berk (a contributor)
- Luigi Sciarretta (a contributor)
- Luigi Sciarretta (a contributor)
- Matt Schwennesen (a contributor)
- Matthew Feickert (a contributor)
- Matthieu Gouel (a contributor)
- Mauricio Souza de Alencar (a contributor)
- Maximilian Seeliger (a contributor)
- Mridul Seth (a contributor)
- Navya Agarwal (a contributor)
- Neil Botelho (a contributor)
- Nihal John George (a contributor)
- Paolo Lammens (a contributor)
- Patrick Nicodemus (a contributor)
- Paula Pérez Bianchi (a contributor)
- Purvi Chaurasia (a contributor)
- Robert (a contributor)
- Robert Jankowski (a contributor)
- Ross Barnowski (a contributor)
- Sadra Barikbin (a contributor)
- Salim BELHADDAD (a contributor)
- Till Hoffmann (a contributor)
- Vanshika Mishra (a contributor)
- William Black (a contributor)
- William Zijie Zhang (a contributor)

29 reviewers added to this release (alphabetically):

- a contributor
- Aaron Z. (a contributor)
- Aditi Juneja (a contributor)
- AKSHAYA MADHURI (a contributor)
- Andrew Knyazev (a contributor)
- Ayooluwa (a contributor)
- Chiranjeevi Karthik Kuruganti (a contributor)
- Chris Pryer (a contributor)
- d.grigonis (a contributor)
- Dan Schult (a contributor)
- Erik Welch (a contributor)
- Frédéric Crozatier (a contributor)
- Henrik Finsberg (a contributor)
- Jarrod Millman (a contributor)
- Kyle Sunden (a contributor)
- Matt Schwennesen (a contributor)
- Mauricio Souza de Alencar (a contributor)
- Maximilian Seeliger (a contributor)
- Mridul Seth (a contributor)
- Nihal John George (a contributor)
- Paolo Lammens (a contributor)
- Paula Pérez Bianchi (a contributor)
- Rick Ratzel (a contributor)
- Robert Jankowski (a contributor)
- Ross Barnowski (a contributor)
- Stefan van der Walt (a contributor)
- Vanshika Mishra (a contributor)
- William Black (a contributor)
- William Zijie Zhang (a contributor)

_These lists are automatically generated, and may not be complete or may contain
duplicates._

