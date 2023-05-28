NetworkX 3.1
============

Release date: 4 April 2023

Supports Python 3.8, 3.9, 3.10, and 3.11.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our :ref:`gallery of examples <examples_gallery>`.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

This release is the result of 3 months of work with over 85 pull requests by
26 contributors. Highlights include:

- Minor bug-fixes and speed-ups
- Improvements to plugin based backend infrastructure
- Minor documentation improvements
- Improved test coverage
- Last release supporting Python 3.8
- Stopped building PDF version of docs
- Use Ruff for linting

Improvements
------------

- [`[ref] <[ref]>`_]
  Add simple cycle enumerator for undirected class
- [`[ref] <[ref]>`_]
  Add spectral bisection for graphs using fiedler vector
- [`[ref] <[ref]>`_]
  Improve handling of create_using to allow Mixins of type Protocol
- [`[ref] <[ref]>`_]
  Add Laplace centrality measure

Deprecations
------------

- [`[ref] <[ref]>`_]
  Deprecate ``single_target_shortest_path_length`` to change return value to a dict in v3.3.
  Deprecate ``shortest_path`` in case of all_pairs to change return value to a iterator in v3.3.
- [`[ref] <[ref]>`_]
  Deprecate ``forest_str`` function (use ``write_network_text`` instead).

Merged PRs
----------

- Designate 3.0 release
- Fix docs
- Bump release version
- Fix link in isomorphvf2.py ([ref])
- Add dev release notes template
- Update precommit hooks ([ref])
- Add clique examples and deprecate helper functions ([ref])
- Laplace centrality for issue 4973 ([ref])
- doc:improve doc of possible values of nodes and expected behaviour ([ref])
- add OrderedGraph removal as an API change in release_3.0.rst ([ref])
- Update release_3.0 authors (add Jim and Erik) ([ref])
- Fix broken link nx guide ([ref])
- Add nx-guide link in the tutorial ([ref])
- DOC: Minor formatting fixups to get rid of doc build warnings. ([ref])
- Fix equation in clustering documentation ([ref])
- Add reference to paper in vf2pp ([ref])
- provide tikz with degrees, not radians ([ref])
- Improve handling of create_using to allow Mixins of type Protocol ([ref])
- Remove an instance of random.sample from a set (deprecated in Python 3.9) ([ref])
- DOC: Add banner for user survey announcement ([ref])
- bump pre-commit hooks (and fix CI) ([ref])
- Add generate / write "network text" (formerly graph_str) ([ref])
- Improve doc regular graphs ([ref])
- Fix link vonoroi ([ref])
- Document PageRank algo convergence condition  ([ref])
- Fix pre-commit on Python 3.10 ([ref])
- DOC: list pred method for MultiDiGraphs ([ref])
- Delete warning in approximation documentation ([ref])
- Comment out unused unlayered dict construction. ([ref])
- Update installation test instructions ([ref])
- Added new tests in test_clique.py ([ref])
- Improve testing of bipartite projection. ([ref])
- Add dispatching to more shortest path algorithms ([ref])
- Add Plausible Analytics to our docs ([ref])
- Fix docstring heading title. ([ref])
- Added tests to test_directed.py. ([ref])
- Gallery example for Maximum Independent Set ([ref])
- spectral bisection for graphs using fiedler vector ([ref])
- Update developer requirements ([ref])
- Fix reference in line.py-inverse_line_graph ([ref])
- Add project desc for visualization and ISMAGs ([ref])
- Lint using Ruff ([ref])
- add ruff commit to git-blame-ignore ([ref])
- NXEP 0 and NXEP 1 - change status to Accepted ([ref])
- Bump gh-pages deploy bot version. ([ref])
- Start using ruff for pyupgrade and isort ([ref])
- Add documentation building to contributor guide ([ref])
- Reset deploy-action param names for latest version. ([ref])
- Doc upgrade paley graph ([ref])
- Added two tests for convert_numpy ([ref])
- Clean up similarity.py and use dataclasses for storing state ([ref])
- Remove pdf latex builds of docs ([ref])
- Add docstring for dorogovtsev_goltsev_mendes generator ([ref])
- Allow first argument to be passed as kwarg in dispatcher ([ref])
- Fix negative edge cycle function raising exception for empty graph ([ref])
- Dispatch more BFS-based algorithms ([ref])
- Ignore weakrefs when testing for memory leak ([ref])
- Fix reference formatting in generator docstring. ([ref])
- tweak `test_override_dispatch` to allow G keyword ([ref])
- Improve test coverage for astar.py ([ref])
- Add docstring example to weighted.py ([ref])
- Fix len operation of UnionAtlas ([ref])
- Improve test coverage for edgelist.py ([ref])
- Improve test coverage for mst.py and bug fix in prim_mst_edges() ([ref])
- Add examples clarifying ambiguity of nbunch ([ref])
- Updating removing explicit import for communities ([ref])
- Use generator to limit memory footprint of read_graph6. ([ref])
- Update docstring of paley graph  ([ref])
- Fixed bug k_truss doesn't raise exception for self loops ([ref])
- Update pre-commit ([ref])
- Update sphinx ([ref])
- Add docstring examples to dag.py ([ref])
- Add example script for mst ([ref])
- Add docstring examples to boundary.py ([ref])
- improve test coverage for branchings.py ([ref])
- Improve test coverage for redundancy.py ([ref])
- Fixed return type inconsistencies in shortest path methods documentation ([ref])
- Optimize _single_shortest_path_length function ([ref])
- Deprecate shortest_path functions to have consistent return values in v3.3 ([ref])
- Add community detection example to Gallery ([ref])
- add simple cycle enumerator for undirected class ([ref])
- Fix survey URL ([ref])
- Test dispatching via nx-loopback backend ([ref])
- Fixed return type inconsistencies in weighted.py ([ref])
- Update team galleries ([ref])
- Added Docstring Example for Bidirectional Shortest Path ([ref])
- Update release requirements ([ref])
- Designate 3.1rc0 release
- Bump release version
- corrections to docstring of `weisfeiler_lehman_subgraph_hashes` ([ref])
- Fixed method description in ismags.py ([ref])
- Minor docs/test maintenance ([ref])
- Better default alpha value for viz attributes in gexf writer ([ref])
- Fix module docstring format for ismags reference article. ([ref])
- Resolve NXEP4 with justification for not implementing it. ([ref])
- Fix typos ([ref])
- Draft release notes ([ref])
- Prep 3.1 release

Contributors
------------

- Navya Agarwal
- Lukong Anne
- Ross Barnowski
- Gabor Berei
- Paula Pérez Bianchi
- Kelly Boothby
- Purvi Chaurasia
- Jon Crall
- Michael Holtz
- Jim Kitchen
- Claudia Madrid
- Jarrod Millman
- Vanshika Mishra
- Harri Nieminen
- Tina Oberoi
- Omkaar
- Dima Pasechnik
- Alimi Qudirah
- Dan Schult
- Mridul Seth
- Eric Sims
- Tortar
- Erik Welch
- Aaron Z
- danieleades
- stanyas
