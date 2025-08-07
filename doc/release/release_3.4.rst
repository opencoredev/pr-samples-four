NetworkX 3.4
============

Release date: 10 October 2024

Supports Python 3.10, 3.11, 3.12, and 3.13.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our :ref:`gallery of examples <examples_gallery>`.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

API Changes
-----------

- Expires the ``forest_str`` deprecation (`[ref] <[ref]>`_).
- [ENH, BUG]: added ``colliders`` and ``v_structures`` and deprecated ``compute_v_structures`` in ``dag.py`` (`[ref] <[ref]>`_).
- Expires the ``random_tree`` deprecation (`[ref] <[ref]>`_).
- Expire deprecation for strongly_connected_components_recursive (`[ref] <[ref]>`_).
- Expire deprecated ``sort_neighbors`` param in ``generic_bfs_edges`` (`[ref] <[ref]>`_).
- Rm deprecated normalized param from s_metric (`[ref] <[ref]>`_).
- Expire deprecated nx.join in favor of join_trees (`[ref] <[ref]>`_).
- Remove deprecated Edmonds class for 3.4 (`[ref] <[ref]>`_).
- Remove deprecated MultiDiGraph_EdgeKey for 3.4 (`[ref] <[ref]>`_).
- Add ``edges`` keyword/deprecate ``link`` keyword arguments in ``JSON`` input-output (`[ref] <[ref]>`_).
- Revert breaking change to ``node_link_*`` link defaults (`[ref] <[ref]>`_).

Enhancements
------------

- Add a ``nodelist`` feature to ``from_numpy_array`` (`[ref] <[ref]>`_).
- Prioritize edgelist representations in ``to_networkx_graph`` (`[ref] <[ref]>`_).
- Adds initial debug logging calls to _dispatchable (`[ref] <[ref]>`_).
- add: nodes attribute is modifiable (`[ref] <[ref]>`_).
- Enable config to be used as context manager (`[ref] <[ref]>`_).
- Added code to handle multi-graph in mst (`[ref] <[ref]>`_).
- Enable caching by default (`[ref] <[ref]>`_).
- [ref] More detail error message for pydot (`[ref] <[ref]>`_).
- Fix weakly_connected_components() performance on graph view (`[ref] <[ref]>`_).
- Forceatlas2 (`[ref] <[ref]>`_).
- avoid iteration and use boolean indexing (`[ref] <[ref]>`_).
- Hide edges with a weight of None in simple_paths (`[ref] <[ref]>`_).
- Improved running time for harmonic centrality (`[ref] <[ref]>`_).
- Add remove attribute functions (`[ref] <[ref]>`_).
- Log "can/should run" and caching in dispatch machinery (`[ref] <[ref]>`_).
- Individualize drawing attributes (`[ref] <[ref]>`_).
- added nx-parallel gsoc project (`[ref] <[ref]>`_).
- Harmonic diameter (`[ref] <[ref]>`_).
- Allow dispatch machinery to fall back to networkx (`[ref] <[ref]>`_).
- Add ``create_using`` parameter for random graphs (`[ref] <[ref]>`_).
- Add config option to disable warning when using cached value (`[ref] <[ref]>`_).

Bug Fixes
---------

- Fix graph name attribute for ``complete_bipartite_graph`` (`[ref] <[ref]>`_).
- Remove import warnings during to_networkx_graph conversion (`[ref] <[ref]>`_).
- Fix nx.from_pandas_edgelist so edge keys are not added as edge attributes and edge keys (`[ref] <[ref]>`_).
- Fix ``from_pandas_edgelist`` for MultiGraph given edge_key (`[ref] <[ref]>`_).
- Fix dispatch tests when using numpy 2 (`[ref] <[ref]>`_).
- [ENH, BUG]: added ``colliders`` and ``v_structures`` and deprecated ``compute_v_structures`` in ``dag.py`` (`[ref] <[ref]>`_).
- Fix reading edgelist when delimiter is whitespace, e.g. tab (`[ref] <[ref]>`_).
- Ensure we always raise for unknown backend in ``backend=`` (`[ref] <[ref]>`_).
- Prevent ``to_agraph`` from modifying graph argument (`[ref] <[ref]>`_).
- Implementing iterative removal of non_terminal_leaves in Steiner Tree approximation (`[ref] <[ref]>`_).
- Only allow connected graphs in ``eigenvector_centrality_numpy`` (`[ref] <[ref]>`_).
- CI: Fix typo in nightly run pip install (`[ref] <[ref]>`_).

