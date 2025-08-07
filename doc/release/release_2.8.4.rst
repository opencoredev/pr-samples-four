NetworkX 2.8.4
==============

Release date: 13 June 2022

Supports Python 3.8, 3.9, and 3.10.

NetworkX is a Python package for the creation, manipulation, and study of the
structure, dynamics, and functions of complex networks.

For more information, please visit our `website <https://networkx.org/>`_
and our :ref:`gallery of examples <examples_gallery>`.
Please send comments and questions to the `networkx-discuss mailing list
<http://groups.google.com/group/networkx-discuss>`_.

Highlights
----------

Minor documentation and bug fixes.

Merged PRs
----------

- Bump release version
- Clean up maximal_independent_set tests ([ref])
- MAINT: Cleanup centrality module, remove unused variables ([ref])
- importorskip scipy instead of numpy for total spanning tree ([ref])
- Add initial_graph parameter to scale_free_graph and deprecate create_using ([ref])
- Add docstring example for attr transfer to linegraph. ([ref])
- Update ISMAGS.analyze_symmetry docstring. ([ref])
- Add default value p=2 for minkowski distance metric. ([ref])
- Update inline code to inline math in docstring ([ref])
- Update multigraph docstrings to reflect `remove_edges_from` behavior. ([ref])
- Update simple_cycles docstring w/ yields and examples ([ref])
- Chromatic polynomial ([ref])
- Catch ':' explicitly while working with pydot ([ref])
- Revert "Add workaround for pytest failures on 3.11b2" ([ref])
- Default to lightmode for documentation ([ref])
- Dont compute all biconnected components in `is_biconnected()` ([ref])
- Some more changes to make pytest-randomly happy ([ref])
- Add durations flag to coverage run on CI. ([ref])
- Recover order of layers in multipartite_layout when layers are sortable ([ref])
- Update doc requirements ([ref])
- Touchups to MG and MDG edges docstrings. ([ref])
- Add PendingDeprecation for pydot ([ref])
- Add example of topo_order kwarg to dag_longest_path ([ref])
- CI: add pytest-randomly workflow. ([ref])

Contributors
------------

- Ross Barnowski
- Szabolcs Horvát
- Lucas H. McCabe
- Jarrod Millman
- Mridul Seth
- Matus Valo