Documentation
-------------

- Document missing shortest_path functions (`[ref] <[ref]>`_).
- Optimal Edit Paths Return Section Improved (`[ref] <[ref]>`_).
- Minor updates to simple_cycles docstring (`[ref] <[ref]>`_).
- DOC: Clarifying ``NetworkXPointlessConcept`` exception (`[ref] <[ref]>`_).
- DOC: updated ``pairs.py`` (`[ref] <[ref]>`_).
- Add docstring example for directed tree (`[ref] <[ref]>`_).
- Change docs of ``shortest_path_length`` so return is number instead of int (`[ref] <[ref]>`_).
- Use intersphinx_registry to manage intersphinx mapping (`[ref] <[ref]>`_).
- Ma: fix some spelling errors in docs (`[ref] <[ref]>`_).
- Update NetworkX reference links in doc index (`[ref] <[ref]>`_).
- strong product docs update (`[ref] <[ref]>`_).
- Refactoring and enhancing user-facing ``Backend and Configs`` docs (`[ref] <[ref]>`_).
- Fixed the citation in ``dominance.py`` [Issue [ref]] (`[ref] <[ref]>`_).
- Clarify generation number in ``dorogovtsev_goltsev_mendes_graph()`` (`[ref] <[ref]>`_).
- Add ``Introspection`` section to backends docs (`[ref] <[ref]>`_).
- DOC: Added ``default_config`` in ``get_info``'s description (`[ref] <[ref]>`_).
- Prettify ``README.rst`` (`[ref] <[ref]>`_).
- DOC: Fix typo in the code snippet provided in the docstring of nx_pydot.pydot_layout() (`[ref] <[ref]>`_).
- Fix installation instructions for ``default`` extras in README (`[ref] <[ref]>`_).
- Add missing metadata to v3.3 release notes (`[ref] <[ref]>`_).
- Correct the members of steering council (`[ref] <[ref]>`_).
- Fix dispatch docs formatting (`[ref] <[ref]>`_).
- Add to Contributor List (`[ref] <[ref]>`_).
- Example fix for issue 7633 (`[ref] <[ref]>`_).
- Fix: Correct community color assignment in Girvan-Newman community detection (`[ref] <[ref]>`_).
- Updated docstring for generators/karate_club_graph() (`[ref] <[ref]>`_).
- Updates documentation to include details about using NetworkX with backends (`[ref] <[ref]>`_).
- Add examples section to ``to_scipy_sparse_array`` (`[ref] <[ref]>`_).
- Add examples to docstrings of subgraph_(iso/monomorphism) methods (`[ref] <[ref]>`_).

Maintenance
-----------

- Simplify flow func augmentation logic in ``connectivity`` module (`[ref] <[ref]>`_).
- A few more doctest skips for mpl/np dependencies (`[ref] <[ref]>`_).
- Remove repetitive words (`[ref] <[ref]>`_).
- FilterAdjacency: __len__ is recalculated unnecessarily [ref] (`[ref] <[ref]>`_).
- Add check for empty graphs in ``flow_hierarchy`` (`[ref] <[ref]>`_).
- Use nodelist feature of from_numpy_array (`[ref] <[ref]>`_).
- Cleanup remaining usages of deprecated ``random_tree`` in package (`[ref] <[ref]>`_).
- Add check for empty graphs in ``non_randomness`` (`[ref] <[ref]>`_).
- Update tests for macOS Sonoma v14 (`[ref] <[ref]>`_).
- Update doc requirements (`[ref] <[ref]>`_).
- Update pygraphviz (`[ref] <[ref]>`_).
- Always cache graph attrs for better cache behavior (`[ref] <[ref]>`_).
- retain adjacency order in nx-loopback copy of networkx graph (`[ref] <[ref]>`_).
- DEV: Add files generated by benchmarking to .gitignore (`[ref] <[ref]>`_).
- Remove redundant graph copy in ``algorithms.bridges.bridges()`` (`[ref] <[ref]>`_).
- CI: Add GitHub artifact attestations to package distribution (`[ref] <[ref]>`_).
- Add ``polynomials.py`` to ``needs_numpy`` (`[ref] <[ref]>`_).
- MAINT: Rename ``LoopbackDispatcher`` to ``LoopbackBackendInterface`` and ``dispatcher`` to ``backend_interface`` (`[ref] <[ref]>`_).
- CI: update action that got moved org (`[ref] <[ref]>`_).
- Update momepy (`[ref] <[ref]>`_).
- Fix pygraphviz install on Windows (`[ref] <[ref]>`_).
- MAINT: Made ``plot_image_segmentation_spectral_graph_partition`` example compatible with scipy 1.14.0 (`[ref] <[ref]>`_).
- Fix CI installation of nx-cugraph in docs workflow (`[ref] <[ref]>`_).
- Minor doc/test tweaks for dorogovtsev_goltsev_mendes (`[ref] <[ref]>`_).
- CI: Add timeout limit to coverage job (`[ref] <[ref]>`_).
- Update images used in docs build workflow (`[ref] <[ref]>`_).
- Remove parallelization related TODO comments (`[ref] <[ref]>`_).
- FIX: scipy 1d indexing tripped up numpy? (`[ref] <[ref]>`_).
- Minor touchups to node_link functions (`[ref] <[ref]>`_).
- Minor updates to colliders v_structures tests (`[ref] <[ref]>`_).
- Update sphinx gallery config to enable sphinx build caching (`[ref] <[ref]>`_).
- Update geospatial gallery dependencies (`[ref] <[ref]>`_).
- Update ruff pre-commit and config (`[ref] <[ref]>`_).
- More accurate NodeNotFound error message (`[ref] <[ref]>`_).
- Update ruff config (`[ref] <[ref]>`_).
- Add changelist config (`[ref] <[ref]>`_).
- Fix installing nx-cugraph in deploy docs CI (`[ref] <[ref]>`_).
- Fix ``nx_pydot.graphviz_layout`` for nodes with quoted/escaped chars (`[ref] <[ref]>`_).
- DOC: Rm redundant module from autosummary (`[ref] <[ref]>`_).
- Update numpydoc (1.8) (`[ref] <[ref]>`_).
- Bump minimum pydot version to 3.0 (`[ref] <[ref]>`_).
- CI: Include Python 3.13 in nightly wheel tests (`[ref] <[ref]>`_).
- pydot - Remove Colon Check on Strings (`[ref] <[ref]>`_).
- MAINT: Do not use requirements files in circle CI (`[ref] <[ref]>`_).
- Do not use requirements file in github workflow (`[ref] <[ref]>`_).
- ``weisfeiler_lehman_graph_hash``: add ``not_implemented_for("multigraph")`` decorator (`[ref] <[ref]>`_).
- Update teams doc by running ``tools/team_list.py`` (`[ref] <[ref]>`_).
- Add single node with self loop check to local and global reaching centrality (`[ref] <[ref]>`_).
- Full test coverage for maxflow in issue [ref] (`[ref] <[ref]>`_).
- CI: Fix typo in nightly run pip install (`[ref] <[ref]>`_).
- DOC: Bring back plausible for docs (`[ref] <[ref]>`_).
- Update minimum dependencies (SPEC 0) (`[ref] <[ref]>`_).
- Update pygraphviz (1.14) (`[ref] <[ref]>`_).
- modified product.py to raise NodeNotFound when 'root is not in H' (`[ref] <[ref]>`_).
- Support Python 3.13 (`[ref] <[ref]>`_).
- Use official Python 3.13 release (`[ref] <[ref]>`_).

Other
-----

- chore: fix some typos in comments (`[ref] <[ref]>`_).

Contributors
------------

53 authors added to this release (alphabetically):

- a contributor
- a contributor
- a contributor
- a contributor
- a contributor
- a contributor
- Aditi Juneja (a contributor)
- Alexander Bakhtin (a contributor)
- Ashwin Nayak (a contributor)
- Brigitta Sipőcz (a contributor)
- Casper van Elteren (a contributor)
- Charitha Buddhika Heendeniya (a contributor)
- chrizzftd (a contributor)
- Cora Schneck (a contributor)
- Dan Schult (a contributor)
- Erik Welch (a contributor)
- Ewout ter Hoeven (a contributor)
- Fabian Spaeh (a contributor)
- Gilles Peiffer (a contributor)
- Gregory Shklover (a contributor)
- Jarrod Millman (a contributor)
- Jim Hull (a contributor)
- Joye Mang (a contributor)
- Kelvin Chung (a contributor)
- Koushik_Nekkanti (a contributor)
- M Bussonnier (a contributor)
- Marc-Alexandre Côté (a contributor)
- Matt Schwennesen (a contributor)
- Matthew Feickert (a contributor)
- Maverick18 (a contributor)
- Michael Bolger (a contributor)
- Miguel Cárdenas (a contributor)
- Mohamed Rezk (a contributor)
- Mridul Seth (a contributor)
- Mudassir Chapra (a contributor)
- Orion Sehn (a contributor)
- Orion Sehn (a contributor)
- Peter Cock (a contributor)
- Philipp van Kempen (a contributor)
- prathamesh shinde (a contributor)
- Raj Pawar (a contributor)
- Rick Ratzel (a contributor)
- Rike-Benjamin Schuppner (a contributor)
- Ross Barnowski (a contributor)
- Sanchit Ram Arvind (a contributor)
- Sebastiano Vigna (a contributor)
- STEVEN  ADAMS (a contributor)
- Thomas J. Fan (a contributor)
- Till Hoffmann (a contributor)
- Vanshika Mishra (a contributor)
- Woojin Jung (a contributor)
- Yury Fedotov (a contributor)
- Łukasz (a contributor)

28 reviewers added to this release (alphabetically):

- a contributor
- a contributor
- a contributor
- Aditi Juneja (a contributor)
- Bhuvneshwar Chouksey (a contributor)
- Casper van Elteren (a contributor)
- chrizzftd (a contributor)
- Dan Schult (a contributor)
- Erik Welch (a contributor)
- Fabian Spaeh (a contributor)
- Gilles Peiffer (a contributor)
- Jarrod Millman (a contributor)
- M Bussonnier (a contributor)
- Matt Schwennesen (a contributor)
- Maverick18 (a contributor)
- Michael Bolger (a contributor)
- Miguel Cárdenas (a contributor)
- Mohamed Rezk (a contributor)
- Mridul Seth (a contributor)
- Orion Sehn (a contributor)
- Orion Sehn (a contributor)
- Raj Pawar (a contributor)
- Rick Ratzel (a contributor)
- Ross Barnowski (a contributor)
- Sanchit Ram Arvind (a contributor)
- Sebastiano Vigna (a contributor)
- Till Hoffmann (a contributor)
- Woojin Jung (a contributor)

_These lists are automatically generated, and may not be complete or may contain
duplicates._

