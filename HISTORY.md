<!-- markdownlint-disable no-bare-urls -->
<!-- markdownlint-disable descriptive-link-text -->
<!-- markdownlint-disable-next-line first-line-heading -->

## v2.14.0a1 (2026-05-22)

[GitHub release]([ref])

### What's Changed

#### Packaging

* Add PyEmscripten platform tag support by a contributor, a contributor and a contributor in [[ref]]([ref]):
  `pydantic-core` now has a 3.14 wheel published with the [`pyemscripten_2026_0` platform tag](https://pyodide.org/en/latest/development/abi/314.html).
  Note that this wheel can only be used with [Pyodide 314.0]([ref]) and greater, still in development.
  It is recommended to wait for the final 314.0 release (and for Pydantic to publish a new wheel in a future 2.14 release).

#### Changes

* Accept `None` in `MultiHostUrl.build()`'s `hosts` parameter by a contributor in [[ref]]([ref])
* Drop support for Python 3.9 by a contributor in [[ref]]([ref])
* Remove support for `eval_type_backport()` by a contributor in [[ref]]([ref])
* Only deepcopy non-updated fields in `model_copy()` by a contributor in [[ref]]([ref])

#### Fixes

* Add Mypy plugin workaround for dynamic models defined in functions by a contributor in [[ref]]([ref])
* Fallback to `create_model()` overload definition when `__base__` is set to a type variable in the Mypy plugin by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.13.4 (2026-05-06)

[GitHub release]([ref])

### What's Changed

#### Packaging

* Bump libc from 0.2.155 to 0.2.185 by a contributor in [[ref]]([ref])
* Adapt `pydantic-core` linker flags on macOS by a contributor and a contributor in [[ref]]([ref])

#### Fixes

* Preserve `RootModel` core metadata by a contributor in [[ref]]([ref])

## v2.13.3 (2026-04-20)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Handle `AttributeError` subclasses with `from_attributes` by a contributor in [[ref]]([ref])

## v2.13.2 (2026-04-17)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Fix `ValidationInfo.field_name` missing with `model_validate_json()` by a contributor in [[ref]]([ref])

## v2.13.1 (2026-04-15)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Fix `ValidationInfo.data` missing with `model_validate_json()` by a contributor in [[ref]]([ref])

## v2.13.0 (2026-04-13)

[GitHub release]([ref])

The highlights of the v2.13 release are available in the [blog post](https://pydantic.dev/articles/pydantic-v2-13-release).
Several minor changes (considered non-breaking changes according to our [versioning policy](https://pydantic.dev/docs/validation/2.13/get-started/version-policy/#pydantic-v2))
are also included in this release. Make sure to look into them before upgrading.

This release contains the updated `pydantic.v1` namespace, matching version 1.10.26 which includes support for Python 3.14.

### What's Changed

See the beta releases for all changes sinces 2.12.

#### New Features

* Allow default factories of private attributes to take validated model data by a contributor in [[ref]]([ref])

#### Changes

* Warn when serializing fixed length tuples with too few items by a contributor in [[ref]]([ref])

#### Fixes

* Change type of `Any` when synthesizing `_build_sources` for  `BaseSettings.__init__()` signature in the mypy plugin by a contributor in [[ref]]([ref])
* Fix model equality when using runtime `extra` configuration by a contributor in [[ref]]([ref])

#### Packaging

* Add zizmor for GitHub Actions workflow linting by a contributor in [[ref]]([ref])
* Update jiter to v0.14.0 to fix a segmentation fault on musl Linux by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])

## v2.13.0b3 (2026-03-31)

[GitHub release]([ref])

### What's Changed

#### New Features

* Add `ascii_only` option to `StringConstraints` by a contributor in [[ref]]([ref])
* Support `exclude_if` in computed fields by a contributor in [[ref]]([ref])
* Push down constraints in unions involving `MISSING` sentinel by a contributor in [[ref]]([ref])

#### Changes

* Track extra fields set after init in `model_fields_set` by a contributor in [[ref]]([ref])
* Do not include annotations that are not part of named tuple fields by a contributor in [[ref]]([ref])
* No longer fall back to trying all union members when the variant selected by discriminator fails to serialize by a contributor in [[ref]]([ref])

#### Fixes

* Support discriminator metadata outside union type alias by a contributor in [[ref]]([ref])
* Respect `extras_schema` when only `extra_fields_behavior` is set on the config in JSON Schema generation for typed dictionaries by a contributor in [[ref]]([ref])
* Ensure `__pydantic_private__` is set in `model_construct()` with user-defined `model_post_init()` by a contributor in [[ref]]([ref])
* Handle all schema generation errors in `InstanceOf` by a contributor in [[ref]]([ref])
* Allow dynamic models created with `create_model()` to be used as annotations in the Mypy plugin by a contributor in [[ref]]([ref])
* Check for `PlaceholderNode` in Mypy plugin by a contributor in [[ref]]([ref])
* Try other branches in smart union in case of omit errors by a contributor in [[ref]]([ref])
* Patch unset attributes with `MISSING` during model serialization with `exclude_unset` by a contributor in [[ref]]([ref])
* Ensure custom `__init__()` is called when using `model_validate_strings()` by a contributor in [[ref]]([ref])

#### Packaging

* Add riscv64 build target for manylinux by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.13.0b2 (2026-02-24)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Fix backported V1 namespace by a contributor in [[ref]]([ref])
* Allow any type form to be used in `validate_as()` by a contributor in [[ref]]([ref])
* Fix walrus operator precedence in `UrlConstraints.__get_pydantic_core_schema__()` by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.13.0b1 (2026-02-23)

[GitHub release]([ref])

This is the first beta release of the 2.13 version, mainly providing bug fixes and performance improvements
for validation and serialization.

Notable changes include:

* Add a new `polymorphic_serialization` option, solving issues with `serialize_as_any` introduced in 2.12.
* Latest V1.10.26 release under the `pydantic.v1` namespace. This version includes support for Python 3.14.
* The [`pydantic-core`](https://github.com/pydantic/pydantic-core/) repository was merged inside the main `pydantic` one.

### What's Changed

#### New Features

* Add `polymorphic_serialization` option by a contributor in [[ref]]([ref])
* Support Root models with `Literal` root types as discriminator field types by a contributor in [[ref]]([ref])

#### Changes

* Migrate `pydantic-core` CI by a contributor in [[ref]]([ref])
* Import `pydantic-core` into pydantic by a contributor in [[ref]]([ref])
* Backport V1 changes up to v1.10.26 by a contributor in [[ref]]([ref])
* Use the `complex()` constructor unconditionally when validating `complex` Python data by a contributor in [[ref]]([ref])
* Add support for three-tuple input for `Decimal` by a contributor in [[ref]]([ref])
* Align `@field_serializer` logic with `@field_validator` by a contributor in [[ref]]([ref])
* Make `PydanticUserError` a `RuntimeError` instead of a `TypeError` by a contributor in [[ref]]([ref])
* Remove redundant serialization attempts in nested unions by a contributor in [[ref]]([ref])
* Copy `root` value when making root model shallow copies by a contributor in [[ref]]([ref])
* Ensure deterministic JSON schema defaults by sorting sets by a contributor in [[ref]]([ref])

#### Performance

* Refactor `DecoratorInfos.build()` implementation by a contributor in [[ref]]([ref])
* Cache compiled regex in `pydantic-core` by a contributor in [[ref]]([ref])
* Optimize creation of `Literal` validators by a contributor in [[ref]]([ref])
* Optimize implementation of `LookupKey` by a contributor in [[ref]]([ref])
* Use python strings for field names by a contributor in [[ref]]([ref])
* Optimize datetime formatting code by a contributor in [[ref]]([ref])
* Validate JSON model data by iteration by a contributor in [[ref]]([ref])
* Optimize annotations evaluation of Pydantic models by a contributor in [[ref]]([ref])
* Optimize `FieldInfo._copy()` by a contributor in [[ref]]([ref])

#### Fixes

* Fix `FieldInfo` rebuilding when parameterizing generic models with an `Annotated` type by a contributor in [[ref]]([ref])
* Fix nested model schema deduplication in JSON schema generation by a contributor in [[ref]]([ref])
* Fix `InitVar` being ignored when using with the `pydantic.Field()` function by a contributor in [[ref]]([ref])
* Fix support for enums with `NamedTuple` as values by a contributor in [[ref]]([ref])
* Do not delete mock validator/serializer in `rebuild_dataclass()` by a contributor in [[ref]]([ref])
* Require test suite to pass with free threading, switch back to global generic types cache by a contributor in [[ref]]([ref])
* Refactor `__pydantic_extra__` annotation handling by a contributor in [[ref]]([ref])
* Do not add claim of UUID "safety" provision by a contributor in [[ref]]([ref])
* Use Python hash to perform lookup in tagged union serializer by a contributor in [[ref]]([ref])
* Do not emit serialization warning `MISSING` sentinel is present in a nested model by a contributor in [[ref]]([ref])
* Do not eagerly evaluate annotations in signature logic by a contributor in [[ref]]([ref])
* Fix serialization of typed dict unions when `exclude_none` is set by a contributor in [[ref]]([ref])
* Do not reuse prebuilt serializers/validators on rebuilds by a contributor in [[ref]]([ref])
* Fix type annotation of `field_definitions` in `create_model()` by a contributor in [[ref]]([ref])
* Fix incorrect dataclass constructor signature when overriding class `kw_only` with `Field()` by a contributor in [[ref]]([ref])
* Use `typing.Union` when replacing types under Python 3.14 by a contributor in [[ref]]([ref])
* Improve ImportString error when internal imports fail by a contributor in [[ref]]([ref])
* Fix serializing complex numbers with negative zero imaginary part by a contributor in [[ref]]([ref])
* Preserve custom docstrings on stdlib dataclasses in JSON schema by a contributor in [[ref]]([ref])

#### Packaging

* Bump Rust url dependency from 2.5.4 to 2.5.7 in `pydantic-core` by a contributor[bot] in [[ref]]([ref])
* Bump Rust minimum version to 1.88, use edition 2024 by a contributor and a contributor in [[ref]]([ref]) and [[ref]]([ref])
* Bump PyO3 to 0.28, jiter to 0.13 by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.12.5 (2025-11-26)

[GitHub release]([ref])

This is the fifth 2.12 patch release, addressing an issue with the `MISSING` sentinel and providing several documentation improvements.

The next 2.13 minor release will be published in a couple weeks, and will include a new *polymorphic serialization* feature addressing
the remaining unexpected changes to the *serialize as any* behavior.

* Fix pickle error when using `model_construct()` on a model with `MISSING` as a default value by a contributor in [[ref]]([ref]).
* Several updates to the documentation by a contributor.

## v2.12.4 (2025-11-05)

[GitHub release]([ref])

This is the fourth 2.12 patch release, fixing more regressions, and reverting a change in the `build()` method
of the [`AnyUrl` and Dsn types](https://pydantic.dev/docs/validation/latest/api/pydantic/networks/).

This patch release also fixes an issue with the serialization of IP address types, when `serialize_as_any` is used. The next patch release
will try to address the remaining issues with *serialize as any* behavior by introducing a new *polymorphic serialization* feature, that
should be used in most cases in place of *serialize as any*.

* Fix issue with forward references in parent `TypedDict` classes by a contributor in [[ref]]([ref]).

    This issue is only relevant on Python 3.14 and greater.

* Exclude fields with `exclude_if` from JSON Schema required fields by a contributor in [[ref]]([ref])
* Revert URL percent-encoding of credentials in the `build()` method
  of the [`AnyUrl` and Dsn types](https://pydantic.dev/docs/validation/latest/api/pydantic/networks/) by a contributor in
  [pydantic-core#1833]([ref]).

    This was initially considered as a bugfix, but caused regressions and as such was fully reverted. The next release will include
    an opt-in option to percent-encode components of the URL.

* Add type inference for IP address types by a contributor in [pydantic-core#1868]([ref]).

    The 2.12 changes to the `serialize_as_any` behavior made it so that IP address types could not properly serialize to JSON.

* Avoid getting default values from defaultdict by a contributor in [pydantic-core#1853]([ref]).

    This fixes a subtle regression in the validation behavior of the [`collections.defaultdict`](https://docs.python.org/3/library/collections.html#collections.defaultdict)
    type.

* Fix issue with field serializers on nested typed dictionaries by a contributor in [pydantic-core#1879]([ref]).
* Add more `pydantic-core` builds for the three-threaded version of Python 3.14 by a contributor in [pydantic-core#1864]([ref]).

## v2.12.3 (2025-10-17)

[GitHub release]([ref])

### What's Changed

This is the third 2.12 patch release, fixing issues related to the `FieldInfo` class, and reverting a change to the supported
[*after* model validator](https://pydantic.dev/docs/validation/latest/concepts/validators/#model-validators) function signatures.

* Raise a warning when an invalid after model validator function signature is raised by a contributor in [[ref]]([ref]).
  Starting in 2.12.0, using class methods for *after* model validators raised an error, but the error wasn't raised concistently. We decided
  to emit a deprecation warning instead.
* Add [`FieldInfo.asdict()`](https://pydantic.dev/docs/validation/latest/api/pydantic/fields/#pydantic.fields.FieldInfo.asdict) method, improve documentation around `FieldInfo` by a contributor in [[ref]]([ref]).
  This also add back support for mutations on `FieldInfo` classes, that are reused as `Annotated` metadata. **However**, note that this is still
  *not* a supported pattern. Instead, please refer to the [added example](https://pydantic.dev/docs/validation/latest/examples/dynamic_models/) in the documentation.

The [blog post](https://pydantic.dev/articles/pydantic-v2-12-release#changes) section on changes was also updated to document the changes related to `serialize_as_any`.

## v2.12.2 (2025-10-14)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Release a new `pydantic-core` version, as a corrupted CPython 3.10 `manylinux2014_aarch64` wheel got uploaded ([pydantic-core#1843]([ref])).
* Fix issue with recursive generic models with a parent model class by a contributor in [[ref]]([ref])

## v2.12.1 (2025-10-13)

[GitHub release]([ref])

### What's Changed

This is the first 2.12 patch release, addressing most (but not all yet) regressions from the initial 2.12.0 release.

#### Fixes

* Do not evaluate annotations when inspecting validators and serializers by a contributor in [[ref]]([ref])
* Make sure `None` is converted as `NoneType` in Python 3.14 by a contributor in [[ref]]([ref])
* Backport V1 runtime warning when using Python 3.14 by a contributor in [[ref]]([ref])
* Fix error message for invalid validator signatures by a contributor in [[ref]]([ref])
* Populate field name in `ValidationInfo` for validation of default value by a contributor in [pydantic-core#1826]([ref])
* Encode credentials in `MultiHostUrl` builder by a contributor in [pydantic-core#1829]([ref])
* Respect field serializers when using `serialize_as_any` serialization flag by a contributor in [pydantic-core#1829]([ref])
* Fix various `RootModel` serialization issues by a contributor in [pydantic-core#1836]([ref])

### New Contributors

* a contributor made their first contribution in [pydantic-core#1829]([ref])

## v2.12.0 (2025-10-07)

[GitHub release]([ref])

This is the final 2.12 release. It features the work of 20 external contributors and provides useful new features, along with initial Python 3.14 support.
Several minor changes (considered non-breaking changes according to our [versioning policy](https://pydantic.dev/docs/validation/2.12/get-started/version-policy/#pydantic-v2))
are also included in this release. Make sure to look into them before upgrading.

**Note that Pydantic V1 is not compatible with Python 3.14 and greater**.

### What's Changed

See the beta releases for all changes sinces 2.11.

#### New Features

* Add `extra` parameter to the validate functions by a contributor in [[ref]]([ref])
* Add `exclude_computed_fields` serialization option by a contributor in [[ref]]([ref])
* Add `preverse_empty_path` URL options by a contributor in [[ref]]([ref])
* Add `union_format` parameter to JSON Schema generation by a contributor in [[ref]]([ref])
* Add `__qualname__` parameter for `create_model` by a contributor in [[ref]]([ref])

#### Fixes

* Do not try to infer name from lambda definitions in pipelines API by a contributor in [[ref]]([ref])
* Use proper namespace for functions in `TypeAdapter` by a contributor in [[ref]]([ref])
* Use `Any` for context type annotation in `TypeAdapter` by a contributor in [[ref]]([ref])
* Expose `FieldInfo` in `pydantic.fields.__all__` by a contributor in [[ref]]([ref])
* Respect `validation_alias` in `@validate_call` by a contributor in [[ref]]([ref])
* Use `Any` as context annotation in plugin API by a contributor in [[ref]]([ref])
* Use proper `stacklevel` in warnings when possible by a contributor in [[ref]]([ref])

#### Packaging

* Update V1 copy to v1.10.24 by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.12.0b1 (2025-10-03)

[GitHub release]([ref])

This is the first beta release of the upcoming 2.12 release.

### What's Changed

#### New Features

* Add support for `exclude_if` at the field level by a contributor in [[ref]]([ref])
* Add `ValidateAs` annotation helper by a contributor in [[ref]]([ref])
* Add configuration options for validation and JSON serialization of temporal types by a contributor in [[ref]]([ref])
* Add support for PEP 728 by a contributor in [[ref]]([ref])
* Add field name in serialization error by a contributor in [pydantic-core#1799]([ref])
* Add option to preserve empty URL paths by a contributor in [pydantic-core#1789]([ref])

#### Changes

* Raise error if an incompatible `pydantic-core` version is installed by a contributor in [[ref]]([ref])
* Remove runtime warning for experimental features by a contributor in [[ref]]([ref])
* Warn if registering virtual subclasses on Pydantic models by a contributor in [[ref]]([ref])

#### Fixes

* Fix `__getattr__()` behavior on Pydantic models when a property raised an `AttributeError` and extra values are present by a contributor in [[ref]]([ref])
* Add test to prevent regression with Pydantic models used as annotated metadata by a contributor in [[ref]]([ref])
* Allow to use property setters on Pydantic dataclasses with `validate_assignment` set by a contributor in [[ref]]([ref])
* Fix mypy v2 plugin for upcoming mypy release by a contributor in [[ref]]([ref])
* Respect custom title in functions JSON Schema by a contributor in [[ref]]([ref])
* Fix `ImportString` JSON serialization for objects with a `name` attribute by a contributor in [[ref]]([ref])
* Do not error on fields overridden by methods in the mypy plugin by a contributor in [[ref]]([ref])

#### Packaging

* Bump `pydantic-core` to v2.40.1 by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.12.0a1 (2025-07-26)

[GitHub release]([ref])

This is the first alpha release of the upcoming 2.12 release, which adds initial support for Python 3.14.

### What's Changed

#### New Features

* Add `__pydantic_on_complete__()` hook that is called once model is fully ready to be used by a contributor in [[ref]]([ref])
* Add initial support for Python 3.14 by a contributor in [[ref]]([ref])
* Add regex patterns to JSON schema for `Decimal` type by a contributor in [[ref]]([ref])
* Add support for `doc` attribute on dataclass fields by a contributor in [[ref]]([ref])
* Add experimental `MISSING` sentinel by a contributor in [[ref]]([ref])

#### Changes

* Allow config and bases to be specified together in `create_model()` by a contributor in [[ref]]([ref])
* Move some field logic out of the `GenerateSchema` class by a contributor in [[ref]]([ref])
* Always make use of `inspect.getsourcelines()` for docstring extraction on Python 3.13 and greater by a contributor in [[ref]]([ref])
* Only support the latest Mypy version by a contributor in [[ref]]([ref])
* Do not implicitly convert after model validators to class methods by a contributor in [[ref]]([ref])
* Refactor `FieldInfo` creation implementation by a contributor in [[ref]]([ref])
* Make `Secret` covariant by a contributor in [[ref]]([ref])
* Emit warning when field-specific metadata is used in invalid contexts by a contributor in [[ref]]([ref])

#### Fixes

* Properly fetch plain serializer function when serializing default value in JSON Schema by a contributor in [[ref]]([ref])
* Remove generics cache workaround by a contributor in [[ref]]([ref])
* Remove coercion of decimal constraints by a contributor in [[ref]]([ref])
* Fix crash when expanding root type in the mypy plugin by a contributor in [[ref]]([ref])
* Only mark model as complete once all fields are complete by a contributor in [[ref]]([ref])
* Do not provide `field_name` in validator core schemas by a contributor in [[ref]]([ref])
* Fix issue with recursive generic models by a contributor in [[ref]]([ref])
* Fix qualified name comparison of private attributes during namespace inspection by a contributor in [[ref]]([ref])
* Make sure Pydantic dataclasses with slots and `validate_assignment` can be unpickled by a contributor in [[ref]]([ref])
* Traverse `function-before` schemas during schema gathering by a contributor in [[ref]]([ref])
* Fix check for stdlib dataclasses by a contributor in [[ref]]([ref])
* Check if `FieldInfo` is complete after applying type variable map by a contributor in [[ref]]([ref])
* Do not delete mock validator/serializer in `model_rebuild()` by a contributor in [[ref]]([ref])
* Rebuild dataclass fields before schema generation by a contributor in [[ref]]([ref])
* Always store the original field assignment on `FieldInfo` by a contributor in [[ref]]([ref])
* Do not use deprecated methods as default field values by a contributor in [[ref]]([ref])
* Allow callable discriminator to be applied on PEP 695 type aliases by a contributor in [[ref]]([ref])
* Suppress core schema generation warning when using `SkipValidation` by a contributor in [[ref]]([ref])
* Do not emit typechecking error for invalid `Field()` default with `validate_default` set to `True` by a contributor in [[ref]]([ref])
* Refactor logic to support Pydantic's `Field()` function in dataclasses by a contributor in [[ref]]([ref])

#### Packaging

* Update project metadata to use PEP 639 by a contributor in [[ref]]([ref])
* Bump `mkdocs-llmstxt` to v0.2.0 by a contributor in [[ref]]([ref])
* Bump `pydantic-core` to v2.35.1 by a contributor in [[ref]]([ref])
* Bump dawidd6/action-download-artifact from 10 to 11 by a contributor[bot] in [[ref]]([ref])
* Bump astral-sh/setup-uv from 5 to 6 by a contributor[bot] in [[ref]]([ref])
* Update mypy to 1.17.0 by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.11.10 (2025-10-04)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Backport v1.10.24 changes by a contributor

## v2.11.9 (2025-09-13)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Backport v1.10.23 changes by a contributor

## v2.11.8 (2025-09-13)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Fix mypy plugin for mypy 1.18 by a contributor in [[ref]]([ref])

## v2.11.7 (2025-06-14)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Copy `FieldInfo` instance if necessary during `FieldInfo` build by a contributor in [[ref]]([ref])

## v2.11.6 (2025-06-13)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Rebuild dataclass fields before schema generation by a contributor in [[ref]]([ref])
* Always store the original field assignment on `FieldInfo` by a contributor in [[ref]]([ref])

## v2.11.5 (2025-05-22)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Check if `FieldInfo` is complete after applying type variable map by a contributor in [[ref]]([ref])
* Do not delete mock validator/serializer in `model_rebuild()` by a contributor in [[ref]]([ref])
* Do not duplicate metadata on model rebuild by a contributor in [[ref]]([ref])

## v2.11.4 (2025-04-29)

[GitHub release]([ref])

### What's Changed

#### Changes

* Allow config and bases to be specified together in `create_model()` by a contributor in [[ref]]([ref]).
  This change was backported as it was previously possible (although not meant to be supported)
  to provide `model_config` as a field, which would make it possible to provide both configuration
  and bases.

#### Fixes

* Remove generics cache workaround by a contributor in [[ref]]([ref])
* Remove coercion of decimal constraints by a contributor in [[ref]]([ref])
* Fix crash when expanding root type in the mypy plugin by a contributor in [[ref]]([ref])
* Fix issue with recursive generic models by a contributor in [[ref]]([ref])
* Traverse `function-before` schemas during schema gathering by a contributor in [[ref]]([ref])

#### Packaging

* Bump `mkdocs-llmstxt` to v0.2.0 by a contributor in [[ref]]([ref])

## v2.11.3 (2025-04-08)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Preserve field description when rebuilding model fields by a contributor in [[ref]]([ref])

#### Packaging

* Update V1 copy to v1.10.21 by a contributor in [[ref]]([ref])

## v2.11.2 (2025-04-03)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Bump `pydantic-core` to v2.33.1 by a contributor in [[ref]]([ref])
* Make sure `__pydantic_private__` exists before setting private attributes by a contributor in [[ref]]([ref])
* Do not override `FieldInfo._complete` when using field from parent class by a contributor in [[ref]]([ref])
* Provide the available definitions when applying discriminated unions by a contributor in [[ref]]([ref])
* Do not expand root type in the mypy plugin for variables by a contributor in [[ref]]([ref])
* Mention the attribute name in model fields deprecation message by a contributor in [[ref]]([ref])
* Properly validate parameterized mappings by a contributor in [[ref]]([ref])

## v2.11.1 (2025-03-28)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Do not override `'definitions-ref'` schemas containing serialization schemas or metadata by a contributor in [[ref]]([ref])

## v2.11.0 (2025-03-27)

[GitHub release]([ref])

### What's Changed

Pydantic v2.11 is a version strongly focused on build time performance of Pydantic models (and core schema generation in general).
See the [blog post](https://pydantic.dev/articles/pydantic-v2-11-release) for more details.

#### New Features

* Add `encoded_string()` method to the URL types by a contributor in [[ref]]([ref])
* Add support for `defer_build` with `@validate_call` decorator by a contributor in [[ref]]([ref])
* Allow `@with_config` decorator to be used with keyword arguments by a contributor in [[ref]]([ref])
* Simplify customization of default value inclusion in JSON Schema generation by a contributor in [[ref]]([ref])
* Add `generate_arguments_schema()` function by a contributor in [[ref]]([ref])

#### Fixes

* Allow generic typed dictionaries to be used for unpacked variadic keyword parameters by a contributor in [[ref]]([ref])
* Fix runtime error when computing model string representation involving cached properties and self-referenced models by a contributor in [[ref]]([ref])
* Preserve other steps when using the ellipsis in the pipeline API by a contributor in [[ref]]([ref])
* Fix deferred discriminator application logic by a contributor in [[ref]]([ref])

#### Packaging

* Bump `pydantic-core` to v2.33.0 by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.11.0b2 (2025-03-17)

[GitHub release]([ref])

### What's Changed

#### New Features

* Add experimental support for free threading by a contributor in [[ref]]([ref])

#### Fixes

* Fix `NotRequired` qualifier not taken into account in stringified annotation by a contributor in [[ref]]([ref])

#### Packaging

* Bump `pydantic-core` to v2.32.0 by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])

## v2.11.0b1 (2025-03-06)

[GitHub release]([ref])

### What's Changed

#### New Features

* Support unsubstituted type variables with both a default and a bound or constraints by a contributor in [ref]
* Add a `default_factory_takes_validated_data` property to `FieldInfo` by a contributor in [ref]
* Raise a better error when a generic alias is used inside `type[]` by a contributor in [ref]
* Properly support PEP 695 generics syntax by a contributor in [ref]
* Properly support type variable defaults by a contributor in [ref]
* Add support for validating v6, v7, v8 UUIDs by a contributor in [ref]
* Improve alias configuration APIs by a contributor in [ref]

#### Changes

* Rework `create_model` field definitions format by a contributor in [ref]
* Raise a deprecation warning when a field is annotated as final with a default value by a contributor in [ref]
* Deprecate accessing `model_fields` and `model_computed_fields` on instances by a contributor in [ref]
* **Breaking Change:** Move core schema generation logic for path types inside the `GenerateSchema` class by a contributor in [ref]
* Remove Python 3.8 Support by a contributor in [ref]
* Optimize calls to `get_type_ref` by a contributor in [ref]
* Disable `pydantic-core` core schema validation by a contributor in [ref]

#### Performance

* Only evaluate `FieldInfo` annotations if required during schema building by a contributor in [ref]
* Improve `__setattr__` performance of Pydantic models by caching setter functions by a contributor in [ref]
* Improve annotation application performance by a contributor in [ref]
* Improve performance of `_typing_extra` module by a contributor in [ref]
* Refactor and optimize schema cleaning logic by a contributor in [ref]
* Create a single dictionary when creating a `CoreConfig` instance by a contributor in [ref]
* Bump `pydantic-core` and thus use `SchemaValidator` and `SchemaSerializer` caching by a contributor in [ref]
* Reuse cached core schemas for parametrized generic Pydantic models by a contributor in [ref]

#### Fixes

* Improve `TypeAdapter` instance repr by a contributor in [ref]
* Use the correct frame when instantiating a parametrized `TypeAdapter` by a contributor in [ref]
* Infer final fields with a default value as class variables in the mypy plugin by a contributor in [ref]
* Recursively unpack `Literal` values if using PEP 695 type aliases by a contributor in [ref]
* Override `__subclasscheck__` on `ModelMetaclass` to avoid memory leak and performance issues by a contributor in [ref]
* Remove unused `_extract_get_pydantic_json_schema()` parameter by a contributor in [ref]
* Improve discriminated union error message for invalid union variants by a contributor in [ref]
* Unpack PEP 695 type aliases if using the `Annotated` form by a contributor in [ref]
* Add missing stacklevel in `deprecated_instance_property` warning by a contributor in [ref]
* Copy `WithJsonSchema` schema to avoid sharing mutated data by a contributor in [ref]
* Do not cache parametrized models when in the process of parametrizing another model by a contributor in [ref]
* Add discriminated union related metadata entries to the `CoreMetadata` definition by a contributor in [ref]
* Consolidate schema definitions logic in the `_Definitions` class by a contributor in [ref]
* Support initializing root model fields with values of the `root` type in the mypy plugin by a contributor in [ref]
* Fix various issues with dataclasses and `use_attribute_docstrings` by a contributor in [ref]
* Only compute normalized decimal places if necessary in `decimal_places_validator` by a contributor in [ref]
* Add support for `validation_alias` in the mypy plugin by a contributor in [ref]
* Fix JSON Schema reference collection with `"examples"` keys by a contributor in [ref]
* Do not transform model serializer functions as class methods in the mypy plugin by a contributor in [ref]
* Simplify `GenerateJsonSchema.literal_schema()` implementation by a contributor in [ref]
* Add additional allowed schemes for `ClickHouseDsn` by a contributor in [ref]
* Coerce decimal constraints to `Decimal` instances by a contributor in [ref]
* Use the correct JSON Schema mode when handling function schemas by a contributor in [ref]
* Improve exception message when encountering recursion errors during type evaluation by a contributor in [ref]
* Always include `additionalProperties: True` for arbitrary dictionary schemas by a contributor in [ref]
* Expose `fallback` parameter in serialization methods by a contributor in [ref]
* Fix path serialization behavior by a contributor in [ref]
* Do not reuse validators and serializers during model rebuild by a contributor in [ref]
* Collect model fields when rebuilding a model by a contributor in [ref]
* Allow cached properties to be altered on frozen models by a contributor in [ref]
* Fix tuple serialization for `Sequence` types by a contributor in [ref]
* Fix: do not check for `__get_validators__` on classes where `__get_pydantic_core_schema__` is also defined by a contributor in [ref]
* Allow callable instances to be used as serializers by a contributor in [ref]
* Improve error thrown when overriding field with a property by a contributor in [ref]
* Fix JSON Schema generation with referenceable core schemas holding JSON metadata by a contributor in [ref]
* Support strict specification on union member types by a contributor in [ref]
* Implicitly set `validate_by_name` to `True` when `validate_by_alias` is `False` by a contributor in [ref]
* Change type of `Any` when synthesizing `BaseSettings.__init__` signature in the mypy plugin by a contributor in [ref]
* Support type variable defaults referencing other type variables by a contributor in [ref]
* Fix `ValueError` on year zero by a contributor in [ref]
* `dataclass` `InitVar` shouldn't be required on serialization by a contributor in [ref]

#### Packaging

* Add a `check_pydantic_core_version()` function by a contributor in [ref]
* Remove `greenlet` development dependency by a contributor in [ref]
* Use the `typing-inspection` library by a contributor in [ref]
* Bump `pydantic-core` to `v2.31.1` by a contributor in [ref]

## New Contributors

* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]
* a contributor made their first contribution in [ref]

## v2.11.0a2 (2025-02-10)

[GitHub release]([ref])

### What's Changed

Pydantic v2.11 is a version strongly focused on build time performance of Pydantic models (and core schema generation in general).
This is another early alpha release, meant to collect early feedback from users having issues with core schema builds.

#### Performance

* Create a single dictionary when creating a `CoreConfig` instance by a contributor in [[ref]]([ref])

#### Fixes

* Use the correct JSON Schema mode when handling function schemas by a contributor in [[ref]]([ref])
* Fix JSON Schema reference logic with `examples` keys by a contributor in [[ref]]([ref])
* Improve exception message when encountering recursion errors during type evaluation by a contributor in [[ref]]([ref])
* Always include `additionalProperties: True` for arbitrary dictionary schemas by a contributor in [[ref]]([ref])
* Expose `fallback` parameter in serialization methods by a contributor in [[ref]]([ref])
* Fix path serialization behavior by a contributor in [[ref]]([ref])

#### Packaging

* Bump `ruff` from 0.9.2 to 0.9.5 by a contributor in [[ref]]([ref])
* Bump `pydantic-core` to v2.29.0 by a contributor in [[ref]]([ref])
* Use locally-built rust with symbols & pgo by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.11.0a1 (2025-01-30)

[GitHub release]([ref])

### What's Changed

Pydantic v2.11 is a version strongly focused on build time performance of Pydantic models (and core schema generation in general).
This is an early alpha release, meant to collect early feedback from users having issues with core schema builds.

#### New Features

* Support unsubstituted type variables with both a default and a bound or constraints by a contributor in [[ref]]([ref])
* Add a `default_factory_takes_validated_data` property to `FieldInfo` by a contributor in [[ref]]([ref])
* Raise a better error when a generic alias is used inside `type[]` by a contributor in [[ref]]([ref])
* Properly support PEP 695 generics syntax by a contributor in [[ref]]([ref])
* Properly support type variable defaults by a contributor in [[ref]]([ref])

#### Changes

* Rework `create_model` field definitions format by a contributor in [[ref]]([ref])
* Raise a deprecation warning when a field is annotated as final with a default value by a contributor in [[ref]]([ref])
* Deprecate accessing `model_fields` and `model_computed_fields` on instances by a contributor in [[ref]]([ref])
* Move core schema generation logic for path types inside the `GenerateSchema` class by a contributor in [[ref]]([ref])
* Move `deque` schema gen to `GenerateSchema` class by a contributor in [[ref]]([ref])
* Move `Mapping` schema gen to `GenerateSchema` to complete removal of `prepare_annotations_for_known_type` workaround by a contributor in [[ref]]([ref])
* Remove Python 3.8 Support by a contributor in [[ref]]([ref])
* Disable `pydantic-core` core schema validation by a contributor in [[ref]]([ref])

#### Performance

* Only evaluate `FieldInfo` annotations if required during schema building by a contributor in [[ref]]([ref])
* Optimize calls to `get_type_ref` by a contributor in [[ref]]([ref])
* Improve `__setattr__` performance of Pydantic models by caching setter functions by a contributor in [[ref]]([ref])
* Improve annotation application performance by a contributor in [[ref]]([ref])
* Improve performance of `_typing_extra` module by a contributor in [[ref]]([ref])
* Refactor and optimize schema cleaning logic by a contributor and a contributor in [[ref]]([ref])

#### Fixes

* Add validation tests for `_internal/_validators.py` by a contributor in [[ref]]([ref])
* Improve `TypeAdapter` instance repr by a contributor in [[ref]]([ref])
* Revert "ci: use locally built pydantic-core with debug symbols by a contributor in [[ref]]([ref])
* Re-enable all FastAPI tests by a contributor in [[ref]]([ref])
* Fix typo in HISTORY.md. by a contributor in [[ref]]([ref])
* Infer final fields with a default value as class variables in the mypy plugin by a contributor in [[ref]]([ref])
* Recursively unpack `Literal` values if using PEP 695 type aliases by a contributor in [[ref]]([ref])
* Override `__subclasscheck__` on `ModelMetaclass` to avoid memory leak and performance issues by a contributor in [[ref]]([ref])
* Remove unused `_extract_get_pydantic_json_schema()` parameter by a contributor in [[ref]]([ref])
* Add FastAPI and SQLModel to third-party tests by a contributor in [[ref]]([ref])
* Fix conditional expressions syntax for third-party tests by a contributor in [[ref]]([ref])
* Move FastAPI tests to third-party workflow by a contributor in [[ref]]([ref])
* Improve discriminated union error message for invalid union variants by a contributor in [[ref]]([ref])
* Unpack PEP 695 type aliases if using the `Annotated` form by a contributor in [[ref]]([ref])
* Include `openapi-python-client` check in issue creation for third-party failures, use `main` branch by a contributor in [[ref]]([ref])
* Add pandera third-party tests by a contributor in [[ref]]([ref])
* Add ODMantic third-party tests by a contributor in [[ref]]([ref])
* Add missing stacklevel in `deprecated_instance_property` warning by a contributor in [[ref]]([ref])
* Copy `WithJsonSchema` schema to avoid sharing mutated data by a contributor in [[ref]]([ref])
* Do not cache parametrized models when in the process of parametrizing another model by a contributor in [[ref]]([ref])
* Re-enable Beanie third-party tests by a contributor in [[ref]]([ref])
* Add discriminated union related metadata entries to the `CoreMetadata` definition by a contributor in [[ref]]([ref])
* Consolidate schema definitions logic in the `_Definitions` class by a contributor in [[ref]]([ref])
* Support initializing root model fields with values of the `root` type in the mypy plugin by a contributor in [[ref]]([ref])
* Fix various issues with dataclasses and `use_attribute_docstrings` by a contributor in [[ref]]([ref])
* Only compute normalized decimal places if necessary in `decimal_places_validator` by a contributor in [[ref]]([ref])
* Fix two misplaced sentences in validation errors documentation by a contributor in [[ref]]([ref])
* Fix mkdocstrings inventory example in documentation by a contributor in [[ref]]([ref])
* Add support for `validation_alias` in the mypy plugin by a contributor in [[ref]]([ref])
* Do not transform model serializer functions as class methods in the mypy plugin by a contributor in [[ref]]([ref])
* Simplify `GenerateJsonSchema.literal_schema()` implementation by a contributor in [[ref]]([ref])
* Add additional allowed schemes for `ClickHouseDsn` by a contributor in [[ref]]([ref])
* Coerce decimal constraints to `Decimal` instances by a contributor in [[ref]]([ref])
* Fix `ValueError` on year zero by a contributor in [pydantic-core#1583]([ref])

#### Packaging

* Bump dawidd6/action-download-artifact from 6 to 7 by a contributor in [[ref]]([ref])
* Re-enable memray related tests on Python 3.12+ by a contributor in [[ref]]([ref])
* Bump astral-sh/setup-uv to 5 by a contributor in [[ref]]([ref])
* Bump `ruff` to v0.9.0 by a contributor in [[ref]]([ref])
* Regular `uv.lock` deps update by a contributor in [[ref]]([ref])
* Add a `check_pydantic_core_version()` function by a contributor in [[ref]]([ref])
* Remove `greenlet` development dependency by a contributor in [[ref]]([ref])
* Bump `pydantic-core` to v2.28.0 by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.10.6 (2025-01-23)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Fix JSON Schema reference collection with `'examples'` keys by a contributor in [[ref]]([ref])
* Fix url python serialization by a contributor in [[ref]]([ref])

## v2.10.5 (2025-01-08)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Remove custom MRO implementation of Pydantic models by a contributor in [[ref]]([ref])
* Fix URL serialization for unions by a contributor in [[ref]]([ref])

## v2.10.4 (2024-12-18)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Fix for comparison of `AnyUrl` objects by a contributor in [[ref]]([ref])
* Properly fetch PEP 695 type params for functions, do not fetch annotations from signature by a contributor in [[ref]]([ref])
* Include JSON Schema input core schema in function schemas by a contributor in [[ref]]([ref])
* Add `len` to `_BaseUrl` to avoid TypeError by a contributor in [[ref]]([ref])
* Make sure the type reference is removed from the seen references by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

#### Packaging

* Bump `pydantic-core` to v2.27.2 by a contributor in [[ref]]([ref])

## v2.10.3 (2024-12-03)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Set fields when `defer_build` is set on Pydantic dataclasses by a contributor in [[ref]]([ref])
* Do not resolve the JSON Schema reference for `dict` core schema keys by a contributor in [[ref]]([ref])
* Use the globals of the function when evaluating the return type for `PlainSerializer` and `WrapSerializer` functions by a contributor in [[ref]]([ref])
* Fix host required enforcement for urls to be compatible with v2.9 behavior by a contributor in [[ref]]([ref])
* Add a `default_factory_takes_validated_data` property to `FieldInfo` by a contributor in [[ref]]([ref])
* Fix url json schema in `serialization` mode by a contributor in [[ref]]([ref])

## v2.10.2 (2024-11-25)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Only evaluate FieldInfo annotations if required during schema building by a contributor in [[ref]]([ref])
* Do not evaluate annotations for private fields by a contributor in [[ref]]([ref])
* Support serialization as any for `Secret` types and `Url` types by a contributor in [[ref]]([ref])
* Fix type hint of `Field.default` to be compatible with Python 3.8 and 3.9 by a contributor in [[ref]]([ref])
* Add hashing support for URL types by a contributor in [[ref]]([ref])
* Hide `BaseModel.__replace__` definition from type checkers by a contributor in [[ref]]([ref])

## v2.10.1 (2024-11-21)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Use the correct frame when instantiating a parametrized `TypeAdapter` by a contributor in [[ref]]([ref])
* Relax check for validated data in `default_factory` utils by a contributor in [[ref]]([ref])
* Fix type checking issue with `model_fields` and `model_computed_fields` by a contributor in [[ref]]([ref])
* Use the parent configuration during schema generation for stdlib `dataclass`es by a contributor in [[ref]]([ref])
* Use the `globals` of the function when evaluating the return type of serializers and `computed_field`s by a contributor in [[ref]]([ref])
* Fix URL constraint application by a contributor in [[ref]]([ref])
* Fix URL equality with different validation methods by a contributor in [[ref]]([ref])
* Fix JSON schema title when specified as `''` by a contributor in [[ref]]([ref])
* Fix `python` mode serialization for `complex` inference by a contributor in [pydantic-core#1549]([ref])

#### Packaging

* Bump `pydantic-core` version to `v2.27.1` by a contributor in [[ref]]([ref])

### New Contributors

## v2.10.0 (2024-11-20)

The code released in v2.10.0 is practically identical to that of v2.10.0b2.

[GitHub release]([ref])

See the [v2.10 release blog post](https://pydantic.dev/articles/pydantic-v2-10-release) for the highlights!

### What's Changed

#### New Features

* Support `fractions.Fraction` by a contributor in [[ref]]([ref])
* Support `Hashable` for json validation by a contributor in [[ref]]([ref])
* Add a `SocketPath` type for `linux` systems by a contributor in [[ref]]([ref])
* Allow arbitrary refs in JSON schema `examples` by a contributor in [[ref]]([ref])
* Support `defer_build` for Pydantic dataclasses by a contributor in [[ref]]([ref])
* Adding v1 / v2 incompatibility warning for nested v1 model by a contributor in [[ref]]([ref])
* Add support for unpacked `TypedDict` to type hint variadic keyword arguments with `@validate_call` by a contributor in [[ref]]([ref])
* Support compiled patterns in `protected_namespaces` by a contributor in [[ref]]([ref])
* Add support for `propertyNames` in JSON schema by a contributor in [[ref]]([ref])
* Adding `__replace__` protocol for Python 3.13+ support by a contributor in [[ref]]([ref])
* Expose public `sort` method for JSON schema generation by a contributor in [[ref]]([ref])
* Add runtime validation of `@validate_call` callable argument by a contributor in [[ref]]([ref])
* Add `experimental_allow_partial` support by a contributor in [[ref]]([ref])
* Support default factories taking validated data as an argument by a contributor in [[ref]]([ref])
* Allow subclassing `ValidationError` and `PydanticCustomError` by a contributor in [[ref]]([ref])
* Add `trailing-strings` support to `experimental_allow_partial` by a contributor in [[ref]]([ref])
* Add `rebuild()` method for `TypeAdapter` and simplify `defer_build` patterns by a contributor in [[ref]]([ref])
* Improve `TypeAdapter` instance repr by a contributor in [[ref]]([ref])

#### Changes

* Don't allow customization of `SchemaGenerator` until interface is more stable by a contributor in [[ref]]([ref])
* Cleanly `defer_build` on `TypeAdapters`, removing experimental flag by a contributor in [[ref]]([ref])
* Fix `mro` of generic subclass  by a contributor in [[ref]]([ref])
* Strip whitespaces on JSON Schema title generation by a contributor in [[ref]]([ref])
* Use `b64decode` and `b64encode` for `Base64Bytes` type by a contributor in [[ref]]([ref])
* Relax protected namespace config default by a contributor in [[ref]]([ref])
* Revalidate parametrized generics if instance's origin is subclass of OG class by a contributor in [[ref]]([ref])
* Warn if configuration is specified on the `@dataclass` decorator and with the `__pydantic_config__` attribute by a contributor in [[ref]]([ref])
* Recommend against using `Ellipsis` (...) with `Field` by a contributor in [[ref]]([ref])
* Migrate to subclassing instead of annotated approach for pydantic url types by a contributor in [[ref]]([ref])
* Change JSON schema generation of `Literal`s and `Enums` by a contributor in [[ref]]([ref])
* Simplify unions involving `Any` or `Never` when replacing type variables by a contributor in [[ref]]([ref])
* Do not require padding when decoding `base64` bytes by a contributor in [[ref]]([ref])
* Support dates all the way to 1BC by a contributor in [[ref]]([ref])

#### Performance

* Schema cleaning: skip unnecessary copies during schema walking by a contributor in [[ref]]([ref])
* Refactor namespace logic for annotations evaluation by a contributor in [[ref]]([ref])
* Improve email regexp on edge cases by a contributor in [[ref]]([ref])
* `CoreMetadata` refactor with an emphasis on documentation, schema build time performance, and reducing complexity by a contributor in [[ref]]([ref])

#### Packaging

* Bump `pydantic-core` to `v2.27.0` by a contributor in [[ref]]([ref])
* Replaced pdm with uv by a contributor in [[ref]]([ref])

#### Fixes

* Remove guarding check on `computed_field` with `field_serializer` by a contributor in [[ref]]([ref])
* Fix `Predicate` issue in `v2.9.0` by a contributor in [[ref]]([ref])
* Fixing `annotated-types` bound by a contributor in [[ref]]([ref])
* Turn `tzdata` install requirement into optional `timezone` dependency by a contributor in [[ref]]([ref])
* Use correct types namespace when building `namedtuple` core schemas by a contributor in [[ref]]([ref])
* Fix evaluation of stringified annotations during namespace inspection by a contributor in [[ref]]([ref])
* Fix `IncEx` type alias definition by a contributor in [[ref]]([ref])
* Do not error when trying to evaluate annotations of private attributes by a contributor in [[ref]]([ref])
* Fix nested type statement by a contributor in [[ref]]([ref])
* Improve typing of `ModelMetaclass.mro` by a contributor in [[ref]]([ref])
* Fix class access of deprecated `computed_field`s by a contributor in [[ref]]([ref])
* Make sure `inspect.iscoroutinefunction` works on coroutines decorated with `@validate_call` by a contributor in [[ref]]([ref])
* Fix `NameError` when using `validate_call` with PEP 695 on a class by a contributor in [[ref]]([ref])
* Fix `ZoneInfo` with various invalid types by a contributor in [[ref]]([ref])
* Fix `PydanticUserError` on empty `model_config` with annotations by a contributor in [[ref]]([ref])
* Fix variance issue in `_IncEx` type alias, only allow `True` by a contributor in [[ref]]([ref])
* Fix serialization schema generation when using `PlainValidator` by a contributor in [[ref]]([ref])
* Fix schema generation error when serialization schema holds references by a contributor in [[ref]]([ref])
* Inline references if possible when generating schema for `json_schema_input_type` by a contributor in [[ref]]([ref])
* Fix recursive arguments in `Representation` by a contributor in [[ref]]([ref])
* Fix representation for builtin function types by a contributor in [[ref]]([ref])
* Add python validators for decimal constraints (`max_digits` and `decimal_places`) by a contributor in [[ref]]([ref])
* Only fetch `__pydantic_core_schema__` from the current class during schema generation by a contributor in [[ref]]([ref])
* Fix `stacklevel` on deprecation warnings for `BaseModel` by a contributor in [[ref]]([ref])
* Fix warning `stacklevel` in `BaseModel.__init__` by a contributor in [[ref]]([ref])
* Improve error handling for in-evaluable refs for discriminator application by a contributor in [[ref]]([ref])
* Change the signature of `ConfigWrapper.core_config` to take the title directly by a contributor in [[ref]]([ref])
* Do not use the previous config from the stack for dataclasses without config by a contributor in [[ref]]([ref])
* Fix serialization for IP types with `mode='python'` by a contributor in [[ref]]([ref])
* Support constraint application for `Base64Etc` types by a contributor in [[ref]]([ref])
* Fix `validate_call` ignoring `Field` in `Annotated` by a contributor in [[ref]]([ref])
* Raise an error when `Self` is invalid by a contributor in [[ref]]([ref])
* Using `core_schema.InvalidSchema` instead of metadata injection + checks by a contributor in [[ref]]([ref])
* Tweak type alias logic by a contributor in [[ref]]([ref])
* Support usage of `type` with `typing.Self` and type aliases by a contributor in [[ref]]([ref])
* Use overloads for `Field` and `PrivateAttr` functions by a contributor in [[ref]]([ref])
* Clean up the `mypy` plugin implementation by a contributor in [[ref]]([ref])
* Properly check for `typing_extensions` variant of `TypeAliasType` by a contributor in [[ref]]([ref])
* Allow any mapping in `BaseModel.model_copy()` by a contributor in [[ref]]([ref])
* Fix `isinstance` behavior for urls by a contributor in [[ref]]([ref])
* Ensure `cached_property` can be set on Pydantic models by a contributor in [[ref]]([ref])
* Fix equality checks for primitives in literals by a contributor in [[ref]]([ref])
* Properly enforce `host_required` for URLs by a contributor in [[ref]]([ref])
* Fix when `coerce_numbers_to_str` enabled and string has invalid Unicode character by a contributor in [[ref]]([ref])
* Fix serializing `complex` values in `Enum`s by a contributor in [[ref]]([ref])
* Refactor `_typing_extra` module by a contributor in [[ref]]([ref])
* Support intuitive equality for urls by a contributor in [[ref]]([ref])
* Add `bytearray` to `TypeAdapter.validate_json` signature by a contributor in [[ref]]([ref])
* Ensure class access of method descriptors is performed when used as a default with `Field` by a contributor in [[ref]]([ref])
* Fix circular import with `validate_call` by a contributor in [[ref]]([ref])
* Fix error when using type aliases referencing other type aliases by a contributor in [[ref]]([ref])
* Fix `IncEx` type alias to be compatible with mypy by a contributor in [[ref]]([ref])
* Make `__signature__` a lazy property, do not deepcopy defaults by a contributor in [[ref]]([ref])
* Make `__signature__` lazy for dataclasses, too by a contributor in [[ref]]([ref])
* Subclass all single host url classes from `AnyUrl` to preserve behavior from v2.9 by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.10.0b2 (2024-11-13)

Pre-release, see [the GitHub release]([ref]) for details.

## v2.10.0b1 (2024-11-06)

Pre-release, see [the GitHub release]([ref]) for details.

<!-- package description limit -->

## v2.9.2 (2024-09-17)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Do not error when trying to evaluate annotations of private attributes by a contributor in [[ref]]([ref])
* Adding notes on designing sound `Callable` discriminators by a contributor in [[ref]]([ref])
* Fix serialization schema generation when using `PlainValidator` by a contributor in [[ref]]([ref])
* Fix `Union` serialization warnings by a contributor in [[ref]]([ref])
* Fix variance issue in `_IncEx` type alias, only allow `True` by a contributor in [[ref]]([ref])
* Fix `ZoneInfo` validation with various invalid types by a contributor in [[ref]]([ref])

## v2.9.1 (2024-09-09)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Fix Predicate issue in v2.9.0 by a contributor in [[ref]]([ref])
* Fixing `annotated-types` bound to `>=0.6.0` by a contributor in [[ref]]([ref])
* Turn `tzdata` install requirement into optional `timezone` dependency by a contributor in [[ref]]([ref])
* Fix `IncExc` type alias definition by a contributor in [[ref]]([ref])
* Use correct types namespace when building namedtuple core schemas by a contributor in [[ref]]([ref])
* Fix evaluation of stringified annotations during namespace inspection by a contributor in [[ref]]([ref])
* Fix tagged union serialization with alias generators by a contributor in [[ref]]([ref])

## v2.9.0 (2024-09-05)

[GitHub release]([ref])

The code released in v2.9.0 is practically identical to that of v2.9.0b2.

### What's Changed

#### New Features

* Add support for `ZoneInfo` by a contributor in [[ref]]([ref])
* Add `Config.val_json_bytes` by a contributor in [[ref]]([ref])
* Add DSN for Snowflake by a contributor in [[ref]]([ref])
* Support `complex` number by a contributor in [[ref]]([ref])
* Add support for `annotated_types.Not` by a contributor in [[ref]]([ref])
* Allow `WithJsonSchema` to inject `$ref`s w/ `http` or `https` links by a contributor in [[ref]]([ref])
* Allow validators to customize validation JSON schema by a contributor in [[ref]]([ref])
* Support parametrized `PathLike` types by a contributor in [[ref]]([ref])
* Add tagged union serializer that attempts to use `str` or `callable` discriminators to select the correct serializer by a contributor in in [[ref]]([ref])

#### Changes

* Breaking Change: Merge `dict` type `json_schema_extra` by a contributor in [[ref]]([ref])
    * For more info (how to replicate old behavior) on this change, see [here](https://pydantic.dev/docs/validation/dev/concepts/json_schema/#merging-json_schema_extra)
* Refactor annotation injection for known (often generic) types by a contributor in [[ref]]([ref])
* Move annotation compatibility errors to validation phase by a contributor in [[ref]]([ref])
* Improve runtime errors for string constraints like `pattern` for incompatible types by a contributor in [[ref]]([ref])
* Remove `'allOf'` JSON schema workarounds by a contributor in [[ref]]([ref])
* Remove `typed_dict_cls` data from `CoreMetadata` by a contributor in [[ref]]([ref])
* Deprecate passing a dict to the `Examples` class by a contributor in [[ref]]([ref])
* Remove `initial_metadata` from internal metadata construct by a contributor in [[ref]]([ref])
* Use `re.Pattern.search` instead of `re.Pattern.match` for consistency with `rust` behavior by a contributor in [[ref]]([ref])
* Show value of wrongly typed data in `pydantic-core` serialization warning by a contributor in [[ref]]([ref])
* Breaking Change: in `pydantic-core`, change `metadata` type hint in core schemas from `Any` -> `Dict[str, Any] | None` by a contributor in [[ref]]([ref])
* Raise helpful warning when `self` isn't returned from model validator by a contributor in [[ref]]([ref])

#### Performance

* Initial start at improving import times for modules, using caching primarily by a contributor in [[ref]]([ref])
* Using cached internal import for `BaseModel` by a contributor in [[ref]]([ref])
* Simplify internal generics logic - remove generator overhead by a contributor in [[ref]]([ref])
* Remove default module globals from types namespace by a contributor in [[ref]]([ref])
* Performance boost: skip caching parent namespaces in most cases by a contributor in [[ref]]([ref])
* Update ns stack with already copied ns by a contributor in [[ref]]([ref])

##### Minor Internal Improvements

* ⚡️ Speed up `multiple_of_validator()` by 31% in `pydantic/_internal/_validators.py` by a contributor in [[ref]]([ref])
* ⚡️ Speed up `ModelPrivateAttr.__set_name__()` by 18% in `pydantic/fields.py` by a contributor in [[ref]]([ref])
* ⚡️ Speed up `dataclass()` by 7% in `pydantic/dataclasses.py` by a contributor in [[ref]]([ref])
* ⚡️ Speed up function `_field_name_for_signature` by 37% in `pydantic/_internal/_signature.py` by a contributor in [[ref]]([ref])
* ⚡️ Speed up method `GenerateSchema._unpack_refs_defs` by 26% in `pydantic/_internal/_generate_schema.py` by a contributor in [[ref]]([ref])
* ⚡️ Speed up function `apply_each_item_validators` by 100% in `pydantic/_internal/_generate_schema.py` by a contributor in [[ref]]([ref])
* ⚡️ Speed up method `ConfigWrapper.core_config` by 28% in `pydantic/_internal/_config.py` by a contributor in [[ref]]([ref])

#### Fixes

* Respect `use_enum_values` on `Literal` types by a contributor in [[ref]]([ref])
* Prevent type error for exotic `BaseModel/RootModel` inheritance by a contributor in [[ref]]([ref])
* Fix typing issue with field_validator-decorated methods by a contributor in [[ref]]([ref])
* Replace `str` type annotation with `Any` in validator factories in documentation on validators by a contributor in [[ref]]([ref])
* Fix `ComputedFieldInfo.wrapped_property` pointer when a property setter is assigned by a contributor in [[ref]]([ref])
* Fix recursive typing of `main.IncEnx` by a contributor in [[ref]]([ref])
* Allow usage of `type[Annotated[...]]` by a contributor in [[ref]]([ref])
* `mypy` plugin: handle frozen fields on a per-field basis by a contributor in [[ref]]([ref])
* Fix typo in `invalid-annotated-type` error code by a contributor in [[ref]]([ref])
* Simplify schema generation for `uuid`, `url`, and `ip` types by a contributor in [[ref]]([ref])
* Move `date` schemas to `_generate_schema.py` by a contributor in [[ref]]([ref])
* Move `decimal.Decimal` validation to `_generate_schema.py` by a contributor in [[ref]]([ref])
* Simplify IP address schema in `_std_types_schema.py` by a contributor in [[ref]]([ref])
* Fix type annotations for some potentially generic `GenerateSchema.match_type` options by a contributor in [[ref]]([ref])
* Add class name to "has conflict" warnings by a contributor in [[ref]]([ref])
* Fix `dataclass` ignoring `default_factory` passed in Annotated by a contributor in [[ref]]([ref])
* Fix `Sequence` ignoring `discriminator` by a contributor in [[ref]]([ref])
* Fix typing for `IPvAnyAddress` and `IPvAnyInterface` by a contributor in [[ref]]([ref])
* Fix false positives on v1 models in `mypy` plugin for `from_orm` check requiring from_attributes=True config by a contributor in [[ref]]([ref])
* Apply `strict=True` to `__init__` in `mypy` plugin by a contributor in [[ref]]([ref])
* Refactor application of `deque` annotations by a contributor in [[ref]]([ref])
* Raise a better user error when failing to evaluate a forward reference by a contributor in [[ref]]([ref])
* Fix evaluation of `__pydantic_extra__` annotation in specific circumstances by a contributor in [[ref]]([ref])
* Fix `frozen` enforcement for `dataclasses` by a contributor in [[ref]]([ref])
* Remove logic to handle unused `__get_pydantic_core_schema__` signature by a contributor in [[ref]]([ref])
* Use `is_annotated` consistently by a contributor in [[ref]]([ref])
* Fix `PydanticDeprecatedSince26` typo by a contributor in [[ref]]([ref])
* Improve `pyright` tests, refactor model decorators signatures by a contributor in [[ref]]([ref])
* Fix `ip` serialization logic by a contributor in [[ref]]([ref])
* Warn when frozen defined twice for `dataclasses` by a contributor in [[ref]]([ref])
* Do not compute JSON Schema default when plain serializers are used with `when_used` set to `'json-unless-none'` and the default value is `None` by a contributor in [[ref]]([ref])
* Fix `ImportString` special cases by a contributor in [[ref]]([ref])
* Blacklist default globals to support exotic user code with `__` prefixed annotations by a contributor in [[ref]]([ref])
* Handle `nullable` schemas with `serialization` schema available during JSON Schema generation by a contributor in [[ref]]([ref])
* Reorganize `BaseModel` annotations by a contributor in [[ref]]([ref])
* Fix core schema simplification when serialization schemas are involved in specific scenarios by a contributor in [[ref]]([ref])
* Add support for stringified annotations when using `PrivateAttr` with `Annotated` by a contributor in [[ref]]([ref])
* Fix JSON Schema `number` type for literal and enum schemas by a contributor in [[ref]]([ref])
* Fix JSON Schema generation of fields with plain validators in serialization mode by a contributor in [[ref]]([ref])
* Fix invalid JSON Schemas being generated for functions in certain scenarios by a contributor in [[ref]]([ref])
* Make sure generated JSON Schemas are valid in tests by a contributor in [[ref]]([ref])
* Fix key error with custom serializer by a contributor in [[ref]]([ref])
* Add 'wss' for allowed schemes in NatsDsn by a contributor in [[ref]]([ref])
* Fix `Mapping` and `MutableMapping` annotations to use mapping schema instead of dict schema by a contributor in [[ref]]([ref])
* Fix JSON Schema generation for constrained dates by a contributor in [[ref]]([ref])
* Fix discriminated union bug regression when using enums by a contributor in [[ref]]([ref])
* Fix `field_serializer` with computed field when using `*` by a contributor in [[ref]]([ref])
* Try each option in `Union` serializer before inference by a contributor in [[ref]]([ref])
* Fix `float` serialization behavior in `strict` mode by a contributor in [[ref]]([ref])
* Introduce `exactness` into Decimal validation logic to improve union validation behavior by a contributor in in [[ref]]([ref])
* Fix new warnings assertions to use `pytest.warns()` by a contributor in [[ref]]([ref])
* Fix a crash when cleaning the namespace in `ModelMetaclass` by a contributor in [[ref]]([ref])
* Fix parent namespace issue with model rebuilds by a contributor in [[ref]]([ref])
* Remove defaults filter for namespace by a contributor in [[ref]]([ref])
* Use identity instead of equality after validating model in `__init__` by a contributor in [[ref]]([ref])
* Support `BigInt` serialization for `int` subclasses by a contributor in [[ref]]([ref])
* Support signature for wrap validators without `info` by a contributor in [[ref]]([ref])
* Ensure `__pydantic_complete__` is set when rebuilding `dataclasses` by a contributor in [[ref]]([ref])
* Respect `schema_generator` config value in `TypeAdapter` by a contributor in [[ref]]([ref])

#### Packaging

* Bump `ruff` to `v0.5.0` and `pyright` to `v1.1.369` by a contributor in [[ref]]([ref])
* Bump `pydantic-extra-types` to `v2.9.0` by a contributor in [[ref]]([ref])
* Support compatibility with `pdm v2.18.1` by a contributor in [[ref]]([ref])
* Bump `v1` version stub to `v1.10.18` by a contributor in [[ref]]([ref])
* Bump `pydantic-core` to `v2.23.2` by a contributor in [[ref]]([ref])

### New Contributors

#### `pydantic`

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

#### `pydantic-core`

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.9.0b2 (2024-08-30)

Pre-release, see [the GitHub release]([ref]) for details.

## v2.9.0b1 (2024-08-26)

Pre-release, see [the GitHub release]([ref]) for details.

## v2.8.2 (2024-07-03)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Fix issue with assertion caused by pluggable schema validator by a contributor in [[ref]]([ref])

## v2.8.1 (2024-07-03)

[GitHub release]([ref])

### What's Changed

#### Packaging

* Bump `ruff` to `v0.5.0` and `pyright` to `v1.1.369` by a contributor in [[ref]]([ref])
* Bump `pydantic-core` to `v2.20.1`, `pydantic-extra-types` to `v2.9.0` by a contributor in [[ref]]([ref])

#### Fixes

* Fix breaking change in `to_snake` from v2.7 -> v2.8 by a contributor in [[ref]]([ref])
* Fix list constraint json schema application by a contributor in [[ref]]([ref])
* Support time duration more than 23 by a contributor in [[ref]]([ref])
* Fix millisecond fraction being handled with the wrong scale by a contributor in [[ref]]([ref])
* Handle negative fractional durations correctly by a contributor in [[ref]]([ref])

## v2.8.0 (2024-07-01)

[GitHub release]([ref])

The code released in v2.8.0 is functionally identical to that of v2.8.0b1.

### What's Changed

#### Packaging

* Update citation version automatically with new releases by a contributor in [[ref]]([ref])
* Bump pyright to `v1.1.367` and add type checking tests for pipeline API by a contributor in [[ref]]([ref])
* Update `pydantic.v1` stub to `v1.10.17` by a contributor in [[ref]]([ref])
* General package updates to prep for `v2.8.0b1` by a contributor in [[ref]]([ref])
* Bump `pydantic-core` to `v2.20.0` by a contributor in [[ref]]([ref])
* Add support for Python 3.13 by a contributor in [[ref]]([ref])
* Update `pdm` version used for `pdm.lock` to v2.16.1 by a contributor in [[ref]]([ref])
* Update to `ruff` `v0.4.8` by a contributor in [[ref]]([ref])

#### New Features

* Experimental: support `defer_build` for `TypeAdapter` by a contributor in [[ref]]([ref])
* Implement `deprecated` field in json schema by a contributor in [[ref]]([ref])
* Experimental: Add pipeline API by a contributor in [[ref]]([ref])
* Add support for programmatic title generation by a contributor in [[ref]]([ref])
* Implement `fail_fast` feature by a contributor in [[ref]]([ref])
* Add `ser_json_inf_nan='strings'` mode to produce valid JSON by a contributor in [[ref]]([ref])

#### Changes

* Add warning when "alias" is set in ignored `Annotated` field by a contributor in [[ref]]([ref])
* Support serialization of some serializable defaults in JSON schema by a contributor in [[ref]]([ref])
* Relax type specification for `__validators__` values in `create_model` by a contributor in [[ref]]([ref])
* **Breaking Change:** Improve `smart` union matching logic by a contributor in [[ref]]([ref])
You can read more about our `smart` union matching logic [here](https://pydantic.dev/docs/validation/dev/concepts/unions/#smart-mode). In some cases, if the old behavior
is desired, you can switch to `left-to-right` mode and change the order of your `Union` members.

#### Performance

##### Internal Improvements

* ⚡️ Speed up `_display_error_loc()` by 25% in `pydantic/v1/error_wrappers.py` by a contributor in [[ref]]([ref])
* ⚡️ Speed up `_get_all_json_refs()` by 34% in `pydantic/json_schema.py` by a contributor in [[ref]]([ref])
* ⚡️ Speed up `is_pydantic_dataclass()` by 41% in `pydantic/dataclasses.py` by a contributor in [[ref]]([ref])
* ⚡️ Speed up `to_snake()` by 27% in `pydantic/alias_generators.py` by a contributor in [[ref]]([ref])
* ⚡️ Speed up `unwrap_wrapped_function()` by 93% in `pydantic/_internal/_decorators.py` by a contributor in [[ref]]([ref])

#### Fixes

* Replace `__spec__.parent` with `__package__` by a contributor in [[ref]]([ref])
* Fix Outputted Model JSON Schema for `Sequence` type by a contributor in [[ref]]([ref])
* Fix typing of `_frame_depth` by a contributor in [[ref]]([ref])
* Make `ImportString` json schema compatible by a contributor in [[ref]]([ref])
* Hide private attributes (`PrivateAttr`) from `__init__` signature in type checkers by a contributor in [[ref]]([ref])
* Make detection of `TypeVar` defaults robust to the CPython `PEP-696` implementation by a contributor in [[ref]]([ref])
* Fix usage of `PlainSerializer` with builtin types by a contributor in [[ref]]([ref])
* Add more robust custom validation examples by a contributor in [[ref]]([ref])
* Fix ignored `strict` specification for `StringConstraint(strict=False)` by a contributor in [[ref]]([ref])
* **Breaking Change:** Use PEP 570 syntax by a contributor in [[ref]]([ref])
* Use `Self` where possible by a contributor in [[ref]]([ref])
* Do not alter `RootModel.model_construct` signature in the `mypy` plugin by a contributor in [[ref]]([ref])
* Fixed type hint of `validation_context` by a contributor in [[ref]]([ref])
* Support context being passed to TypeAdapter's `dump_json`/`dump_python` by a contributor in [[ref]]([ref])
* Updates type signature for `Field()` constructor by a contributor in [[ref]]([ref])
* Improve builtin alias generators by a contributor in [[ref]]([ref])
* Fix typing of `TypeAdapter` by a contributor in [[ref]]([ref])
* Add fallback default value for private fields in `__setstate__` of BaseModel by a contributor in [[ref]]([ref])
* Support `PEP 746` by a contributor in [[ref]]([ref])
* Allow validator and serializer functions to have default values by a contributor in [[ref]]([ref])
* Fix bug with mypy plugin's handling of covariant `TypeVar` fields by a contributor in [[ref]]([ref])
* Fix multiple annotation / constraint application logic by a contributor in [[ref]]([ref])
* Respect `regex` flags in validation and json schema by a contributor in [[ref]]([ref])
* Fix type hint on `IpvAnyAddress` by a contributor in [[ref]]([ref])
* Allow a field specifier on `__pydantic_extra__` by a contributor in [[ref]]([ref])
* Use normalized case for file path comparison by a contributor in [[ref]]([ref])
* Modify constraint application logic to allow field constraints on `Optional[Decimal]` by a contributor in [[ref]]([ref])
* `validate_call` type params fix by a contributor in [[ref]]([ref])
* Check all warnings returned by pytest.warns() by a contributor in [[ref]]([ref])
* Reuse `re.Pattern` object in regex patterns to allow for regex flags by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.8.0b1 (2024-06-27)

Pre-release, see [the GitHub release]([ref]) for details.

## v2.7.4 (2024-06-12)

[Github release]([ref])

### What's Changed

#### Packaging

* Bump `pydantic.v1` to `v1.10.16` reference by a contributor in [[ref]]([ref])

#### Fixes

* Specify `recursive_guard` as kwarg in `FutureRef._evaluate` by a contributor in [[ref]]([ref])

## v2.7.3 (2024-06-03)

[GitHub release]([ref])

### What's Changed

#### Packaging

* Bump `pydantic-core` to `v2.18.4` by a contributor in [[ref]]([ref])

#### Fixes

* Fix u style unicode strings in python a contributor in [[ref]]([ref])

## v2.7.2 (2024-05-28)

[GitHub release]([ref])

### What's Changed

#### Packaging

* Bump `pydantic-core` to `v2.18.3` by a contributor in [[ref]]([ref])

#### Fixes

* Replace `__spec__.parent` with `__package__` by a contributor in [[ref]]([ref])
* Fix validation of `int`s with leading unary minus by a contributor in [[ref]]([ref])
* Fix `str` subclass validation for enums by a contributor in [[ref]]([ref])
* Support `BigInt`s in `Literal`s and `Enum`s by a contributor in [[ref]]([ref])
* Fix: uuid - allow `str` subclass as input by a contributor in [[ref]]([ref])

## v2.7.1 (2024-04-23)

[GitHub release]([ref])

### What's Changed

#### Packaging

* Bump `pydantic-core` to `v2.18.2` by a contributor in [[ref]]([ref])

#### New Features

* Ftp and Websocket connection strings support by a contributor in [[ref]]([ref])

#### Changes

* Use field description for RootModel schema description when there is `…` by a contributor in [[ref]]([ref])

#### Fixes

* Fix `validation_alias` behavior with `model_construct` for `AliasChoices` and `AliasPath` by a contributor in [[ref]]([ref])
* Revert `typing.Literal` and import it outside the TYPE_CHECKING block by a contributor in [[ref]]([ref])
* Fix `Secret` serialization schema, applicable for unions by a contributor in [[ref]]([ref])
* Fix `strict` application to `function-after` with `use_enum_values` by a contributor in [[ref]]([ref])
* Address case where `model_construct` on a class which defines `model_post_init` fails with `AttributeError` by a contributor in [[ref]]([ref])
* Fix `model_json_schema` with config types by a contributor in [[ref]]([ref])
* Support multiple zeros as an `int` by a contributor in [[ref]]([ref])
* Fix validation of `int`s with leading unary plus by a contributor in [[ref]]([ref])
* Fix interaction between `extra != 'ignore'` and `from_attributes=True` by a contributor in [[ref]]([ref])
* Handle error from `Enum`'s `missing` function as `ValidationError` by a contributor in [[ref]]([ref])
* Fix memory leak with `Iterable` validation by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.7.0 (2024-04-11)

[GitHub release]([ref])

The code released in v2.7.0 is practically identical to that of v2.7.0b1.

### What's Changed

#### Packaging

* Reorganize `pyproject.toml` sections by a contributor in [[ref]]([ref])
* Bump `pydantic-core` to `v2.18.1` by a contributor in [[ref]]([ref])
* Adopt `jiter` `v0.2.0` by a contributor in [[ref]]([ref])

#### New Features

* Extract attribute docstrings from `FieldInfo.description` by a contributor in [[ref]]([ref])
* Add a `with_config` decorator to comply with typing spec by a contributor in [[ref]]([ref])
* Allow an optional separator splitting the value and unit of the result of `ByteSize.human_readable` by a contributor in [[ref]]([ref])
* Add generic `Secret` base type by a contributor in [[ref]]([ref])
* Make use of `Sphinx` inventories for cross references in docs by a contributor in [[ref]]([ref])
* Add environment variable to disable plugins by a contributor in [[ref]]([ref])
* Add support for `deprecated` fields by a contributor in [[ref]]([ref])
* Allow `field_serializer('*')` by a contributor in [[ref]]([ref])
* Handle a case when `model_config` is defined as a model property by a contributor in [[ref]]([ref])
* Update `create_model()` to support `typing.Annotated` as input by a contributor in [[ref]]([ref])
* Add `ClickhouseDsn` support by a contributor in [[ref]]([ref])
* Add support for `re.Pattern[str]` to `pattern` field by a contributor in [[ref]]([ref])
* Support for `serialize_as_any` runtime setting by a contributor in [[ref]]([ref])
* Add support for `typing.Self` by a contributor in [[ref]]([ref])
* Ability to pass `context` to serialization by a contributor in [[ref]]([ref])
* Add feedback widget to docs with flarelytics integration by a contributor in [[ref]]([ref])
* Support for parsing partial JSON strings in Python by a contributor in [[ref]]([ref])

**Finalized in v2.7.0, rather than v2.7.0b1:**

* Add support for field level number to str coercion option by a contributor in [[ref]]([ref])
* Update `warnings` parameter for serialization utilities to allow raising a warning by a contributor in [[ref]]([ref])

#### Changes

* Correct docs, logic for `model_construct` behavior with `extra` by a contributor in [[ref]]([ref])
* Improve error message for improper `RootModel` subclasses by a contributor in [[ref]]([ref])
* **Breaking Change:** Use `PEP570` syntax by a contributor in [[ref]]([ref])
* Add `enum` and `type` to the JSON schema for single item literals by a contributor in [[ref]]([ref])
* Deprecate `update_json_schema` internal function by a contributor in [[ref]]([ref])
* Serialize duration to hour minute second, instead of just seconds by a contributor in [[ref]]([ref])
* Trimming str before parsing to int and float by a contributor in [[ref]]([ref])

#### Performance

* `enum` validator improvements by a contributor in [[ref]]([ref])
* Move `enum` validation and serialization to Rust by a contributor in [[ref]]([ref])
* Improve schema generation for nested dataclasses by a contributor in [[ref]]([ref])
* Fast path for ASCII python string creation in JSON by a contributor in in [[ref]]([ref])
* SIMD integer and string JSON parsing on `aarch64`(**Note:** SIMD on x86 will be implemented in a future release) by a contributor in in [[ref]]([ref])
* Support JSON `Cow<str>` from `jiter` by a contributor in [[ref]]([ref])
* MAJOR performance improvement: update to PyO3 0.21 final by a contributor in [[ref]]([ref])
* cache Python strings by a contributor in [[ref]]([ref])

#### Fixes

* Fix strict parsing for some `Sequence`s by a contributor in [[ref]]([ref])
* Add a check on the existence of `__qualname__` by a contributor in [[ref]]([ref])
* Handle `__pydantic_extra__` annotation being a string or inherited by a contributor in [[ref]]([ref])
* Fix json validation for `NameEmail` by a contributor in [[ref]]([ref])
* Fix type-safety of attribute access in `BaseModel` by a contributor in [[ref]]([ref])
* Fix bug with `mypy` plugin and `no_strict_optional = True` by a contributor in [[ref]]([ref])
* Fix `ByteSize` error `type` change by a contributor in [[ref]]([ref])
* Fix inheriting annotations in dataclasses by a contributor in [[ref]]([ref])
* Fix regression in core schema generation for indirect definition references by a contributor in [[ref]]([ref])
* Fix unsupported types bug with plain validator by a contributor in [[ref]]([ref])
* Reverting problematic fix from 2.6 release, fixing schema building bug by a contributor in [[ref]]([ref])
* fixes `__pydantic_config__` ignored for TypeDict by a contributor in [[ref]]([ref])
* Fix test failures with `pytest v8.0.0` due to `pytest.warns()` starting to work inside `pytest.raises()` by a contributor in [[ref]]([ref])
* Use `is_valid_field` from 1.x for `mypy` plugin by a contributor in [[ref]]([ref])
* Better-support `mypy` strict equality flag by a contributor in [[ref]]([ref])
* model_json_schema export with Annotated types misses 'required' parameters by a contributor in [[ref]]([ref])
* Fix default inclusion in `FieldInfo.__repr_args__` by a contributor in [[ref]]([ref])
* Fix resolution of forward refs in dataclass base classes that are not present in the subclass module namespace by a contributor in [[ref]]([ref])
* Fix `BaseModel` type annotations to be resolvable by `typing.get_type_hints` by a contributor in [[ref]]([ref])
* Fix: allow empty string aliases with `AliasGenerator` by a contributor in [[ref]]([ref])
* Fix test along with `date` -> `datetime` timezone assumption fix by a contributor in [[ref]]([ref])
* Fix deprecation warning with usage of `ast.Str` by a contributor in [[ref]]([ref])
* Add missing `deprecated` decorators by a contributor in [[ref]]([ref])
* Fix serialization of `NameEmail` if name includes an email address by a contributor in [[ref]]([ref])
* Add information about class in error message of schema generation by a contributor in [[ref]]([ref])
* Make `TypeAdapter`'s typing compatible with special forms by a contributor in [[ref]]([ref])
* Fix issue with config behavior being baked into the ref schema for `enum`s by a contributor in [[ref]]([ref])
* More helpful error re wrong `model_json_schema` usage by a contributor in [[ref]]([ref])
* Fix nested discriminated union schema gen, pt 2 by a contributor in [[ref]]([ref])
* Fix schema build for nested dataclasses / TypedDicts with discriminators by a contributor in [[ref]]([ref])
* Remove unnecessary logic for definitions schema gen with discriminated unions by a contributor in [[ref]]([ref])
* Fix handling of optionals in `mypy` plugin by a contributor in [[ref]]([ref])
* Fix `PlainSerializer` usage with std type constructor by a contributor in [[ref]]([ref])
* Remove unnecessary warning for config in plugin by a contributor in [[ref]]([ref])
* Fix default value serializing by a contributor in [[ref]]([ref])
* Fix extra fields check in `Model.__getattr__()` by a contributor in [[ref]]([ref])
* Fix `ClassVar` forward ref inherited from parent class by a contributor in [[ref]]([ref])
* fix sequence like validator with strict `True` by a contributor in [[ref]]([ref])
* Improve warning message when a field name shadows a field in a parent model by a contributor in [[ref]]([ref])
* Do not warn about shadowed fields if they are not redefined in a child class by a contributor in [[ref]]([ref])
* Fix discriminated union bug with unsubstituted type var by a contributor in [[ref]]([ref])
* Support serialization of `deque` when passed to `Sequence[blah blah blah]` by a contributor in [[ref]]([ref])
* Init private attributes from super-types in `model_post_init` by a contributor in [[ref]]([ref])
* fix `model_construct` with `validation_alias` by a contributor in [[ref]]([ref])
* Ensure json-schema generator handles `Literal` `null` types by a contributor in [[ref]]([ref])
* **Fixed in v2.7.0**: Fix allow extra generic by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.7.0b1 (2024-04-03)

Pre-release, see [the GitHub release]([ref]) for details.

## v2.6.4 (2024-03-12)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Fix usage of `AliasGenerator` with `computed_field` decorator by a contributor in [[ref]]([ref])
* Fix nested discriminated union schema gen, pt 2 by a contributor in [[ref]]([ref])
* Fix bug with no_strict_optional=True caused by API deferral by a contributor in [[ref]]([ref])

## v2.6.3 (2024-02-27)

[GitHub release]([ref])

### What's Changed

#### Packaging

* Update `pydantic-settings` version in the docs by a contributor in [[ref]]([ref])

#### Fixes

* Fix discriminated union schema gen bug by a contributor in [[ref]]([ref])

## v2.6.2 (2024-02-23)

[GitHub release]([ref])

### What's Changed

#### Packaging

* Upgrade to `pydantic-core` 2.16.3 by a contributor in [[ref]]([ref])

#### Fixes

* 'YYYY-MM-DD' date string coerced to datetime shouldn't infer timezone by a contributor in [[ref]]([ref])

## v2.6.1 (2024-02-05)

[GitHub release]([ref])

### What's Changed

#### Packaging

* Upgrade to `pydantic-core` 2.16.2 by a contributor in [[ref]]([ref])

#### Fixes

* Fix bug with `mypy` plugin and `no_strict_optional = True` by a contributor in [[ref]]([ref])
* Fix `ByteSize` error `type` change by a contributor in [[ref]]([ref])
* Fix inheriting `Field` annotations in dataclasses by a contributor in [[ref]]([ref])
* Fix regression in core schema generation for indirect definition references by a contributor in [[ref]]([ref])
* Fix unsupported types bug with `PlainValidator` by a contributor in [[ref]]([ref])
* Reverting problematic fix from 2.6 release, fixing schema building bug by a contributor in [[ref]]([ref])
* Fix warning for tuple of wrong size in `Union` by a contributor in [[ref]]([ref])
* Fix `computed_field` JSON serializer `exclude_none` behavior by a contributor in [[ref]]([ref])

## v2.6.0 (2024-01-23)

[GitHub release]([ref])

The code released in v2.6.0 is practically identical to that of v2.6.0b1.

### What's Changed

#### Packaging

* Check for `email-validator` version >= 2.0 by a contributor in [[ref]]([ref])
* Upgrade `ruff`` target version to Python 3.8 by a contributor in [[ref]]([ref])
* Update to `pydantic-extra-types==2.4.1` by a contributor in [[ref]]([ref])
* Update to `pyright==1.1.345` by a contributor in [[ref]]([ref])
* Update pydantic-core from 2.14.6 to 2.16.1, significant changes from these updates are described below, full changelog [here]([ref])

#### New Features

* Add `NatsDsn` by a contributor in [[ref]]([ref])
* Add `ConfigDict.ser_json_inf_nan` by a contributor in [[ref]]([ref])
* Add `types.OnErrorOmit` by a contributor in [[ref]]([ref])
* Support `AliasGenerator` usage by a contributor in [[ref]]([ref])
* Add Pydantic People Page to docs by a contributor in [[ref]]([ref])
* Support `yyyy-MM-DD` datetime parsing by a contributor in [[ref]]([ref])
* Added bits conversions to the `ByteSize` class [ref] by a contributor in [[ref]]([ref])
* Enable json schema creation with type `ByteSize` by a contributor in [[ref]]([ref])
* Add `eval_type_backport` to handle union operator and builtin generic subscripting in older Pythons by a contributor in [[ref]]([ref])
* Add support for `dataclass` fields `init` by a contributor in [[ref]]([ref])
* Implement pickling for `ValidationError` by a contributor in [[ref]]([ref])
* Add unified tuple validator that can handle "variadic" tuples via PEP-646 by a contributor in [[ref]]([ref])

#### Changes

* Drop Python3.7 support by a contributor in [[ref]]([ref])
* Drop Python 3.7, and PyPy 3.7 and 3.8 by a contributor in [[ref]]([ref])
* Use positional-only `self` in `BaseModel` constructor, so no field name can ever conflict with it by a contributor in [[ref]]([ref])
* Make `@validate_call` return a function instead of a custom descriptor - fixes binding issue with inheritance and adds `self/cls` argument to validation errors by a contributor in [[ref]]([ref])
* Exclude `BaseModel` docstring from JSON schema description by a contributor in [[ref]]([ref])
* Introducing `classproperty` decorator for `model_computed_fields` by a contributor in [[ref]]([ref])
* Explicitly raise an error if field names clashes with types by a contributor in [[ref]]([ref])
* Use stricter serializer for unions of simple types by a contributor [[ref]]([ref])

#### Performance

* Add Codspeed profiling Actions workflow  by a contributor in [[ref]]([ref])
* Improve `int` extraction by a contributor in [[ref]]([ref])
* Improve performance of recursion guard by a contributor in [[ref]]([ref])
* `dataclass` serialization speedups by a contributor in [[ref]]([ref])
* Avoid `HashMap` creation when looking up small JSON objects in `LazyIndexMaps` by a contributor in [[ref]]([ref])
* use hashbrown to speedup python string caching by a contributor in [[ref]]([ref])
* Replace `Peak` with more efficient `Peek` by a contributor in [[ref]]([ref])

#### Fixes

* Move `getattr` warning in deprecated `BaseConfig` by a contributor in [[ref]]([ref])
* Only hash `model_fields`, not whole `__dict__` by a contributor in [[ref]]([ref])
* Fix mishandling of unions while freezing types in the `mypy` plugin by a contributor in [[ref]]([ref])
* Fix `mypy` error on untyped `ClassVar` by a contributor in [[ref]]([ref])
* Only compare pydantic fields in `BaseModel.__eq__` instead of whole `__dict__` by a contributor in [[ref]]([ref])
* Update `strict` docstring in `model_validate` method. by a contributor in [[ref]]([ref])
* Fix overload position of `computed_field` by a contributor in [[ref]]([ref])
* Fix custom type type casting used in multiple attributes by a contributor in [[ref]]([ref])
* Fix issue not allowing `validate_call` decorator to be dynamically assigned to a class method by a contributor in [[ref]]([ref])
* Fix issue `unittest.mock` deprecation warnings  by a contributor in [[ref]]([ref])
* Added tests for the case `JsonValue` contains subclassed primitive values by a contributor in [[ref]]([ref])
* Fix `mypy` error on free before validator (classmethod) by a contributor in [[ref]]([ref])
* Fix `to_snake` conversion by a contributor in [[ref]]([ref])
* Fix type annotation of `ModelMetaclass.__prepare__` by a contributor in [[ref]]([ref])
* Disallow `config` specification when initializing a `TypeAdapter` when the annotated type has config already by a contributor in [[ref]]([ref])
* Fix a naming issue with JSON schema for generics parametrized by recursive type aliases by a contributor in [[ref]]([ref])
* Fix type annotation in pydantic people script by a contributor in [[ref]]([ref])
* Add support for field `alias` in `dataclass` signature by a contributor in [[ref]]([ref])
* Fix bug with schema generation with `Field(...)` in a forward ref by a contributor in [[ref]]([ref])
* Fix ordering of keys in `__dict__` with `model_construct` call by a contributor in [[ref]]([ref])
* Fix module `path_type` creation when globals does not contain `__name__` by a contributor in [[ref]]([ref])
* Fix for namespace issue with dataclasses with `from __future__ import annotations` by a contributor in [[ref]]([ref])
* Fix: make function validator types positional-only by a contributor in [[ref]]([ref])
* Fix usage of `@deprecated` by a contributor in [[ref]]([ref])
* Add more support for private attributes in `model_construct` call by a contributor in [[ref]]([ref])
* Use a stack for the types namespace by a contributor in [[ref]]([ref])
* Fix schema-building bug with `TypeAliasType` for types with refs by a contributor in [[ref]]([ref])
* Support `pydantic.Field(repr=False)` in dataclasses by a contributor in [[ref]]([ref])
* Override `dataclass_transform` behavior for `RootModel` by a contributor in [[ref]]([ref])
* Refactor signature generation for simplicity by a contributor in [[ref]]([ref])
* Fix ordering bug of PlainValidator annotation by a contributor in [[ref]]([ref])
* Fix `exclude_none` for json serialization of `computed_field`s by a contributor in [[ref]]([ref])
* Support yyyy-MM-DD string for datetimes by a contributor in [[ref]]([ref])
* Tweak ordering of definitions in generated schemas by a contributor in [[ref]]([ref])

### New Contributors

#### `pydantic`

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

#### `pydantic-core`

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.6.0b1 (2024-01-19)

Pre-release, see [the GitHub release]([ref]) for details.

## v2.5.3 (2023-12-22)

[GitHub release]([ref])

### What's Changed

#### Packaging

* uprev `pydantic-core` to 2.14.6

#### Fixes

* Fix memory leak with recursive definitions creating reference cycles by a contributor in [[ref]]([ref])

## v2.5.2 (2023-11-22)

[GitHub release]([ref])

### What's Changed

#### Packaging

* uprev `pydantic-core` to 2.14.5

#### New Features

* Add `ConfigDict.ser_json_inf_nan` by a contributor in [[ref]]([ref])

#### Fixes

* Fix validation of `Literal` from JSON keys when used as `dict` key by a contributor in [[ref]]([ref])
* Fix bug re `custom_init` on members of `Union` by a contributor in [[ref]]([ref])
* Fix `JsonValue` `bool` serialization by a contributor in [[ref]]([ref])
* Fix handling of unhashable inputs with `Literal` in `Union`s by a contributor in [[ref]]([ref])

## v2.5.1 (2023-11-15)

[GitHub release]([ref])

### What's Changed

#### Packaging

* uprev pydantic-core to 2.14.3 by a contributor in [[ref]]([ref])

#### Fixes

* Fix package description limit by a contributor in [[ref]]([ref])
* Fix `ValidateCallWrapper` error when creating a model which has a @validate_call wrapped field annotation by a contributor in [[ref]]([ref])

## v2.5.0 (2023-11-13)

[GitHub release]([ref])

The code released in v2.5.0 is functionally identical to that of v2.5.0b1.

### What's Changed

#### Packaging

* Update pydantic-core from 2.10.1 to 2.14.1, significant changes from these updates are described below, full changelog [here]([ref])
* Update to `pyright==1.1.335` by a contributor in [[ref]]([ref])

#### New Features

* Allow plugins to catch non `ValidationError` errors by a contributor in [[ref]]([ref])
* Support `__doc__` argument in `create_model()` by a contributor in [[ref]]([ref])
* Expose `regex_engine` flag - meaning you can use with the Rust or Python regex libraries in constraints by a contributor in [[ref]]([ref])
* Save return type generated from type annotation in `ComputedFieldInfo` by a contributor in [[ref]]([ref])
* Adopting `ruff` formatter by a contributor in [[ref]]([ref])
* Added `validation_error_cause` to config by a contributor in [[ref]]([ref])
* Make path of the item to validate available in plugin by a contributor in [[ref]]([ref])
* Add `CallableDiscriminator` and `Tag` by a contributor in [[ref]]([ref])
    * `CallableDiscriminator` renamed to `Discriminator` by a contributor in [[ref]]([ref])
* Make union case tags affect union error messages by a contributor in [[ref]]([ref])
* Add `examples` and `json_schema_extra` to `@computed_field` by a contributor in [[ref]]([ref])
* Add `JsonValue` type by a contributor in [[ref]]([ref])
* Allow `str` as argument to `Discriminator` by a contributor in [[ref]]([ref])
* Add `SchemaSerializer.__reduce__` method to enable pickle serialization by a contributor in [[ref]]([ref])

#### Changes

* **Significant Change:** replace `ultra_strict` with new smart union implementation, the way unions are validated has changed significantly to improve performance and correctness, we have worked hard to absolutely minimise the number of cases where behaviour has changed, see the PR for details - by a contributor in [[ref]]([ref])
* Add support for instance method reassignment when `extra='allow'` by a contributor in [[ref]]([ref])
* Support JSON schema generation for `Enum` types with no cases by a contributor in [[ref]]([ref])
* Warn if a class inherits from `Generic` before `BaseModel` by a contributor in [[ref]]([ref])

#### Performance

* New custom JSON parser, `jiter` by a contributor in [[ref]]([ref])
* PGO build for MacOS M1 by a contributor in [[ref]]([ref])
* Use `__getattr__` for all package imports, improve import time by a contributor in [[ref]]([ref])

#### Fixes

* Fix `mypy` issue with subclasses of `RootModel` by a contributor in [[ref]]([ref])
* Properly rebuild the `FieldInfo` when a forward ref gets evaluated by a contributor in [[ref]]([ref])
* Fix failure to load `SecretStr` from JSON (regression in v2.4) by a contributor in [[ref]]([ref])
* Fix `defer_build` behavior with `TypeAdapter` by a contributor in [[ref]]([ref])
* Improve compatibility with legacy `mypy` versions by a contributor in [[ref]]([ref])
* Fix: update `TypeVar` handling when default is not set by a contributor in [[ref]]([ref])
* Support specification of `strict` on `Enum` type fields by a contributor in [[ref]]([ref])
* Wrap `weakref.ref` instead of subclassing to fix `cloudpickle` serialization by a contributor in [[ref]]([ref])
* Keep values of private attributes set within `model_post_init` in subclasses by a contributor in [[ref]]([ref])
* Add more specific type for non-callable `json_schema_extra` by a contributor in [[ref]]([ref])
* Raise an error when deleting frozen (model) fields by a contributor in [[ref]]([ref])
* Fix schema sorting bug with default values by a contributor in [[ref]]([ref])
* Use generated alias for aliases that are not specified otherwise by a contributor in [[ref]]([ref])
* Support `strict` specification for `UUID` types by a contributor in [[ref]]([ref])
* JSON schema: fix extra parameter handling by a contributor in [[ref]]([ref])
* Fix: support `pydantic.Field(kw_only=True)` with inherited dataclasses by a contributor in [[ref]]([ref])
* Support `validate_call` decorator for methods in classes with `__slots__` by a contributor in [[ref]]([ref])
* Fix pydantic dataclass problem with `dataclasses.field` default by a contributor in [[ref]]([ref])
* Fix schema generation for generics with union type bounds by a contributor in [[ref]]([ref])
* Fix version for `importlib_metadata` on python 3.7 by a contributor in [[ref]]([ref])
* Support `|` operator (Union) in PydanticRecursiveRef by a contributor in [[ref]]([ref])
* Fix `display_as_type` for `TypeAliasType` in python 3.12 by a contributor in [[ref]]([ref])
* Add support for `NotRequired` generics in `TypedDict` by a contributor in [[ref]]([ref])
* Make generic `TypeAliasType` specifications produce different schema definitions by a contributor in [[ref]]([ref])
* Added fix for signature of inherited dataclass by a contributor in [[ref]]([ref])
* Make the model name generation more robust in JSON schema by a contributor in [[ref]]([ref])
* Fix plurals in validation error messages (in tests) by a contributor in [[ref]]([ref])
* `PrivateAttr` is passed from `Annotated` default position by a contributor in [[ref]]([ref])
* Don't decode bytes (which may not be UTF8) when displaying SecretBytes by a contributor in [[ref]]([ref])
* Use `classmethod` instead of `classmethod[Any, Any, Any]` by a contributor in [[ref]]([ref])
* Clearer error on invalid Plugin by a contributor in [[ref]]([ref])
* Correct pydantic dataclasses import by a contributor in [[ref]]([ref])
* Fix misbehavior for models referencing redefined type aliases by a contributor in [[ref]]([ref])
* Fix `Optional` field with `validate_default` only performing one field validation by a contributor in [[ref]]([ref])
* Fix `definition-ref` bug with `Dict` keys by a contributor in [[ref]]([ref])
* Fix bug allowing validation of `bool` types with `coerce_numbers_to_str=True` by a contributor in [[ref]]([ref])
* Don't accept `NaN` in float and decimal constraints by a contributor in [[ref]]([ref])
* Add `lax_str` and `lax_int` support for enum values not inherited from str/int by a contributor in [[ref]]([ref])
* Support subclasses in lists in `Union` of `List` types by a contributor in [[ref]]([ref])
* Allow validation against `max_digits` and `decimals` to pass if normalized or non-normalized input is valid by a contributor in [[ref]]([ref])
* Fix: proper pluralization in `ValidationError` messages by a contributor in [[ref]]([ref])
* Disallow the string `'-'` as `datetime` input by a contributor in [[ref]]([ref]) & [[ref]]([ref])
* Fix: NaN and Inf float serialization by a contributor in [[ref]]([ref])
* Restore manylinux-compatible PGO builds by a contributor in [[ref]]([ref])

### New Contributors

#### `pydantic`

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

#### `pydantic-core`

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.5.0b1 (2023-11-09)

Pre-release, see [the GitHub release]([ref]) for details.

## v2.4.2 (2023-09-27)

[GitHub release]([ref])

### What's Changed

#### Fixes

* Fix bug with JSON schema for sequence of discriminated union by a contributor in [[ref]]([ref])
* Fix schema references in discriminated unions by a contributor in [[ref]]([ref])
* Fix json schema generation for recursive models by a contributor in [[ref]]([ref])
* Fix `models_json_schema` for generic models by a contributor in [[ref]]([ref])
* Fix xfailed test for generic model signatures by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.4.1 (2023-09-26)

[GitHub release]([ref])

### What's Changed

#### Packaging

* Update pydantic-core to 2.10.1 by a contributor in [[ref]]([ref])

#### Fixes

* Serialize unsubstituted type vars as `Any` by a contributor in [[ref]]([ref])
* Remove schema building caches by a contributor in [[ref]]([ref])
* Fix an issue where JSON schema extras weren't JSON encoded by a contributor in [[ref]]([ref])

## v2.4.0 (2023-09-22)

[GitHub release]([ref])

### What's Changed

#### Packaging

* Update pydantic-core to 2.10.0 by a contributor in [[ref]]([ref])

#### New Features

* Add `Base64Url` types by a contributor in [[ref]]([ref])
* Implement optional `number` to `str` coercion by a contributor in [[ref]]([ref])
* Allow access to `field_name` and `data` in all validators if there is data and a field name by a contributor in [[ref]]([ref])
* Add `BaseModel.model_validate_strings` and `TypeAdapter.validate_strings` by a contributor in [[ref]]([ref])
* Add Pydantic `plugins` experimental implementation by a contributor a contributor and a contributor in [[ref]]([ref])

#### Changes

* Do not override `model_post_init` in subclass with private attrs by a contributor in [[ref]]([ref])
* Make fields with defaults not required in the serialization schema by default by a contributor in [[ref]]([ref])
* Mark `Extra` as deprecated by a contributor in [[ref]]([ref])
* Make `EncodedStr` a dataclass by a contributor in [[ref]]([ref])
* Move `annotated_handlers` to be public by a contributor in [[ref]]([ref])

#### Performance

* Simplify flattening and inlining of `CoreSchema` by a contributor in [[ref]]([ref])
* Remove unused copies in `CoreSchema` walking by a contributor in [[ref]]([ref])
* Add caches for collecting definitions and invalid schemas from a CoreSchema by a contributor in [[ref]]([ref])
* Eagerly resolve discriminated unions and cache cases where we can't by a contributor in [[ref]]([ref])
* Replace `dict.get` and `dict.setdefault` with more verbose versions in `CoreSchema` building hot paths by a contributor in [[ref]]([ref])
* Cache invalid `CoreSchema` discovery by a contributor in [[ref]]([ref])
* Allow disabling `CoreSchema` validation for faster startup times by a contributor in [[ref]]([ref])

#### Fixes

* Fix config detection for `TypedDict` from grandparent classes by a contributor in [[ref]]([ref])
* Fix hash function generation for frozen models with unusual MRO by a contributor in [[ref]]([ref])
* Make `strict` config overridable in field for Path by a contributor in [[ref]]([ref])
* Use `ser_json_<timedelta|bytes>` on default in `GenerateJsonSchema` by a contributor in [[ref]]([ref])
* Adding a check that alias is validated as an identifier for Python by a contributor in [[ref]]([ref])
* Raise an error when computed field overrides field by a contributor in [[ref]]([ref])
* Fix applying `SkipValidation` to referenced schemas by a contributor in [[ref]]([ref])
* Enforce behavior of private attributes having double leading underscore by a contributor in [[ref]]([ref])
* Standardize `__get_pydantic_core_schema__` signature by a contributor in [[ref]]([ref])
* Fix generic dataclass fields mutation bug (when using `TypeAdapter`) by a contributor in [[ref]]([ref])
* Fix `TypeError` on `model_validator` in `wrap` mode by a contributor in [[ref]]([ref])
* Improve enum error message by a contributor in [[ref]]([ref])
* Make `repr` work for instances that failed initialization when handling `ValidationError`s by a contributor in [[ref]]([ref])
* Fixed a regular expression denial of service issue by limiting whitespaces by a contributor in [[ref]]([ref])
* Fix handling of `UUID` values having `UUID.version=None` by a contributor in [[ref]]([ref])
* Fix `__iter__` returning private `cached_property` info by a contributor in [[ref]]([ref])
* Improvements to version info message by a contributor in [[ref]]([ref])

### New Contributors

* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

## v2.3.0 (2023-08-23)

[GitHub release]([ref])

* 🔥 Remove orphaned changes file from repo by a contributor in [[ref]]([ref])
* Add copy button on documentation by a contributor in [[ref]]([ref])
* Fix docs on JSON type by a contributor in [[ref]]([ref])
* Update mypy 1.5.0 to 1.5.1 in CI by a contributor in [[ref]]([ref])
* fix download links badge by a contributor in [[ref]]([ref])
* add 2.2.1 to changelog by a contributor in [[ref]]([ref])
* Make ModelWrapValidator protocols generic by a contributor in [[ref]]([ref])
* Correct `Field(..., exclude: bool)` docs by a contributor in [[ref]]([ref])
* Make shadowing attributes a warning instead of an error by a contributor in [[ref]]([ref])
* Document `Base64Str` and `Base64Bytes` by a contributor in [[ref]]([ref])
* Fix `config.defer_build` for serialization first cases by a contributor in [[ref]]([ref])
* clean Model docstrings in JSON Schema by a contributor in [[ref]]([ref])
* fix [[ref]]([ref]) (typo): docs in `validators.md` to correct `validate_default` kwarg by a contributor in [[ref]]([ref])
* ✅ Implement `tzinfo.fromutc` method for `TzInfo` in `pydantic-core` by a contributor in [[ref]]([ref])
* Support `__get_validators__` by a contributor in [[ref]]([ref])

## v2.2.1 (2023-08-18)

[GitHub release]([ref])

* Make `xfail`ing test for root model extra stop `xfail`ing by a contributor in [[ref]]([ref])
* Optimize recursion detection by stopping on the second visit for the same object by a contributor in [[ref]]([ref])
* fix link in docs by a contributor in [[ref]]([ref])
* Replace MiMalloc w/ default allocator by a contributor in [[ref]]([ref])
* Bump pydantic-core to 2.6.1 and prepare 2.2.1 release by a contributor in [[ref]]([ref])

## v2.2.0 (2023-08-17)

[GitHub release]([ref])

* Split "pipx install" setup command into two commands on the documentation site by a contributor in [[ref]]([ref])
* Deprecate `Field.include` by a contributor in [[ref]]([ref])
* Fix typo in default factory error msg by a contributor in [[ref]]([ref])
* Simplify handling of typing.Annotated in GenerateSchema by a contributor in [[ref]]([ref])
* Re-enable fastapi tests in CI by a contributor in [[ref]]([ref])
* Make it harder to hit collisions with json schema defrefs by a contributor in [[ref]]([ref])
* Cleaner error for invalid input to `Path` fields by a contributor in [[ref]]([ref])
* :memo: support Coordinate Type by a contributor in [[ref]]([ref])
* Fix `ForwardRef` wrapper for py 3.10.0 (shim until bpo-45166) by a contributor in [[ref]]([ref])
* Fix misbehavior related to copying of RootModel by a contributor in [[ref]]([ref])
* Fix issue with recursion error caused by ParamSpec by a contributor in [[ref]]([ref])
* Add section about Constrained classes to the Migration Guide by a contributor in [[ref]]([ref])
* Use `main` branch for badge links by a contributor in [[ref]]([ref])
* Add test for v1/v2 Annotated discrepancy by a contributor in [[ref]]([ref])
* Make the v1 mypy plugin work with both v1 and v2 by a contributor in [[ref]]([ref])
* Fix issue where generic models couldn't be parametrized with BaseModel by a contributor in [[ref]]([ref])
* Remove xfail for discriminated union with alias by a contributor in [[ref]]([ref])
* add field_serializer to computed_field by a contributor in [[ref]]([ref])
* Use union_schema with Type[Union[...]] by a contributor in [[ref]]([ref])
* Fix inherited typeddict attributes / config by a contributor in [[ref]]([ref])
* fix dataclass annotated before validator called twice by a contributor in [[ref]]([ref])
* Update test-fastapi deselected tests by a contributor in [[ref]]([ref])
* Fix validator doc format by a contributor in [[ref]]([ref])
* Fix typo in docstring of model_json_schema by a contributor in [[ref]]([ref])
* remove unused "type ignores" with pyright by a contributor in [[ref]]([ref])
* Add benchmark representing FastAPI startup time by a contributor in [[ref]]([ref])
* Fix json_encoders for Enum subclasses by a contributor in [[ref]]([ref])
* Update docstring of `ser_json_bytes` regarding base64 encoding by a contributor in [[ref]]([ref])
* Allow `@validate_call` to work on async methods by a contributor in [[ref]]([ref])
* Fix: mypy error with `Settings` and `SettingsConfigDict` by a contributor in [[ref]]([ref])
* Fix some typos (repeated words and it's/its) by a contributor in [[ref]]([ref])
* Fix the typo in docstring by a contributor in [[ref]]([ref])
* Docs: Fix broken URL in the pydantic-settings package recommendation by a contributor in [[ref]]([ref])
* Handle constraints being applied to schemas that don't accept it by a contributor in [[ref]]([ref])
* Replace almost_equal_floats with math.isclose by a contributor in [[ref]]([ref])
* bump pydantic-core to 2.5.0 by a contributor in [[ref]]([ref])
* Add `short_version` and use it in links by a contributor in [[ref]]([ref])
* 📝 Add usage link to `RootModel` by a contributor in [[ref]]([ref])
* Revert "Fix default port for mongosrv DSNs ([ref])" by a contributor in [[ref]]([ref])
<!-- markdownlint-disable-next-line no-space-in-emphasis -->
* Clarify validate_default and _Unset handling in usage docs and migration guide by a contributor in [[ref]]([ref])
* Tweak documentation of `Field.exclude` by a contributor in [[ref]]([ref])
* Do not require `validate_assignment` to use `Field.frozen` by a contributor in [[ref]]([ref])
* tweaks to `_core_utils` by a contributor in [[ref]]([ref])
* Make DefaultDict working with set by a contributor in [[ref]]([ref])
* Don't always require typing.Generic as a base for partially parametrized models by a contributor in [[ref]]([ref])
* Fix issue with JSON schema incorrectly using parent class core schema by a contributor in [[ref]]([ref])
* Fix xfailed test related to TypedDict and alias_generator by a contributor in [[ref]]([ref])
* Improve error message for NameEmail by a contributor in [[ref]]([ref])
* Fix generic computed fields by a contributor in [[ref]]([ref])
* Reflect namedtuple default values during validation by a contributor in [[ref]]([ref])
* Update dependencies, fix pydantic-core usage, fix CI issues by a contributor in [[ref]]([ref])
* Add mypy 1.5.0 by a contributor in [[ref]]([ref])
* Handle non-json native enum values by a contributor in [[ref]]([ref])
* document `round_trip` in Json type documentation  by a contributor in [[ref]]([ref])
* Relax signature checks to better support builtins and C extension functions as validators by a contributor in [[ref]]([ref])
* add union_mode='left_to_right' by a contributor in [[ref]]([ref])
* Include an error message hint for inherited ordering by a contributor in [[ref]]([ref])
* Fix one docs link and resolve some warnings for two others by a contributor in [[ref]]([ref])
* Include Field extra keys name in warning by a contributor in [[ref]]([ref])

## v2.1.1 (2023-07-25)

[GitHub release]([ref])

* Skip FieldInfo merging when unnecessary by a contributor in [[ref]]([ref])

## v2.1.0 (2023-07-25)

[GitHub release]([ref])

* Add `StringConstraints` for use as Annotated metadata by a contributor in [[ref]]([ref])
* Try to fix intermittently failing CI by a contributor in [[ref]]([ref])
* Remove redundant example of optional vs default. by a contributor in [[ref]]([ref])
* Docs update by a contributor in [[ref]]([ref])
* Remove the Validate always section in validator docs by a contributor in [[ref]]([ref])
* Fix recursion error in json schema generation by a contributor in [[ref]]([ref])
* Fix incorrect subclass check for secretstr by a contributor in [[ref]]([ref])
* update pdm / pdm lockfile to 2.8.0 by a contributor in [[ref]]([ref])
* unpin pdm on more CI jobs by a contributor in [[ref]]([ref])
* improve source locations for auxiliary packages in docs by a contributor in [[ref]]([ref])
* Assume builtins don't accept an info argument by a contributor in [[ref]]([ref])
* Fix bug where calling `help(BaseModelSubclass)` raises errors by a contributor in [[ref]]([ref])
* Fix mypy plugin handling of `@model_validator(mode="after")` by a contributor in [[ref]]([ref])
* update pydantic-core to 2.3.1 by a contributor in [[ref]]([ref])
* Mypy plugin for settings by a contributor in [[ref]]([ref])
* Use `contentSchema` keyword for JSON schema by a contributor in [[ref]]([ref])
* fast-path checking finite decimals by a contributor in [[ref]]([ref])
* Docs update by a contributor in [[ref]]([ref])
* Improve json schema doc by a contributor in [[ref]]([ref])
* Update validator docs by a contributor in [[ref]]([ref])
* Fix typehint for wrap validator by a contributor in [[ref]]([ref])
* 🐛 Fix validation warning for unions of Literal and other type by a contributor in [[ref]]([ref])
* Update documentation for generics support in V2 by a contributor in [[ref]]([ref])
* add pydantic-core build info to `version_info()` by a contributor in [[ref]]([ref])
* Fix pydantic dataclasses that use slots with default values by a contributor in [[ref]]([ref])
* Fix inheritance of hash function for frozen models by a contributor in [[ref]]([ref])
* ✨ Add `SkipJsonSchema` annotation by a contributor in [[ref]]([ref])
* Error if an invalid field name is used with Field by a contributor in [[ref]]([ref])
* Add `GenericModel` to `MOVED_IN_V2` by a contributor in [[ref]]([ref])
* Remove unused code from `docs/usage/types/custom.md` by a contributor in [[ref]]([ref])
* Fix `float` -> `Decimal` coercion precision loss by a contributor in [[ref]]([ref])
* remove email validation from the north star benchmark by a contributor in [[ref]]([ref])
* Fix link to mypy by a contributor in [[ref]]([ref])
* Improve initialization hooks example by a contributor in [[ref]]([ref])
* Fix default port for mongosrv DSNs by a contributor in [[ref]]([ref])
* Improve API documentation, in particular more links between usage and API docs by a contributor in [[ref]]([ref])
* update pydantic-core to 2.4.0 by a contributor in [[ref]]([ref])
* Fix `annotated_types.MaxLen` validator for custom sequence types by a contributor in [[ref]]([ref])
* Update V1 by a contributor in [[ref]]([ref])
* Make it so callable JSON schema extra works by a contributor in [[ref]]([ref])
* Fix serialization issue with `InstanceOf` by a contributor in [[ref]]([ref])
* Add back support for `json_encoders` by a contributor in [[ref]]([ref])
* Update field annotations when building the schema by a contributor in [[ref]]([ref])
* Use `WeakValueDictionary` to fix generic memory leak by a contributor in [[ref]]([ref])
* Add `config.defer_build` to optionally make model building lazy by a contributor in [[ref]]([ref])
* delegate `UUID` serialization to pydantic-core by a contributor in [[ref]]([ref])
* Update `json_encoders` docs by a contributor in [[ref]]([ref])
* Fix error message for `staticmethod`/`classmethod` order with validate_call by a contributor in [[ref]]([ref])
* Improve documentation for `Config` by a contributor in [[ref]]([ref])
* Update serialization doc to mention `Field.exclude` takes priority over call-time `include/exclude` by a contributor in [[ref]]([ref])
* Allow customizing core schema generation by making `GenerateSchema` public by a contributor in [[ref]]([ref])

## v2.0.3 (2023-07-05)

[GitHub release]([ref])

* Mention PyObject (v1) moving to ImportString (v2) in migration doc by a contributor in [[ref]]([ref])
* Fix release-tweet CI by a contributor in [[ref]]([ref])
* Revise the section on required / optional / nullable fields. by a contributor in [[ref]]([ref])
* Warn if a type hint is not in fact a type by a contributor in [[ref]]([ref])
* Replace TransformSchema with GetPydanticSchema by a contributor in [[ref]]([ref])
* Fix the un-hashability of various annotation types, for use in caching generic containers by a contributor in [[ref]]([ref])
* [ref]: Rework custom types docs by a contributor in [[ref]]([ref])
* Fix ci by a contributor in [[ref]]([ref])
* Fix forward ref in generic by a contributor in [[ref]]([ref])
* Fix generation of serialization JSON schemas for core_schema.ChainSchema by a contributor in [[ref]]([ref])
* Document the change in `Field.alias` behavior in Pydantic V2 by a contributor in [[ref]]([ref])
* Give better error message attempting to compute the json schema of a model with undefined fields by a contributor in [[ref]]([ref])
* Document `alias_priority` by a contributor in [[ref]]([ref])
* Add redirect for types documentation by a contributor in [[ref]]([ref])
* Allow updating docs without release by a contributor in [[ref]]([ref])
* Ensure docs tests always run in the right folder by a contributor in [[ref]]([ref])
* Defer evaluation of return type hints for serializer functions by a contributor in [[ref]]([ref])
* Disable E501 from Ruff and rely on just Black by a contributor in [[ref]]([ref])
* Update JSON Schema documentation for V2 by a contributor in [[ref]]([ref])
* Add documentation of cyclic reference handling by a contributor in [[ref]]([ref])
* Remove the need for change files by a contributor in [[ref]]([ref])
* add "north star" benchmark by a contributor in [[ref]]([ref])
* Update Dataclasses docs by a contributor in [[ref]]([ref])
* ♻️ Use different error message on v1 redirects by a contributor in [[ref]]([ref])
* ⬆ Upgrade `pydantic-core` to v2.2.0 by a contributor in [[ref]]([ref])
* Fix serialization for IPvAny by a contributor in [[ref]]([ref])
* Improve CI by using PDM instead of pip to install typing-extensions by a contributor in [[ref]]([ref])
* Add `enum` error type docs  by a contributor in [[ref]]([ref])
* 🐛 Fix `max_length` for unicode strings by a contributor in [[ref]]([ref])
* Add documentation for accessing features via `pydantic.v1` by a contributor in [[ref]]([ref])
* Include extra when iterating over a model by a contributor in [[ref]]([ref])
* Fix typing of model_validator by a contributor in [[ref]]([ref])
* Touch up Decimal validator by a contributor in [[ref]]([ref])
* Fix various docstrings using fixed pytest-examples by a contributor in [[ref]]([ref])
* Handle function validators in a discriminated union by a contributor in [[ref]]([ref])
* Review json_schema.md by a contributor in [[ref]]([ref])
* Make validate_call work on basemodel methods by a contributor in [[ref]]([ref])
* add test for big int json serde by a contributor in [[ref]]([ref])
* Fix pydantic dataclass problem with dataclasses.field default_factory by a contributor in [[ref]]([ref])
* Fixed mypy type inference for TypeAdapter by a contributor in [[ref]]([ref])
* Make it work to use None as a generic parameter by a contributor in [[ref]]([ref])
* Make it work to use `$ref` as an alias by a contributor in [[ref]]([ref])
* add note to migration guide about changes to `AnyUrl` etc by a contributor in [[ref]]([ref])
* 🐛 Support defining `json_schema_extra` on `RootModel` using `Field` by a contributor in [[ref]]([ref])
* Update pre-commit to prevent commits to main branch on accident by a contributor in [[ref]]([ref])
* Fix PDM CI for python 3.7 on MacOS/windows by a contributor in [[ref]]([ref])
* Produce more accurate signatures for pydantic dataclasses by a contributor in [[ref]]([ref])
* Updates to Url types for Pydantic V2 by a contributor in [[ref]]([ref])
* Fix list markdown in `transform` docstring by a contributor in [[ref]]([ref])
* simplify slots_dataclass construction to appease mypy by a contributor in [[ref]]([ref])
* Update TypedDict schema generation docstring by a contributor in [[ref]]([ref])
* Detect and lint-error for prints by a contributor in [[ref]]([ref])
* Add xfailing test for pydantic-core PR 766 by a contributor in [[ref]]([ref])
* Ignore unrecognized fields from dataclasses metadata by a contributor in [[ref]]([ref])
* Make non-existent class getattr a mypy error by a contributor in [[ref]]([ref])
* Update pydantic-core to 2.3.0 by a contributor in [[ref]]([ref])
* Use OrderedDict from typing_extensions by a contributor in [[ref]]([ref])
* Fix typehint for JSON schema extra callable by a contributor in [[ref]]([ref])

## v2.0.2 (2023-07-05)

[GitHub release]([ref])

* Fix bug where round-trip pickling/unpickling a `RootModel` would change the value of `__dict__`, [[ref]]([ref]) by a contributor
* Allow single-item discriminated unions, [[ref]]([ref]) by a contributor
* Fix issue with union parsing of enums, [[ref]]([ref]) by a contributor
* Docs: Fixed `constr` documentation, renamed old `regex` to new `pattern`, [[ref]]([ref]) by a contributor
* Change `GenerateJsonSchema.generate_definitions` signature, [[ref]]([ref]) by a contributor

See the full changelog [here]([ref])

## v2.0.1 (2023-07-04)

[GitHub release]([ref])

First patch release of Pydantic V2

* Extra fields added via `setattr` (i.e. `m.some_extra_field = 'extra_value'`)
  are added to `.model_extra` if `model_config` `extra='allowed'`. Fixed [[ref]]([ref]), [[ref]]([ref]) by a contributor
* Automatically unpack JSON schema '$ref' for custom types, [[ref]]([ref]) by a contributor
* Fix tagged unions multiple processing in submodels, [[ref]]([ref]) by a contributor

See the full changelog [here]([ref])

## v2.0 (2023-06-30)

[GitHub release]([ref])

Pydantic V2 is here! :tada:

See [this post](https://pydantic.dev/articles/pydantic-v2-final) for more details.

## v2.0b3 (2023-06-16)

Third beta pre-release of Pydantic V2

See the full changelog [here]([ref])

## v2.0b2 (2023-06-03)

Add `from_attributes` runtime flag to `TypeAdapter.validate_python` and `BaseModel.model_validate`.

See the full changelog [here]([ref])

## v2.0b1 (2023-06-01)

First beta pre-release of Pydantic V2

See the full changelog [here]([ref])

## v2.0a4 (2023-05-05)

Fourth pre-release of Pydantic V2

See the full changelog [here]([ref])

## v2.0a3 (2023-04-20)

Third pre-release of Pydantic V2

See the full changelog [here]([ref])

## v2.0a2 (2023-04-12)

Second pre-release of Pydantic V2

See the full changelog [here]([ref])

## v2.0a1 (2023-04-03)

First pre-release of Pydantic V2!

See [this post](https://pydantic.dev/articles/pydantic-v2-alpha) for more details.

## v1.10.24 (2025-09-25)

* Add user warning when using Python 3.14 by a contributor in [ref]
  Pydantic V1 will *not* work with Python 3.14 and greater. A warning is now raised as no actual
  error show up when using it, but the core behavior will silently get broken at runtime.
* Fix mypy plugin issue for mypy v1.18 by a contributor in [ref]
  This fixes another mypy issue that was discovered after the previous v1.10.23 release.

## v1.10.23 (2025-09-13)

* Fix mypy plugin for mypy 1.18 by a contributor in [ref]

## v1.10.22 (2025-04-17)

* Fix compatibility with `typing-extensions` by a contributor in [ref]

## v1.10.21 (2025-01-10)

* Fix compatibility with ForwardRef._evaluate and Python < 3.12.4 by a contributor in [ref]

## v1.10.20 (2025-01-07)

This release provides proper support for Python 3.13, with (Cythonized) wheels published for this version.
As a consequence, Cython was updated from `0.29.x` to `3.0.x`.

* General maintenance of CI and build ecosystem by a contributor in [ref]
    * Update Cython to `3.0.x`.
    * Properly address Python 3.13 deprecation warnings.
    * Migrate packaging to `pyproject.toml`, make use of PEP 517 build options.
    * Use [`build`](https://pypi.org/project/build/) instead of direct `setup.py` invocations.
    * Update various Github Actions versions.
* Replace outdated stpmex link in documentation by a contributor in [ref]

## v1.10.19 (2024-11-06)

* Add warning when v2 model is nested in v1 model by a contributor in [ref]
* Fix deprecation warning in V1 `isinstance` check by a contributor in [ref]

## v1.10.18 (2024-08-22)

* Eval type fix in V1 by a contributor in [ref]
* Add `to_lower_camel` to `__all__` in `utils.py` by a contributor (direct commit)
* Fix `mypy` v1 plugin for mypy 1.11 release by a contributor in [ref]
* Fix discriminator key used when discriminator has alias and `.schema(by_alias=False)` by a contributor in [ref]

## v1.10.17 (2024-06-20)

* Advertise Python 3.12 for 1.10.x! Part Deux by a contributor in [ref]
* Mirrored modules in `v1` namespace to fix typing and object resolution in python>3.11 by a contributor in [ref]
* setup: remove upper bound from python_requires by a contributor in [ref]

## v1.10.16 (2024-06-11)

* Specify recursive_guard as kwarg in FutureRef._evaluate by a contributor in [ref]
* Fix mypy v1 plugin for upcoming mypy release by @ cdce8p in [ref]
* Import modules/objects directly from v1 namespace by a contributor in [ref]

## v1.10.15 (2024-04-03)

* Add pydantic.v1 namespace to Pydantic v1 by a contributor in [ref]
* Relax version of typing-extensions for V1 by a contributor in [ref]
* patch fix for mypy by a contributor in [ref]

## v1.10.14 (2024-01-19)

* Update install.md by a contributor in [ref]
* Fix ci to only deploy docs on release by a contributor in [ref]
* Ubuntu fixes for V1 by a contributor in [ref] and [ref]
* Fix cached_property handling in dataclasses when copied by a contributor in [ref]

## v1.10.13 (2023-09-27)

* Fix: Add max length check to `pydantic.validate_email`, [ref] by a contributor
* Docs: Fix pip commands to install v1, [ref] by a contributor

## v1.10.12 (2023-07-24)

* Fixes the `maxlen` property being dropped on `deque` validation. Happened only if the deque item has been typed. Changes the `_validate_sequence_like` func, [[ref]]([ref]) by a contributor

## v1.10.11 (2023-07-04)

* Importing create_model in tools.py through relative path instead of absolute path - so that it doesn't import V2 code when copied over to V2 branch, [[ref]]([ref]) by a contributor

## v1.10.10 (2023-06-30)

* Add Pydantic `Json` field support to settings management, [[ref]]([ref]) by a contributor
* Fixed literal validator errors for unhashable values, [[ref]]([ref]) by a contributor
* Fixed bug with generics receiving forward refs, [[ref]]([ref]) by a contributor
* Update install method of FastAPI for internal tests in CI, [[ref]]([ref]) by a contributor

## v1.10.9 (2023-06-07)

* Fix trailing zeros not ignored in Decimal validation, [[ref]]([ref]) by a contributor
* Fix mypy plugin for v1.4.0, [[ref]]([ref]) by a contributor
* Add future and past date hypothesis strategies, [[ref]]([ref]) by a contributor
* Discourage usage of Cython 3 with Pydantic 1.x, [[ref]]([ref]) by a contributor

## v1.10.8 (2023-05-23)

* Fix a bug in `Literal` usage with `typing-extension==4.6.0`, [[ref]]([ref]) by a contributor
* This solves the (closed) issue [[ref]]([ref]) where aliased fields that use discriminated union fail to validate when the data contains the non-aliased field name, [[ref]]([ref]) by a contributor
* Update email-validator dependency to >=2.0.0post2, [[ref]]([ref]) by a contributor
* update `AnyClassMethod` for changes in [[ref]]([ref]), [[ref]]([ref]) by a contributor

## v1.10.7 (2023-03-22)

* Fix creating schema from model using `ConstrainedStr` with `regex` as dict key, [[ref]]([ref]) by a contributor
* Address bug in mypy plugin caused by explicit_package_bases=True, [[ref]]([ref]) by a contributor
* Add implicit defaults in the mypy plugin for Field with no default argument, [[ref]]([ref]) by a contributor
* Fix schema generated for Enum values used as Literals in discriminated unions, [[ref]]([ref]) by a contributor
* Fix mypy failures caused by the pydantic mypy plugin when users define `from_orm` in their own classes, [[ref]]([ref]) by a contributor
* Fix `InitVar` usage with pydantic dataclasses, mypy version `1.1.1` and the custom mypy plugin, [[ref]]([ref]) by a contributor

## v1.10.6 (2023-03-08)

* Implement logic to support creating validators from non standard callables by using defaults to identify them and unwrapping `functools.partial` and `functools.partialmethod` when checking the signature, [[ref]]([ref]) by a contributor
* Fix mypy plugin for v1.1.1, and fix `dataclass_transform` decorator for pydantic dataclasses, [[ref]]([ref]) by a contributor
* Raise `ValidationError`, not `ConfigError`, when a discriminator value is unhashable, [[ref]]([ref]) by a contributor

## v1.10.5 (2023-02-15)

* Fix broken parametrized bases handling with `GenericModel`s with complex sets of models, [[ref]]([ref]) by a contributor
* Invalidate mypy cache if plugin config changes, [[ref]]([ref]) by a contributor
* Fix `RecursionError` when deep-copying dataclass types wrapped by pydantic, [[ref]]([ref]) by a contributor
* Fix `X | Y` union syntax breaking `GenericModel`, [[ref]]([ref]) by a contributor
* Switch coverage badge to show coverage for this branch/release, [[ref]]([ref]) by a contributor

## v1.10.4 (2022-12-30)

* Change dependency to `typing-extensions>=4.2.0`, [[ref]]([ref]) by a contributor

## v1.10.3 (2022-12-29)

**NOTE: v1.10.3 was ["yanked"](https://pypi.org/help/#yanked) from PyPI due to [[ref]]([ref]) which is fixed in v1.10.4**

* fix parsing of custom root models, [[ref]]([ref]) by a contributor
* fix: use dataclass proxy for frozen or empty dataclasses, [[ref]]([ref]) by a contributor
* Fix `schema` and `schema_json` on models where a model instance is a one of default values, [[ref]]([ref]) by a contributor
* Add Jina AI to sponsors on docs index page, [[ref]]([ref]) by a contributor
* fix: support assignment on `DataclassProxy`, [[ref]]([ref]) by a contributor
* Add `postgresql+psycopg` as allowed scheme for `PostgreDsn` to make it usable with SQLAlchemy 2, [[ref]]([ref]) by a contributor
* Allow dict schemas to have both `patternProperties` and `additionalProperties`, [[ref]]([ref]) by a contributor
* Fixes error passing None for optional lists with `unique_items`, [[ref]]([ref]) by a contributor
* Fix `GenericModel` with `Callable` param raising a `TypeError`, [[ref]]([ref]) by a contributor
* Fix field regex with `StrictStr` type annotation, [[ref]]([ref]) by a contributor
* Correct `dataclass_transform` keyword argument name from `field_descriptors` to `field_specifiers`, [[ref]]([ref]) by a contributor
* fix: avoid multiple calls of `__post_init__` when dataclasses are inherited, [[ref]]([ref]) by a contributor
* Reduce the size of binary wheels, [[ref]]([ref]) by a contributor

## v1.10.2 (2022-09-05)

* **Revert Change:** Revert percent encoding of URL parts which was originally added in [[ref]]([ref]), [[ref]]([ref]) by a contributor
* Prevent long (length > `4_300`) strings/bytes as input to int fields, see
  [[ref]]([ref]) and
  [CVE-2020-10735](https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2020-10735), [[ref]]([ref]) by a contributor
* fix: dataclass wrapper was not always called, [[ref]]([ref]) by a contributor
* Use `tomllib` on Python 3.11 when parsing `mypy` configuration, [[ref]]([ref]) by a contributor
* Basic fix of `GenericModel` cache to detect order of arguments in `Union` models, [[ref]]([ref]) by a contributor
* Fix mypy plugin when using bare types like `list` and `dict` as `default_factory`, [[ref]]([ref]) by a contributor

## v1.10.1 (2022-08-31)

* Add `__hash__` method to `pydantic.color.Color` class, [[ref]]([ref]) by a contributor

## v1.10.0 (2022-08-30)

* Refactor the whole *pydantic* `dataclass` decorator to really act like its standard lib equivalent.
  It hence keeps `__eq__`, `__hash__`, ... and makes comparison with its non-validated version possible.
  It also fixes usage of `frozen` dataclasses in fields and usage of `default_factory` in nested dataclasses.
  The support of `Config.extra` has been added.
  Finally, config customization directly via a `dict` is now possible, [[ref]]([ref]) by a contributor
  <br/><br/>
  **BREAKING CHANGES:**
    * The `compiled` boolean (whether *pydantic* is compiled with cython) has been moved from `main.py` to `version.py`
    * Now that `Config.extra` is supported, `dataclass` ignores by default extra arguments (like `BaseModel`)
* Fix PEP487 `__set_name__` protocol in `BaseModel` for PrivateAttrs, [[ref]]([ref]) by a contributor
* Allow for custom parsing of environment variables via `parse_env_var` in `Config`, [[ref]]([ref]) by a contributor
* Rename `master` to `main`, [[ref]]([ref]) by a contributor
* Fix `StrictStr` does not raise `ValidationError` when `max_length` is present in `Field`, [[ref]]([ref]) by a contributor
* Make `SecretStr` and `SecretBytes` hashable, [[ref]]([ref]) by a contributor
* Fix `StrictBytes` does not raise `ValidationError` when `max_length` is present in `Field`, [[ref]]([ref]) by a contributor
* Add support for bare `type`, [[ref]]([ref]) by a contributor
* Support Python 3.11, including binaries for 3.11 in PyPI, [[ref]]([ref]) by a contributor
* Add support for `re.Pattern`, [[ref]]([ref]) by a contributor
* Fix `__post_init_post_parse__` is incorrectly passed keyword arguments when no `__post_init__` is defined, [[ref]]([ref]) by a contributor
* Fix implicitly importing `ForwardRef` and `Callable` from `pydantic.typing` instead of `typing` and also expose `MappingIntStrAny`, [[ref]]([ref]) by a contributor
* remove `Any` types from the `dataclass` decorator so it can be used with the `disallow_any_expr` mypy option, [[ref]]([ref]) by a contributor
* moved repo to `pydantic/pydantic`, [[ref]]([ref]) by a contributor
* fix "extra fields not permitted" error when dataclass with `Extra.forbid` is validated multiple times, [[ref]]([ref]) by a contributor
* Add Python 3.9 and 3.10 examples to docs, [[ref]]([ref]) by a contributor
* Discriminated union models now use `oneOf` instead of `anyOf` when generating OpenAPI schema definitions, [[ref]]([ref]) by a contributor
* Allow type checkers to infer inner type of `Json` type. `Json[list[str]]` will be now inferred as `list[str]`,
  `Json[Any]` should be used instead of plain `Json`.
  Runtime behaviour is not changed, [[ref]]([ref]) by a contributor
* Allow empty string aliases by using a `alias is not None` check, rather than `bool(alias)`, [[ref]]([ref]) by a contributor
* Update `ForwardRef`s in `Field.outer_type_`, [[ref]]([ref]) by a contributor
* The use of `__dataclass_transform__` has been replaced by `typing_extensions.dataclass_transform`, which is the preferred way to mark pydantic models as a dataclass under [PEP 681](https://peps.python.org/pep-0681/), [[ref]]([ref]) by a contributor
* Use parent model's `Config` when validating nested `NamedTuple` fields, [[ref]]([ref]) by a contributor
* Update `BaseModel.construct` to work with aliased Fields, [[ref]]([ref]) by a contributor
* Catch certain raised errors in `smart_deepcopy` and revert to `deepcopy` if so, [[ref]]([ref]) by a contributor
* Add `Config.anystr_upper` and `to_upper` kwarg to constr and conbytes, [[ref]]([ref]) by a contributor
* Fix JSON schema for `set` and `frozenset` when they include default values, [[ref]]([ref]) by a contributor
* Teach the mypy plugin that methods decorated by `@validator` are classmethods, [[ref]]([ref]) by a contributor
* Improve mypy plugin's ability to detect required fields, [[ref]]([ref]) by a contributor
* Support fields of type `Type[]` in schema, [[ref]]([ref]) by a contributor
* Add `default` value in JSON Schema when `const=True`, [[ref]]([ref]) by a contributor
* Adds reserved word check to signature generation logic, [[ref]]([ref]) by a contributor
* Fix Json strategy failure for the complex nested field, [[ref]]([ref]) by a contributor
* Add JSON-compatible float constraint `allow_inf_nan`, [[ref]]([ref]) by a contributor
* Remove undefined behaviour when `env_prefix` had characters in common with `env_nested_delimiter`, [[ref]]([ref]) by a contributor
* Support generics model with `create_model`, [[ref]]([ref]) by a contributor
* allow submodels to overwrite extra field info, [[ref]]([ref]) by a contributor
* Document and test structural pattern matching ([PEP 636](https://peps.python.org/pep-0636/)) on `BaseModel`, [[ref]]([ref]) by a contributor
* Fix incorrect deserialization of python timedelta object to ISO 8601 for negative time deltas.
  Minus was serialized in incorrect place ("P-1DT23H59M59.888735S" instead of correct "-P1DT23H59M59.888735S"), [[ref]]([ref]) by a contributor
* Fix validation of discriminated union fields with an alias when passing a model instance, [[ref]]([ref]) by a contributor
* Add a CockroachDsn type to validate CockroachDB connection strings. The type
  supports the following schemes: `cockroachdb`, `cockroachdb+psycopg2` and `cockroachdb+asyncpg`, [[ref]]([ref]) by a contributor
* Fix MyPy plugin to not override pre-existing `__init__` method in models, [[ref]]([ref]) by a contributor
* Fix mypy version checking, [[ref]]([ref]) by a contributor
* support overwriting dunder attributes of `BaseModel` instances, [[ref]]([ref]) by a contributor
* Added `ConstrainedDate` and `condate`, [[ref]]([ref]) by a contributor
* Support `kw_only` in dataclasses, [[ref]]([ref]) by a contributor
* Add comparison method for `Color` class, [[ref]]([ref]) by a contributor
* Drop support for python3.6, associated cleanup, [[ref]]([ref]) by a contributor
* created new function `to_lower_camel()` for "non pascal case" camel case, [[ref]]([ref]) by a contributor
* Add checks to `default` and `default_factory` arguments in Mypy plugin, [[ref]]([ref]) by a contributor
* fix mangling of `inspect.signature` for `BaseModel`, [[ref]]([ref]) by a contributor
* Adds the `SecretField` abstract class so that all the current and future secret fields like `SecretStr` and `SecretBytes` will derive from it, [[ref]]([ref]) by a contributor
* Support multi hosts validation in `PostgresDsn`, [[ref]]([ref]) by a contributor
* Fix parsing of very small numeric timedelta values, [[ref]]([ref]) by a contributor
* Update `SecretsSettingsSource` to respect `config.case_sensitive`, [[ref]]([ref]) by a contributor
* Add MongoDB network data source name (DSN) schema, [[ref]]([ref]) by a contributor
* Add support for multiple dotenv files, [[ref]]([ref]) by a contributor
* Raise an explicit `ConfigError` when multiple fields are incorrectly set for a single validator, [[ref]]([ref]) by a contributor
* Allow ellipsis on `Field`s inside `Annotated` for `TypedDicts` required, [[ref]]([ref]) by a contributor
* Catch overflow errors in `int_validator`, [[ref]]([ref]) by a contributor
* Adds a `__rich_repr__` method to `Representation` class which enables pretty printing with [Rich](https://github.com/willmcgugan/rich), [[ref]]([ref]) by a contributor
* Add percent encoding in `AnyUrl` and descendent types, [[ref]]([ref]) by a contributor
* `validate_arguments` decorator now supports `alias`, [[ref]]([ref]) by a contributor
* Avoid `__dict__` and `__weakref__` attributes in `AnyUrl` and IP address fields, [[ref]]([ref]) by a contributor
* Add ability to use `Final` in a field type annotation, [[ref]]([ref]) by a contributor
* Update requirement to `typing_extensions>=4.1.0` to guarantee `dataclass_transform` is available, [[ref]]([ref]) by a contributor
* Add Explosion and AWS to main sponsors, [[ref]]([ref]) by a contributor
* Update documentation for `copy_on_model_validation` to reflect recent changes, [[ref]]([ref]) by a contributor
* Runtime warning if `__slots__` is passed to `create_model`, `__slots__` is then ignored, [[ref]]([ref]) by a contributor
* Add type hints to `BaseSettings.Config` to avoid mypy errors, also correct mypy version compatibility notice in docs, [[ref]]([ref]) by a contributor

## v1.10.0b1 (2022-08-24)

Pre-release, see [the GitHub release]([ref]) for details.

## v1.10.0a2 (2022-08-24)

Pre-release, see [the GitHub release]([ref]) for details.

## v1.10.0a1 (2022-08-22)

Pre-release, see [the GitHub release]([ref]) for details.

## v1.9.2 (2022-08-11)

**Revert Breaking Change**: *v1.9.1* introduced a breaking change where model fields were
deep copied by default, this release reverts the default behaviour to match *v1.9.0* and before,
while also allow deep-copy behaviour via `copy_on_model_validation = 'deep'`. See [[ref]]([ref]) for more information.

* Allow for shallow copies of model fields, `Config.copy_on_model_validation` is now a str which must be
  `'none'`, `'deep'`, or `'shallow'` corresponding to not copying, deep copy & shallow copy; default `'shallow'`,
  [[ref]]([ref]) by a contributor

## v1.9.1 (2022-05-19)

Thank you to pydantic's sponsors:
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor,
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor,
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor,
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor
for their kind support.

* Limit the size of `generics._generic_types_cache` and `generics._assigned_parameters`
  to avoid unlimited increase in memory usage, [[ref]]([ref]) by a contributor
* Add Jupyverse and FPS as Jupyter projects using pydantic, [[ref]]([ref]) by a contributor
* Speedup `__isinstancecheck__` on pydantic models when the type is not a model, may also avoid memory "leaks", [[ref]]([ref]) by a contributor
* Fix in-place modification of `FieldInfo` that caused problems with PEP 593 type aliases, [[ref]]([ref]) by a contributor
* Add support for autocomplete in VS Code via `__dataclass_transform__` when using `pydantic.dataclasses.dataclass`, [[ref]]([ref]) by a contributor
* Remove benchmarks from codebase and docs, [[ref]]([ref]) by a contributor
* Typing checking with pyright in CI, improve docs on vscode/pylance/pyright, [[ref]]([ref]) by a contributor
* Fix nested Python dataclass schema regression, [[ref]]([ref]) by a contributor
* Update documentation about lazy evaluation of sources for Settings, [[ref]]([ref]) by a contributor
* Prevent subclasses of bytes being converted to bytes, [[ref]]([ref]) by a contributor
* Fixed "error checking inheritance of" when using PEP585 and PEP604 type hints, [[ref]]([ref]) by a contributor
* Allow self referencing `ClassVar`s in models, [[ref]]([ref]) by a contributor
* **Breaking Change, see [[ref]]([ref])**: Fix issue with self-referencing dataclass, [[ref]]([ref]) by a contributor
* Include non-standard port numbers in rendered URLs, [[ref]]([ref]) by a contributor
* `Config.copy_on_model_validation` does a deep copy and not a shallow one, [[ref]]([ref]) by a contributor
* fix: clarify that discriminated unions do not support singletons, [[ref]]([ref]) by a contributor
* Add `read_text(encoding='utf-8')` for `setup.py`, [[ref]]([ref]) by a contributor
* Fix JSON Schema generation for Discriminated Unions within lists, [[ref]]([ref]) by a contributor

## v1.9.0 (2021-12-31)

Thank you to pydantic's sponsors:
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor,
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor,
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor
for their kind support.

### Highlights

* add Python 3.10 support, [[ref]]([ref]) by a contributor
* [Discriminated unions](https://pydantic.dev/docs/validation/1.10/usage/types/#discriminated-unions-aka-tagged-unions), [[ref]]([ref]) by a contributor
* [`Config.smart_union` for better union logic](https://pydantic.dev/docs/validation/1.10/usage/model_config/#smart-union), [[ref]]([ref]) by a contributor
* Binaries for Macos M1 CPUs, [[ref]]([ref]) by a contributor
* Complex types can be set via [nested environment variables](https://pydantic.dev/docs/validation/1.10/usage/settings/#parsing-environment-variable-values), e.g. `foo___bar`, [[ref]]([ref]) by a contributor
* add a dark mode to *pydantic* documentation, [[ref]]([ref]) by a contributor
* Add support for autocomplete in VS Code via `__dataclass_transform__`, [[ref]]([ref]) by a contributor
* Add "exclude" as a field parameter so that it can be configured using model config, [[ref]]([ref]) by a contributor

### v1.9.0 (2021-12-31) Changes

* Apply `update_forward_refs` to `Config.json_encodes` prevent name clashes in types defined via strings, [[ref]]([ref]) by a contributor
* Extend pydantic's mypy plugin to support mypy versions `0.910`, `0.920`, `0.921` & `0.930`, [[ref]]([ref]) & [[ref]]([ref]) by a contributor, a contributor, a contributor

### v1.9.0a2 (2021-12-24) Changes

* support generic models with discriminated union, [[ref]]([ref]) by a contributor
* keep old behaviour of `json()` by default, [[ref]]([ref]) by a contributor
* Removed typing-only `__root__` attribute from `BaseModel`, [[ref]]([ref]) by a contributor
* Build Python 3.10 wheels, [[ref]]([ref]) by a contributor
* Fix display of `extra` fields with model `__repr__`, [[ref]]([ref]) by a contributor
* models copied via `Config.copy_on_model_validation` always have all fields, [[ref]]([ref]) by a contributor
* nested ORM from nested dictionaries, [[ref]]([ref]) by a contributor
* fix link to discriminated union section by a contributor

### v1.9.0a1 (2021-12-18) Changes

* Add support for `Decimal`-specific validation configurations in `Field()`, additionally to using `condecimal()`,
  to allow better support from editors and tooling, [[ref]]([ref]) by a contributor
* Add `arm64` binaries suitable for MacOS with an M1 CPU to PyPI, [[ref]]([ref]) by a contributor
* Fix issue where `None` was considered invalid when using a `Union` type containing `Any` or `object`, [[ref]]([ref]) by a contributor
* When generating field schema, pass optional `field` argument (of type
  `pydantic.fields.ModelField`) to `__modify_schema__()` if present, [[ref]]([ref]) by a contributor
* Fix issue when pydantic fail to parse `typing.ClassVar` string type annotation, [[ref]]([ref]) by a contributor
* Mention Python >= 3.9.2 as an alternative to `typing_extensions.TypedDict`, [[ref]]([ref]) by a contributor
* Changed the validator method name in the [Custom Errors example](https://pydantic.dev/docs/validation/1.10/usage/models/#custom-errors)
  to more accurately describe what the validator is doing; changed from `name_must_contain_space` to `value_must_equal_bar`, [[ref]]([ref]) by a contributor
* Add `AmqpDsn` class, [[ref]]([ref]) by a contributor
* Always use `Enum` value as default in generated JSON schema, [[ref]]([ref]) by a contributor
* Add support for Mypy 0.920, [[ref]]([ref]) by a contributor
* `validate_arguments` now supports `extra` customization (used to always be `Extra.forbid`), [[ref]]([ref]) by a contributor
* Complex types can be set by nested environment variables, [[ref]]([ref]) by a contributor
* Fix mypy plugin to collect fields based on `pydantic.utils.is_valid_field` so that it ignores untyped private variables, [[ref]]([ref]) by a contributor
* fix `validate_arguments` issue with `Config.validate_all`, [[ref]]([ref]) by a contributor
* avoid dict coercion when using dict subclasses as field type, [[ref]]([ref]) by a contributor
* add support for `object` type, [[ref]]([ref]) by a contributor
* Updates pydantic dataclasses to keep `_special` properties on parent classes, [[ref]]([ref]) by a contributor
* Add a `TypedDict` class for error objects, [[ref]]([ref]) by a contributor
* Fix support for using a subclass of an annotation as a default, [[ref]]([ref]) by a contributor
* make `create_model_from_typeddict` mypy compliant, [[ref]]([ref]) by a contributor
* Make multiple inheritance work when using `PrivateAttr`, [[ref]]([ref]) by a contributor
* Parse environment variables as JSON, if they have a `Union` type with a complex subfield, [[ref]]([ref]) by a contributor
* Prevent `StrictStr` permitting `Enum` values where the enum inherits from `str`, [[ref]]([ref]) by a contributor
* Make `SecretsSettingsSource` parse values being assigned to fields of complex types when sourced from a secrets file,
  just as when sourced from environment variables, [[ref]]([ref]) by a contributor
* add a dark mode to *pydantic* documentation, [[ref]]([ref]) by a contributor
* Make `pydantic-mypy` plugin compatible with `pyproject.toml` configuration, consistent with `mypy` changes.
  See the [doc](https://pydantic.dev/docs/validation/1.10/extras/mypy_plugin/) for more information, [[ref]]([ref]) by a contributor
* add Python 3.10 support, [[ref]]([ref]) by a contributor
* Correctly parse generic models with `Json[T]`, [[ref]]([ref]) by a contributor
* Update contrib docs re: Python version to use for building docs, [[ref]]([ref]) by a contributor
* Clarify documentation about *pydantic*'s support for custom validation and strict type checking,
  despite *pydantic* being primarily a parsing library, [[ref]]([ref]) by a contributor
* Fix schema generation for `Deque` fields, [[ref]]([ref]) by a contributor
* fix an edge case when mixing constraints and `Literal`, [[ref]]([ref]) by a contributor
* Fix postponed annotation resolution for `NamedTuple` and `TypedDict` when they're used directly as the type of fields
  within Pydantic models, [[ref]]([ref]) by a contributor
* Fix bug when `mypy` plugin fails on `construct` method call for `BaseSettings` derived classes, [[ref]]([ref]) by a contributor
* Add function overloading for a `pydantic.create_model` function, [[ref]]([ref]) by a contributor
* Fix mypy plugin issue with self field declaration, [[ref]]([ref]) by a contributor
* The colon at the end of the line "The fields which were supplied when user was initialised:" suggests that the code following it is related.
  Changed it to a period, [[ref]]([ref]) by a contributor
* Renamed variable `schema` to `schema_` to avoid shadowing of global variable name, [[ref]]([ref]) by a contributor
* Add support for autocomplete in VS Code via `__dataclass_transform__`, [[ref]]([ref]) by a contributor
* add missing type annotations in `BaseConfig` and handle `max_length = 0`, [[ref]]([ref]) by a contributor
* Change `orm_mode` checking to allow recursive ORM mode parsing with dicts, [[ref]]([ref]) by a contributor
* Add episode 313 of the *Talk Python To Me* podcast, where Michael Kennedy and Samuel Colvin discuss Pydantic, to the docs, [[ref]]([ref]) by a contributor
* fix JSON schema generation when a field is of type `NamedTuple` and has a default value, [[ref]]([ref]) by a contributor
* `Enum` fields now properly support extra kwargs in schema generation, [[ref]]([ref]) by a contributor
* **Breaking Change, see [[ref]]([ref])**: Make serialization of referenced pydantic models possible, [[ref]]([ref]) by a contributor
* Add `uniqueItems` option to `ConstrainedList`, [[ref]]([ref]) by a contributor
* Try to evaluate forward refs automatically at model creation, [[ref]]([ref]) by a contributor
* Switch docs preview and coverage display to use [smokeshow](https://smokeshow.helpmanual.io/), [[ref]]([ref]) by a contributor
* Add `__version__` attribute to pydantic module, [[ref]]([ref]) by a contributor
* Add `postgresql+asyncpg`, `postgresql+pg8000`, `postgresql+psycopg2`, `postgresql+psycopg2cffi`, `postgresql+py-postgresql`
  and `postgresql+pygresql` schemes for `PostgresDsn`, [[ref]]([ref]) by a contributor
* Enable the Hypothesis plugin to generate a constrained decimal when the `decimal_places` argument is specified, [[ref]]([ref]) by a contributor
* Allow `collections.abc.Callable` to be used as type in Python 3.9, [[ref]]([ref]) by a contributor
* Documentation update how to custom compile pydantic when using pip install, small change in `setup.py`
  to allow for custom CFLAGS when compiling, [[ref]]([ref]) by a contributor
* remove side effect of `default_factory` to run it only once even if `Config.validate_all` is set, [[ref]]([ref]) by a contributor
* Add lookahead to ip regexes for `AnyUrl` hosts. This allows urls with DNS labels
  looking like IPs to validate as they are perfectly valid host names, [[ref]]([ref]) by a contributor
* Set `minItems` and `maxItems` in generated JSON schema for fixed-length tuples, [[ref]]([ref]) by a contributor
* Add `strict` argument to `conbytes`, [[ref]]([ref]) by a contributor
* Support user defined generic field types in generic models, [[ref]]([ref]) by a contributor
* Add an example and a short explanation of subclassing `GetterDict` to docs, [[ref]]([ref]) by a contributor
* add `KafkaDsn` type, `HttpUrl` now has default port 80 for http and 443 for https, [[ref]]([ref]) by a contributor
* Add `PastDate` and `FutureDate` types, [[ref]]([ref]) by a contributor
* Support generating schema for `Generic` fields with subtypes, [[ref]]([ref]) by a contributor
* fix(encoder): serialize `NameEmail` to str, [[ref]]([ref]) by a contributor
* add `Config.smart_union` to prevent coercion in `Union` if possible, see
 [the doc](https://pydantic.dev/docs/validation/1.10/usage/model_config/#smart-union) for more information, [[ref]]([ref]) by a contributor
* Add ability to use `typing.Counter` as a model field type, [[ref]]([ref]) by a contributor
* Add parameterised subclasses to `__bases__` when constructing new parameterised classes, so that `A <: B => A[int] <: B[int]`, [[ref]]([ref]) by a contributor
* Create `FileUrl` type that allows URLs that conform to [RFC 8089](https://tools.ietf.org/html/rfc8089#section-2).
  Add `host_required` parameter, which is `True` by default (`AnyUrl` and subclasses), `False` in `RedisDsn`, `FileUrl`, [[ref]]([ref]) by a contributor
* add `confrozenset()`, analogous to `conset()` and `conlist()`, [[ref]]([ref]) by a contributor
* stop calling parent class `root_validator` if overridden, [[ref]]([ref]) by a contributor
* Add `repr` (defaults to `True`) parameter to `Field`, to hide it from the default representation of the `BaseModel`, [[ref]]([ref]) by a contributor
* Accept empty query/fragment URL parts, [[ref]]([ref]) by a contributor

## v1.8.2 (2021-05-11)

!!! warning
    A security vulnerability, level "moderate" is fixed in v1.8.2. Please upgrade **ASAP**.
    See security advisory [CVE-2021-29510]([ref])

* **Security fix:** Fix `date` and `datetime` parsing so passing either `'infinity'` or `float('inf')`
  (or their negative values) does not cause an infinite loop,
  see security advisory [CVE-2021-29510]([ref])
* fix schema generation with Enum by generating a valid name, [[ref]]([ref]) by a contributor
* fix JSON schema generation with a `Literal` of an enum member, [[ref]]([ref]) by a contributor
* Fix bug with configurations declarations that are passed as
  keyword arguments during class creation, [[ref]]([ref]) by a contributor
* Allow passing `json_encoders` in class kwargs, [[ref]]([ref]) by a contributor
* support arbitrary types with custom `__eq__`, [[ref]]([ref]) by a contributor
* support `Annotated` in `validate_arguments` and in generic models with Python 3.9, [[ref]]([ref]) by a contributor

## v1.8.1 (2021-03-03)

Bug fixes for regressions and new features from `v1.8`

* allow elements of `Config.field` to update elements of a `Field`, [[ref]]([ref]) by a contributor
* fix validation with a `BaseModel` field and a custom root type, [[ref]]([ref]) by a contributor
* expose `Pattern` encoder to `fastapi`, [[ref]]([ref]) by a contributor
* enable the Hypothesis plugin to generate a constrained float when the `multiple_of` argument is specified, [[ref]]([ref]) by a contributor
* Avoid `RecursionError` when using some types like `Enum` or `Literal` with generic models, [[ref]]([ref]) by a contributor
* do not overwrite declared `__hash__` in subclasses of a model, [[ref]]([ref]) by a contributor
* fix `mypy` complaints on `Path` and `UUID` related custom types, [[ref]]([ref]) by a contributor
* Support properly variable length tuples of compound types, [[ref]]([ref]) by a contributor

## v1.8 (2021-02-26)

Thank you to pydantic's sponsors:
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor,
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor,
a contributor, a contributor
for their kind support.

### Highlights

* [Hypothesis plugin](https://pydantic.dev/docs/validation/1.10/extras/hypothesis_plugin/) for testing, [[ref]]([ref]) by a contributor
* support for [`NamedTuple` and `TypedDict`](https://pydantic.dev/docs/validation/1.10/usage/types/#annotated-types), [[ref]]([ref]) by a contributor
* Support [`Annotated` hints on model fields](https://pydantic.dev/docs/validation/1.10/usage/schema/#typingannotated-fields), [[ref]]([ref]) by a contributor
* [`frozen` parameter on `Config`](https://pydantic.dev/docs/validation/1.10/usage/model_config/) to allow models to be hashed, [[ref]]([ref]) by a contributor

### Changes

* **Breaking Change**, remove old deprecation aliases from v1, [[ref]]([ref]) by a contributor:
    * remove notes on migrating to v1 in docs
    * remove `Schema` which was replaced by `Field`
    * remove `Config.case_insensitive` which was replaced by `Config.case_sensitive` (default `False`)
    * remove `Config.allow_population_by_alias` which was replaced by `Config.allow_population_by_field_name`
    * remove `model.fields` which was replaced by `model.__fields__`
    * remove `model.to_string()` which was replaced by `str(model)`
    * remove `model.__values__` which was replaced by `model.__dict__`
* **Breaking Change:** always validate only first sublevel items with `each_item`.
  There were indeed some edge cases with some compound types where the validated items were the last sublevel ones, [[ref]]([ref]) by a contributor
* Update docs extensions to fix local syntax highlighting, [[ref]]([ref]) by a contributor
* fix: allow `utils.lenient_issubclass` to handle `typing.GenericAlias` objects like `list[str]` in Python >= 3.9, [[ref]]([ref]) by a contributor
* Improve field declaration for *pydantic* `dataclass` by allowing the usage of *pydantic* `Field` or `'metadata'` kwarg of `dataclasses.field`, [[ref]]([ref]) by a contributor
* Making `typing-extensions` a required dependency, [[ref]]([ref]) by a contributor
* Make `resolve_annotations` more lenient, allowing for missing modules, [[ref]]([ref]) by a contributor
* Allow configuring models through class kwargs, [[ref]]([ref]) by a contributor
* Prevent `Mapping` subclasses from always being coerced to `dict`, [[ref]]([ref]) by a contributor
* fix: allow `None` for type `Optional[conset / conlist]`, [[ref]]([ref]) by a contributor
* Support empty tuple type, [[ref]]([ref]) by a contributor
* fix: `python_requires` metadata to require >=3.6.1, [[ref]]([ref]) by a contributor
* Properly encode `Decimal` with, or without any decimal places, [[ref]]([ref]) by a contributor
* fix: update `__fields_set__` in `BaseModel.copy(update=…)`, [[ref]]([ref]) by a contributor
* fix: keep order of fields with `BaseModel.construct()`, [[ref]]([ref]) by a contributor
* Support generating schema for Generic fields, [[ref]]([ref]) by a contributor
* Fix `validate_decorator` so `**kwargs` doesn't exclude values when the keyword
  has the same name as the `*args` or `**kwargs` names, [[ref]]([ref]) by a contributor
* Prevent overriding positional arguments with keyword arguments in
  `validate_arguments`, as per behaviour with native functions, [[ref]]([ref]) by a contributor
* add documentation for `con*` type functions, [[ref]]([ref]) by a contributor
* Support custom root type (aka `__root__`) when using `parse_obj()` with nested models, [[ref]]([ref]) by a contributor
* Support custom root type (aka `__root__`) with `from_orm()`, [[ref]]([ref]) by a contributor
* ensure cythonized functions are left untouched when creating models, based on [[ref]]([ref]) by a contributor, [[ref]]([ref]) by a contributor
* Resolve forward refs for stdlib dataclasses converted into *pydantic* ones, [[ref]]([ref]) by a contributor
* Add support for `NamedTuple` and `TypedDict` types.
  Those two types are now handled and validated when used inside `BaseModel` or *pydantic* `dataclass`.
  Two utils are also added `create_model_from_namedtuple` and `create_model_from_typeddict`, [[ref]]([ref]) by a contributor
* Do not ignore annotated fields when type is `Union[Type[...], ...]`, [[ref]]([ref]) by a contributor
* Raise a user-friendly `TypeError` when a `root_validator` does not return a `dict` (e.g. `None`), [[ref]]([ref]) by a contributor
* Add a `FrozenSet[str]` type annotation to the `allowed_schemes` argument on the `strict_url` field type, [[ref]]([ref]) by a contributor
* add `allow_mutation` constraint to `Field`, [[ref]]([ref]) by a contributor
* Allow `Field` with a `default_factory` to be used as an argument to a function
  decorated with `validate_arguments`, [[ref]]([ref]) by a contributor
* Allow non-existent secrets directory by only issuing a warning, [[ref]]([ref]) by a contributor
* fix URL regex to parse fragment without query string, [[ref]]([ref]) by a contributor
* fix: ensure to always return one of the values in `Literal` field type, [[ref]]([ref]) by a contributor
* Support `typing.Annotated` hints on model fields. A `Field` may now be set in the type hint with `Annotated[..., Field(...)`; all other annotations are ignored but still visible with `get_type_hints(..., include_extras=True)`, [[ref]]([ref]) by a contributor
* Added `StrictBytes` type as well as `strict=False` option to `ConstrainedBytes`, [[ref]]([ref]) by a contributor
* added `Config.anystr_lower` and `to_lower` kwarg to `constr` and `conbytes`, [[ref]]([ref]) by a contributor
* Support plain `typing.Tuple` type, [[ref]]([ref]) by a contributor
* Add a bound method `validate` to functions decorated with `validate_arguments`
  to validate parameters without actually calling the function, [[ref]]([ref]) by a contributor
* Add the ability to customize settings sources (add / disable / change priority order), [[ref]]([ref]) by a contributor
* Fix mypy complaints about most custom *pydantic* types, [[ref]]([ref]) by a contributor
* Add a [Hypothesis](https://hypothesis.readthedocs.io/) plugin for easier [property-based testing](https://increment.com/testing/in-praise-of-property-based-testing/) with Pydantic's custom types - [usage details here](https://pydantic.dev/docs/validation/1.10/extras/hypothesis_plugin/), [[ref]]([ref]) by a contributor
* add validator for `None`, `NoneType` or `Literal[None]`, [[ref]]([ref]) by a contributor
* Handle properly fields of type `Callable` with a default value, [[ref]]([ref]) by a contributor
* Updated `create_model` return type annotation to return type which inherits from `__base__` argument, [[ref]]([ref]) by a contributor
* Add merged `json_encoders` inheritance, [[ref]]([ref]) by a contributor
* allow overwriting `ClassVar`s in sub-models without having to re-annotate them, [[ref]]([ref]) by a contributor
* add default encoder for `Pattern` type, [[ref]]([ref]) by a contributor
* Add `NonNegativeInt`, `NonPositiveInt`, `NonNegativeFloat`, `NonPositiveFloat`, [[ref]]([ref]) by a contributor
* Use % for percentage in string format of colors, [[ref]]([ref]) by a contributor
* Fixed issue causing `KeyError` to be raised when building schema from multiple `BaseModel` with the same names declared in separate classes, [[ref]]([ref]) by a contributor
* Add `rediss` (Redis over SSL) protocol to `RedisDsn`
  Allow URLs without `user` part (e.g., `rediss://:pass@localhost`), [[ref]]([ref]) by a contributor
* Add a new `frozen` boolean parameter to `Config` (default: `False`).
  Setting `frozen=True` does everything that `allow_mutation=False` does, and also generates a `__hash__()` method for the model. This makes instances of the model potentially hashable if all the attributes are hashable, [[ref]]([ref]) by a contributor
* fix schema generation with multiple Enums having the same name, [[ref]]([ref]) by a contributor
* Added support for 13/19 digits VISA credit cards in `PaymentCardNumber` type, [[ref]]([ref]) by a contributor
* fix: prevent `RecursionError` while using recursive `GenericModel`s, [[ref]]([ref]) by a contributor
* use `enum` for `typing.Literal` in JSON schema, [[ref]]([ref]) by a contributor
* Fix: some recursive models did not require `update_forward_refs` and silently behaved incorrectly, [[ref]]([ref]) by a contributor
* Fix bug where generic models with fields where the typevar is nested in another type `a: List[T]` are considered to be concrete. This allows these models to be subclassed and composed as expected, [[ref]]([ref]) by a contributor
* Add `Config.copy_on_model_validation` flag. When set to `False`, *pydantic* will keep models used as fields
  untouched on validation instead of reconstructing (copying) them, [[ref]]([ref]) by a contributor

## v1.7.4 (2021-05-11)

* **Security fix:** Fix `date` and `datetime` parsing so passing either `'infinity'` or `float('inf')`
  (or their negative values) does not cause an infinite loop,
  See security advisory [CVE-2021-29510]([ref])

## v1.7.3 (2020-11-30)

Thank you to pydantic's sponsors:
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor,
a contributor, a contributor for their kind support.

* fix: set right default value for required (optional) fields, [[ref]]([ref]) by a contributor
* fix: support `underscore_attrs_are_private` with generic models, [[ref]]([ref]) by a contributor
* fix: update all modified field values in `root_validator` when `validate_assignment` is on, [[ref]]([ref]) by a contributor
* Allow pickling of `pydantic.dataclasses.dataclass` dynamically created from a built-in `dataclasses.dataclass`, [[ref]]([ref]) by a contributor
* Fix a regression where Enum fields would not propagate keyword arguments to the schema, [[ref]]([ref]) by a contributor
* Ignore `__doc__` as private attribute when `Config.underscore_attrs_are_private` is set, [[ref]]([ref]) by a contributor

## v1.7.2 (2020-11-01)

* fix slow `GenericModel` concrete model creation, allow `GenericModel` concrete name reusing in module, [[ref]]([ref]) by a contributor
* keep the order of the fields when `validate_assignment` is set, [[ref]]([ref]) by a contributor
* forward all the params of the stdlib `dataclass` when converted into *pydantic* `dataclass`, [[ref]]([ref]) by a contributor

## v1.7.1 (2020-10-28)

Thank you to pydantic's sponsors:
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor
for their kind support.

* fix annotation of `validate_arguments` when passing configuration as argument, [[ref]]([ref]) by a contributor
* Fix mypy assignment error when using `PrivateAttr`, [[ref]]([ref]) by a contributor
* fix `underscore_attrs_are_private` causing `TypeError` when overriding `__init__`, [[ref]]([ref]) by a contributor
* Fixed regression introduced in v1.7 involving exception handling in field validators when `validate_assignment=True`, [[ref]]([ref]) by a contributor
* fix: *pydantic* `dataclass` can inherit from stdlib `dataclass`
  and `Config.arbitrary_types_allowed` is supported, [[ref]]([ref]) by a contributor

## v1.7 (2020-10-26)

Thank you to pydantic's sponsors:
a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor
for their kind support.

### Highlights

* Python 3.9 support, thanks a contributor
* [Private model attributes](https://pydantic.dev/docs/validation/1.10/usage/models/#private-model-attributes), thanks a contributor
* ["secrets files" support in `BaseSettings`](https://pydantic.dev/docs/validation/1.10/usage/settings/#secret-support), thanks a contributor
* [convert stdlib dataclasses to pydantic dataclasses and use stdlib dataclasses in models](https://pydantic.dev/docs/validation/1.10/usage/dataclasses/#stdlib-dataclasses-and-pydantic-dataclasses), thanks a contributor

### Changes

* **Breaking Change:** remove `__field_defaults__`, add `default_factory` support with `BaseModel.construct`.
  Use `.get_default()` method on fields in `__fields__` attribute instead, [[ref]]([ref]) by a contributor
* Rearrange CI to run linting as a separate job, split install recipes for different tasks, [[ref]]([ref]) by a contributor
* Allows subclasses of generic models to make some, or all, of the superclass's type parameters concrete, while
  also defining new type parameters in the subclass, [[ref]]([ref]) by a contributor
* Call validator with the correct `values` parameter type in `BaseModel.__setattr__`,
  when `validate_assignment = True` in model config, [[ref]]([ref]) by a contributor
* Force `fields.Undefined` to be a singleton object, fixing inherited generic model schemas, [[ref]]([ref]) by a contributor
* Include tests in source distributions, [[ref]]([ref]) by a contributor
* Add ability to use `min_length/max_length` constraints with secret types, [[ref]]([ref]) by a contributor
* Also check `root_validators` when `validate_assignment` is on, [[ref]]([ref]) by a contributor
* Fix const validators not running when custom validators are present, [[ref]]([ref]) by a contributor
* add `deque` to field types, [[ref]]([ref]) by a contributor
* add basic support for Python 3.9, [[ref]]([ref]) by a contributor
* Fix typo in the anchor of exporting_models.md#modelcopy and incorrect description, [[ref]]([ref]) by a contributor
* Added ability for `BaseSettings` to read "secret files", [[ref]]([ref]) by a contributor
* add `parse_raw_as` utility function, [[ref]]([ref]) by a contributor
* Support home directory relative paths for `dotenv` files (e.g. `~/.env`), [[ref]]([ref]) by a contributor
* Clarify documentation for `parse_file` to show that the argument
  should be a file *path* not a file-like object, [[ref]]([ref]) by a contributor
* Fix false positive from mypy plugin when a class nested within a `BaseModel` is named `Model`, [[ref]]([ref]) by a contributor
* add basic support of Pattern type in schema generation, [[ref]]([ref]) by a contributor
* Support custom title, description and default in schema of enums, [[ref]]([ref]) by a contributor
* Properly represent `Literal` Enums when `use_enum_values` is True, [[ref]]([ref]) by a contributor
* Allows timezone information to be added to strings to be formatted as time objects. Permitted formats are `Z` for UTC
  or an offset for absolute positive or negative time shifts. Or the timezone data can be omitted, [[ref]]([ref]) by a contributor
* Add stub `__init__` with Python 3.6 signature for `ForwardRef`, [[ref]]([ref]) by a contributor
* Fix behaviour with forward refs and optional fields in nested models, [[ref]]([ref]) by a contributor
* add `Enum` and `IntEnum` as valid types for fields, [[ref]]([ref]) by a contributor
* Change default value of `__module__` argument of `create_model` from `None` to `'pydantic.main'`.
  Set reference of created concrete model to it's module to allow pickling (not applied to models created in
  functions), [[ref]]([ref]) by a contributor
* Add private attributes support, [[ref]]([ref]) by a contributor
* add `config` to `@validate_arguments`, [[ref]]([ref]) by a contributor
* Allow descendant Settings models to override env variable names for the fields defined in parent Settings models with
  `env` in their `Config`. Previously only `env_prefix` configuration option was applicable, [[ref]]([ref]) by a contributor
* Support `ref_template` when creating schema `$ref`s, [[ref]]([ref]) by a contributor
* Add a `__call__` stub to `PyObject` so that mypy will know that it is callable, [[ref]]([ref]) by a contributor
* `pydantic.dataclasses.dataclass` decorator now supports built-in `dataclasses.dataclass`.
  It is hence possible to convert an existing `dataclass` easily to add Pydantic validation.
  Moreover nested dataclasses are also supported, [[ref]]([ref]) by a contributor

## v1.6.2 (2021-05-11)

* **Security fix:** Fix `date` and `datetime` parsing so passing either `'infinity'` or `float('inf')`
  (or their negative values) does not cause an infinite loop,
  See security advisory [CVE-2021-29510]([ref])

## v1.6.1 (2020-07-15)

* fix validation and parsing of nested models with `default_factory`, [[ref]]([ref]) by a contributor

## v1.6 (2020-07-11)

Thank you to pydantic's sponsors: a contributor, a contributor, a contributor, a contributor, and 1 anonymous sponsor for their kind support.

* Modify validators for `conlist` and `conset` to not have `always=True`, [[ref]]([ref]) by a contributor
* add port check to `AnyUrl` (can't exceed 65536) ports are 16 unsigned bits: `0 <= port <= 2**16-1` src: [rfc793 header format](https://tools.ietf.org/html/rfc793#section-3.1), [[ref]]([ref]) by a contributor
* Document default `regex` anchoring semantics, [[ref]]([ref]) by a contributor
* Use `chain.from_iterable` in class_validators.py. This is a faster and more idiomatic way of using `itertools.chain`.
  Instead of computing all the items in the iterable and storing them in memory, they are computed one-by-one and never
  stored as a huge list. This can save on both runtime and memory space, [[ref]]([ref]) by a contributor
* Add `conset()`, analogous to `conlist()`, [[ref]]([ref]) by a contributor
* make Pydantic errors (un)pickable, [[ref]]([ref]) by a contributor
* Allow custom encoding for `dotenv` files, [[ref]]([ref]) by a contributor
* Ensure `SchemaExtraCallable` is always defined to get type hints on BaseConfig, [[ref]]([ref]) by a contributor
* Update datetime parser to support negative timestamps, [[ref]]([ref]) by a contributor
* Update mypy, remove `AnyType` alias for `Type[Any]`, [[ref]]([ref]) by a contributor
* Adjust handling of root validators so that errors are aggregated from *all* failing root validators, instead of reporting on only the first root validator to fail, [[ref]]([ref]) by a contributor
* Make `__modify_schema__` on Enums apply to the enum schema rather than fields that use the enum, [[ref]]([ref]) by a contributor
* Fix behavior of `__all__` key when used in conjunction with index keys in advanced include/exclude of fields that are sequences, [[ref]]([ref]) by a contributor
* Subclass validators do not run when referencing a `List` field defined in a parent class when `each_item=True`. Added an example to the docs illustrating this, [[ref]]([ref]) by a contributor
* change `schema.field_class_to_schema` to support `frozenset` in schema, [[ref]]([ref]) by a contributor
* Call `__modify_schema__` only for the field schema, [[ref]]([ref]) by a contributor
* Move the assignment of `field.validate_always` in `fields.py` so the `always` parameter of validators work on inheritance, [[ref]]([ref]) by a contributor
* Added support for UUID instantiation through 16 byte strings such as `b'\x12\x34\x56\x78' * 4`. This was done to support `BINARY(16)` columns in sqlalchemy, [[ref]]([ref]) by a contributor
* Add a test assertion that `default_factory` can return a singleton, [[ref]]([ref]) by a contributor
* Add `NameEmail.__eq__` so duplicate `NameEmail` instances are evaluated as equal, [[ref]]([ref]) by a contributor
* Add datamodel-code-generator link in pydantic document site, [[ref]]([ref]) by a contributor
* Added a "Discussion of Pydantic" section to the documentation, with a link to "Pydantic Introduction" video by Alexander Hultnér, [[ref]]([ref]) by a contributor
* Avoid some side effects of `default_factory` by calling it only once
  if possible and by not setting a default value in the schema, [[ref]]([ref]) by a contributor
* Added docs about dumping dataclasses to JSON, [[ref]]([ref]) by a contributor
* Make `BaseModel.__signature__` class-only, so getting `__signature__` from model instance will raise `AttributeError`, [[ref]]([ref]) by a contributor
* include `'format': 'password'` in the schema for secret types, [[ref]]([ref]) by a contributor
* Modify schema constraints on `ConstrainedFloat` so that `exclusiveMinimum` and
  minimum are not included in the schema if they are equal to `-math.inf` and
  `exclusiveMaximum` and `maximum` are not included if they are equal to `math.inf`, [[ref]]([ref]) by a contributor
* Squash internal `__root__` dicts in `.dict()` (and, by extension, in `.json()`), [[ref]]([ref]) by a contributor
* Move `const` validator to post-validators so it validates the parsed value, [[ref]]([ref]) by a contributor
* Fix model validation to handle nested literals, e.g. `Literal['foo', Literal['bar']]`, [[ref]]([ref]) by a contributor
* Remove `user_required = True` from `RedisDsn`, neither user nor password are required, [[ref]]([ref]) by a contributor
* Remove extra `allOf` from schema for fields with `Union` and custom `Field`, [[ref]]([ref]) by a contributor
* Updates OpenAPI schema generation to output all enums as separate models.
  Instead of inlining the enum values in the model schema, models now use a `$ref`
  property to point to the enum definition, [[ref]]([ref]) by a contributor

## v1.5.1 (2020-04-23)

* Signature generation with `extra: allow` never uses a field name, [[ref]]([ref]) by a contributor
* Avoid mutating `Field` default value, [[ref]]([ref]) by a contributor

## v1.5 (2020-04-18)

* Make includes/excludes arguments for `.dict()`, `._iter()`, ..., immutable, [[ref]]([ref]) by a contributor
* Always use a field's real name with includes/excludes in `model._iter()`, regardless of `by_alias`, [[ref]]([ref]) by a contributor
* Update constr regex example to include start and end lines, [[ref]]([ref]) by a contributor
* Confirm that shallow `model.copy()` does make a shallow copy of attributes, [[ref]]([ref]) by a contributor
* Renaming `model_name` argument of `main.create_model()` to `__model_name` to allow using `model_name` as a field name, [[ref]]([ref]) by a contributor
* Replace raising of exception to silent passing  for non-Var attributes in mypy plugin, [[ref]]([ref]) by a contributor
* Remove `typing_extensions` dependency for Python 3.8, [[ref]]([ref]) by a contributor
* Make `SecretStr` and `SecretBytes` initialization idempotent, [[ref]]([ref]) by a contributor
* document making secret types dumpable using the json method, [[ref]]([ref]) by a contributor
* Move all testing and build to github actions, add windows and macos binaries,
  thank you a contributor for much help, [[ref]]([ref]) by a contributor
* fix card number length check in `PaymentCardNumber`, `PaymentCardBrand` now inherits from `str`, [[ref]]([ref]) by a contributor
* Have `BaseModel` inherit from `Representation` to make mypy happy when overriding `__str__`, [[ref]]([ref]) by a contributor
* Allow `None` as input to all optional list fields, [[ref]]([ref]) by a contributor
* Add `datetime` field to `default_factory` example, [[ref]]([ref]) by a contributor
* Allow subclasses of known types to be encoded with superclass encoder, [[ref]]([ref]) by a contributor
* Exclude exported fields from all elements of a list/tuple of submodels/dicts with `'__all__'`, [[ref]]([ref]) by a contributor
* Add pydantic.color.Color objects as available input for Color fields, [[ref]]([ref]) by a contributor
* In examples, type nullable fields as `Optional`, so that these are valid mypy annotations, [[ref]]([ref]) by a contributor
* Make `pattern_validator()` accept pre-compiled `Pattern` objects. Fix `str_validator()` return type to `str`, [[ref]]([ref]) by a contributor
* Document how to manage Generics and inheritance, [[ref]]([ref]) by a contributor
* `update_forward_refs()` method of BaseModel now copies `__dict__` of class module instead of modifying it, [[ref]]([ref]) by a contributor
* Support instance methods and class methods with `@validate_arguments`, [[ref]]([ref]) by a contributor
* Add `default_factory` argument to `Field` to create a dynamic default value by passing a zero-argument callable, [[ref]]([ref]) by a contributor
* add support for `NewType` of `List`, `Optional`, etc, [[ref]]([ref]) by a contributor
* fix mypy signature for `root_validator`, [[ref]]([ref]) by a contributor
* Fixed parsing of nested 'custom root type' models, [[ref]]([ref]) by a contributor
* Add `validate_arguments` function decorator which checks the arguments to a function matches type annotations, [[ref]]([ref]) by a contributor
* Add `__signature__` to models, [[ref]]([ref]) by a contributor
* Refactor `._iter()` method, 10x speed boost for `dict(model)`, [[ref]]([ref]) by a contributor

## v1.4 (2020-01-24)

* **Breaking Change:** alias precedence logic changed so aliases on a field always take priority over
  an alias from `alias_generator` to avoid buggy/unexpected behaviour,
  see [here](https://pydantic.dev/docs/validation/1.10/usage/model_config/#alias-precedence) for details, [[ref]]([ref]) by a contributor
* Add support for unicode and punycode in TLDs, [[ref]]([ref]) by a contributor
* Fix `cls` argument in validators during assignment, [[ref]]([ref]) by a contributor
* completing Luhn algorithm for `PaymentCardNumber`, [[ref]]([ref]) by a contributor
* add support for generics that implement `__get_validators__` like a custom data type, [[ref]]([ref]) by a contributor
* add support for infinite generators with `Iterable`, [[ref]]([ref]) by a contributor
* fix `url_regex` to accept schemas with `+`, `-` and `.` after the first character, [[ref]]([ref]) by a contributor
* move `version_info()` to `version.py`, suggest its use in issues, [[ref]]([ref]) by a contributor
* Improve pydantic import time by roughly 50% by deferring some module loading and regex compilation, [[ref]]([ref]) by a contributor
* Fix `EmailStr` and `NameEmail` to accept instances of themselves in cython, [[ref]]([ref]) by a contributor
* Pass model class to the `Config.schema_extra` callable, [[ref]]([ref]) by a contributor
* Fix regex for username and password in URLs, [[ref]]([ref]) by a contributor
* Add support for nested generic models, [[ref]]([ref]) by a contributor
* add `__all__` to `__init__.py` to prevent "implicit reexport" errors from mypy, [[ref]]([ref]) by a contributor
* Add support for using "dotenv" files with `BaseSettings`, [[ref]]([ref]) by a contributor

## v1.3 (2019-12-21)

* Change `schema` and `schema_model` to handle dataclasses by using their `__pydantic_model__` feature, [[ref]]([ref]) by a contributor
* Added option for `root_validator` to be skipped if values validation fails using keyword `skip_on_failure=True`, [[ref]]([ref]) by a contributor
* Allow `Config.schema_extra` to be a callable so that the generated schema can be post-processed, [[ref]]([ref]) by a contributor
* Update mypy to version 0.750, [[ref]]([ref]) by a contributor
* Trick Cython into allowing str subclassing, [[ref]]([ref]) by a contributor
* Prevent type attributes being added to schema unless the attribute `__schema_attributes__` is `True`, [[ref]]([ref]) by a contributor
* Change `BaseModel.parse_file` to use `Config.json_loads`, [[ref]]([ref]) by a contributor
* Fix for optional `Json` fields, [[ref]]([ref]) by a contributor
* Change the default number of threads used when compiling with cython to one,
  allow override via the `CYTHON_NTHREADS` environment variable, [[ref]]([ref]) by a contributor
* Run FastAPI tests during Pydantic's CI tests, [[ref]]([ref]) by a contributor
* My mypy strictness constraints, and associated tweaks to type annotations, [[ref]]([ref]) by a contributor
* Add `__eq__` to SecretStr and SecretBytes to allow "value equals", [[ref]]([ref]) by a contributor
* Fix schema generation for nested None case, [[ref]]([ref]) by a contributor
* Consistent checks for sequence like objects, [[ref]]([ref]) by a contributor
* Fix `Config` inheritance on `BaseSettings` when used with `env_prefix`, [[ref]]([ref]) by a contributor
* Fix for `__modify_schema__` when it conflicted with `field_class_to_schema*`, [[ref]]([ref]) by a contributor
* docs: Fix explanation of case sensitive environment variable names when populating `BaseSettings` subclass attributes, [[ref]]([ref]) by a contributor
* Rename django-rest-framework benchmark in documentation, [[ref]]([ref]) by a contributor

## v1.2 (2019-11-28)

* **Possible Breaking Change:** Add support for required `Optional` with `name: Optional[AnyType] = Field(...)`
  and refactor `ModelField` creation to preserve `required` parameter value, [[ref]]([ref]) by a contributor;
  see [here](https://pydantic.dev/docs/validation/1.10/usage/models/#required-optional-fields) for details
* Add benchmarks for `cattrs`, [[ref]]([ref]) by a contributor
* Add `exclude_none` option to `dict()` and friends, [[ref]]([ref]) by a contributor
* Add benchmarks for `valideer`, [[ref]]([ref]) by a contributor
* Add `parse_obj_as` and `parse_file_as` functions for ad-hoc parsing of data into arbitrary pydantic-compatible types, [[ref]]([ref]) by a contributor
* Add `allow_reuse` argument to validators, thus allowing validator reuse, [[ref]]([ref]) by a contributor
* Add support for mapping types for custom root models, [[ref]]([ref]) by a contributor
* Mypy plugin support for dataclasses, [[ref]]([ref]) by a contributor
* Add support for dataclasses default factory, [[ref]]([ref]) by a contributor
* Add a `ByteSize` type for converting byte string (`1GB`) to plain bytes, [[ref]]([ref]) by a contributor
* Fix mypy complaint about `@root_validator(pre=True)`, [[ref]]([ref]) by a contributor
* Add manylinux binaries for Python 3.8 to pypi, also support manylinux2010, [[ref]]([ref]) by a contributor
* Adds ByteSize conversion to another unit, [[ref]]([ref]) by a contributor
* Fix `__str__` and `__repr__` inheritance for models, [[ref]]([ref]) by a contributor
* add testimonials section to docs, [[ref]]([ref]) by a contributor
* Add support for `typing.Literal` for Python 3.8, [[ref]]([ref]) by a contributor

## v1.1.1 (2019-11-20)

* Fix bug where use of complex fields on sub-models could cause fields to be incorrectly configured, [[ref]]([ref]) by a contributor

## v1.1 (2019-11-07)

* Add a mypy plugin for type checking `BaseModel.__init__` and more, [[ref]]([ref]) by a contributor
* Change return type typehint for `GenericModel.__class_getitem__` to prevent PyCharm warnings, [[ref]]([ref]) by a contributor
* Fix usage of `Any` to allow `None`, also support `TypeVar` thus allowing use of un-parameterised collection types
  e.g. `Dict` and `List`, [[ref]]([ref]) by a contributor
* Set `FieldInfo` on subfields to fix schema generation for complex nested types, [[ref]]([ref]) by a contributor

## v1.0 (2019-10-23)

* **Breaking Change:** deprecate the `Model.fields` property, use `Model.__fields__` instead, [[ref]]([ref]) by a contributor
* **Breaking Change:** Change the precedence of aliases so child model aliases override parent aliases,
  including using `alias_generator`, [[ref]]([ref]) by a contributor
* **Breaking change:** Rename `skip_defaults` to `exclude_unset`, and add ability to exclude actual defaults, [[ref]]([ref]) by a contributor
* Add `**kwargs` to `pydantic.main.ModelMetaclass.__new__` so `__init_subclass__` can take custom parameters on extended
  `BaseModel` classes, [[ref]]([ref]) by a contributor
* Fix field of a type that has a default value, [[ref]]([ref]) by a contributor
* Use `FutureWarning` instead of `DeprecationWarning` when `alias` instead of `env` is used for settings models, [[ref]]([ref]) by a contributor
* Fix issue with `BaseSettings` inheritance and `alias` getting set to `None`, [[ref]]([ref]) by a contributor
* Modify `__repr__` and `__str__` methods to be consistent across all public classes, add `__pretty__` to support
  python-devtools, [[ref]]([ref]) by a contributor
* deprecation warning for `case_insensitive` on `BaseSettings` config, [[ref]]([ref]) by a contributor
* For `BaseSettings` merge environment variables and in-code values recursively, as long as they create a valid object
  when merged together, to allow splitting init arguments, [[ref]]([ref]) by a contributor
* change secret types example, [[ref]]([ref]) by a contributor
* Change the signature of `Model.construct()` to be more user-friendly, document `construct()` usage, [[ref]]([ref]) by a contributor
* Add example for the `construct()` method, [[ref]]([ref]) by a contributor
* Improve use of `Field` constraints on complex types, raise an error if constraints are not enforceable,
  also support tuples with an ellipsis `Tuple[X, ...]`, `Sequence` and `FrozenSet` in schema, [[ref]]([ref]) by a contributor
* update docs for bool missing valid value, [[ref]]([ref]) by a contributor
* Better `str`/`repr` logic for `ModelField`, [[ref]]([ref]) by a contributor
* Fix `ConstrainedList`, update schema generation to reflect `min_items` and `max_items` `Field()` arguments, [[ref]]([ref]) by a contributor
* Allow abstracts sets (eg. dict keys) in the `include` and `exclude` arguments of `dict()`, [[ref]]([ref]) by a contributor
* Fix JSON serialization errors on `ValidationError.json()` by using `pydantic_encoder`, [[ref]]([ref]) by a contributor
* Clarify usage of `remove_untouched`, improve error message for types with no validators, [[ref]]([ref]) by a contributor

## v1.0b2 (2019-10-07)

* Mark `StrictBool` typecheck as `bool` to allow for default values without mypy errors, [[ref]]([ref]) by a contributor
* Transfer the documentation build from sphinx to mkdocs, re-write much of the documentation, [[ref]]([ref]) by a contributor
* Add support for custom naming schemes for `GenericModel` subclasses, [[ref]]([ref]) by a contributor
* Add `if TYPE_CHECKING:` to the excluded lines for test coverage, [[ref]]([ref]) by a contributor
* Rename `allow_population_by_alias` to `allow_population_by_field_name`, remove unnecessary warning about it, [[ref]]([ref]) by a contributor

## v1.0b1 (2019-10-01)

* **Breaking Change:** rename `Schema` to `Field`, make it a function to placate mypy, [[ref]]([ref]) by a contributor
* **Breaking Change:** modify parsing behavior for `bool`, [[ref]]([ref]) by a contributor
* **Breaking Change:** `get_validators` is no longer recognised, use `__get_validators__`.
  `Config.ignore_extra` and `Config.allow_extra` are no longer recognised, use `Config.extra`, [[ref]]([ref]) by a contributor
* **Breaking Change:** modify default config settings for `BaseSettings`; `case_insensitive` renamed to `case_sensitive`,
  default changed to `case_sensitive = False`, `env_prefix` default changed to `''` - e.g. no prefix, [[ref]]([ref]) by a contributor
* **Breaking change:** Implement `root_validator` and rename root errors from `__obj__` to `__root__`, [[ref]]([ref]) by a contributor
* **Breaking Change:** alter the behaviour of `dict(model)` so that sub-models are no longer
  converted to dictionaries, [[ref]]([ref]) by a contributor
* **Breaking change:** Added `initvars` support to `post_init_post_parse`, [[ref]]([ref]) by a contributor
* **Breaking Change:** Make `BaseModel.json()` only serialize the `__root__` key for models with custom root, [[ref]]([ref]) by a contributor
* **Breaking Change:** complete rewrite of `URL` parsing logic, [[ref]]([ref]) by a contributor
* **Breaking Change:** preserve superclass annotations for field-determination when not provided in subclass, [[ref]]([ref]) by a contributor
* **Breaking Change:** `BaseSettings` now uses the special `env` settings to define which environment variables to
  read, not aliases, [[ref]]([ref]) by a contributor
* add support for `assert` statements inside validators, [[ref]]([ref]) by a contributor
* Update documentation to specify the use of `pydantic.dataclasses.dataclass` and subclassing `pydantic.BaseModel`, [[ref]]([ref]) by a contributor
* Allow custom JSON decoding and encoding via `json_loads` and `json_dumps` `Config` properties, [[ref]]([ref]) by a contributor
* make all annotated fields occur in the order declared, [[ref]]([ref]) by a contributor
* use pytest to test `mypy` integration, [[ref]]([ref]) by a contributor
* add `__repr__` method to `ErrorWrapper`, [[ref]]([ref]) by a contributor
* Added support for `FrozenSet` members in dataclasses, and a better error when attempting to use types from the `typing` module that are not supported by Pydantic, [[ref]]([ref]) by a contributor
* add documentation for Pycharm Plugin, [[ref]]([ref]) by a contributor
* fix broken examples in the docs, [[ref]]([ref]) by a contributor
* moving typing related objects into `pydantic.typing`, [[ref]]([ref]) by a contributor
* Minor performance improvements to `ErrorWrapper`, `ValidationError` and datetime parsing, [[ref]]([ref]) by a contributor
* Improvements to `datetime`/`date`/`time`/`timedelta` types: more descriptive errors,
  change errors to `value_error` not `type_error`, support bytes, [[ref]]([ref]) by a contributor
* fix error messages for `Literal` types with multiple allowed values, [[ref]]([ref]) by a contributor
* Improved auto-generated `title` field in JSON schema by converting underscore to space, [[ref]]([ref]) by a contributor
* support `mypy --no-implicit-reexport` for dataclasses, also respect `--no-implicit-reexport` in pydantic itself, [[ref]]([ref]) by a contributor
* add the `PaymentCardNumber` type, [[ref]]([ref]) by a contributor
* Fix const validations for lists, [[ref]]([ref]) by a contributor
* Set `additionalProperties` to false in schema for models with extra fields disallowed, [[ref]]([ref]) by a contributor
* `EmailStr` validation method now returns local part case-sensitive per RFC 5321, [[ref]]([ref]) by a contributor
* Added ability to validate strictness to `ConstrainedFloat`, `ConstrainedInt` and `ConstrainedStr` and added
  `StrictFloat` and `StrictInt` classes, [[ref]]([ref]) by a contributor
* Improve handling of `None` and `Optional`, replace `whole` with `each_item` (inverse meaning, default `False`)
  on validators, [[ref]]([ref]) by a contributor
* add support for `Type[T]` type hints, [[ref]]([ref]) by a contributor
* Performance improvements from removing `change_exceptions`, change how pydantic error are constructed, [[ref]]([ref]) by a contributor
* Fix the error message arising when a `BaseModel`-type model field causes a `ValidationError` during parsing, [[ref]]([ref]) by a contributor
* allow `getter_dict` on `Config`, modify `GetterDict` to be more like a `Mapping` object and thus easier to work with, [[ref]]([ref]) by a contributor
* Only check `TypeVar` param on base `GenericModel` class, [[ref]]([ref]) by a contributor
* rename `Model._schema_cache` -> `Model.__schema_cache__`, `Model._json_encoder` -> `Model.__json_encoder__`,
  `Model._custom_root_type` -> `Model.__custom_root_type__`, [[ref]]([ref]) by a contributor

## v0.32.2 (2019-08-17)

(Docs are available [here](https://5d584fcca7c9b70007d1c997--pydantic-docs.netlify.com))

* fix `__post_init__` usage with dataclass inheritance, fix [[ref]]([ref]) by a contributor
* fix required fields validation on GenericModels classes, [[ref]]([ref]) by a contributor
* fix defining custom `Schema` on `GenericModel` fields, [[ref]]([ref]) by a contributor

## v0.32.1 (2019-08-08)

* do not validate extra fields when `validate_assignment` is on, [[ref]]([ref]) by a contributor

## v0.32 (2019-08-06)

* add model name to `ValidationError` error message, [[ref]]([ref]) by a contributor
* **breaking change**: remove `__getattr__` and rename `__values__` to `__dict__` on `BaseModel`,
  deprecation warning on use `__values__` attr, attributes access speed increased up to 14 times, [[ref]]([ref]) by a contributor
* support `ForwardRef` (without self-referencing annotations) in Python 3.6, [[ref]]([ref]) by a contributor
* implement `schema_extra` in `Config` sub-class, [[ref]]([ref]) by a contributor

## v0.31.1 (2019-07-31)

* fix json generation for `EnumError`, [[ref]]([ref]) by a contributor
* update numerous dependencies

## v0.31 (2019-07-24)

* better support for floating point `multiple_of` values, [[ref]]([ref]) by a contributor
* fix schema generation for `NewType` and `Literal`, [[ref]]([ref]) by a contributor
* fix `alias_generator` and field config conflict, [[ref]]([ref]) by a contributor and [[ref]]([ref]) by a contributor
* more detailed message for `EnumError`, [[ref]]([ref]) by a contributor
* add advanced exclude support for `dict`, `json` and `copy`, [[ref]]([ref]) by a contributor
* fix bug in `GenericModel` for models with concrete parameterized fields, [[ref]]([ref]) by a contributor
* add documentation for `Literal` type, [[ref]]([ref]) by a contributor
* add `Config.keep_untouched` for custom descriptors support, [[ref]]([ref]) by a contributor
* use `inspect.cleandoc` internally to get model description, [[ref]]([ref]) by a contributor
* add `Color` to schema generation, by a contributor
* add documentation for Literal type, [[ref]]([ref]) by a contributor

## v0.30.1 (2019-07-15)

* fix so nested classes which inherit and change `__init__` are correctly processed while still allowing `self` as a
  parameter, [[ref]]([ref]) by a contributor and a contributor

## v0.30 (2019-07-07)

* enforce single quotes in code, [[ref]]([ref]) by a contributor
* fix infinite recursion with dataclass inheritance and `__post_init__`, [[ref]]([ref]) by a contributor
* fix default values for `GenericModel`, [[ref]]([ref]) by a contributor
* clarify that self-referencing models require Python 3.7+, [[ref]]([ref]) by a contributor
* fix truncate for types, [[ref]]([ref]) by a contributor
* add `alias_generator` support, [[ref]]([ref]) by a contributor
* fix unparameterized generic type schema generation, [[ref]]([ref]) by a contributor
* fix schema generation with multiple/circular references to the same model, [[ref]]([ref]) by a contributor and a contributor
* support custom root types, [[ref]]([ref]) by a contributor
* support `self` as a field name in `parse_obj`, [[ref]]([ref]) by a contributor

## v0.29 (2019-06-19)

* support dataclasses.InitVar, [[ref]]([ref]) by a contributor
* Updated documentation to elucidate the usage of `Union` when defining multiple types under an attribute's
  annotation and showcase how the type-order can affect marshalling of provided values, [[ref]]([ref]) by a contributor
* add `conlist` type, [[ref]]([ref]) by a contributor
* add support for generics, [[ref]]([ref]) by a contributor

## v0.28 (2019-06-06)

* fix support for JSON Schema generation when using models with circular references in Python 3.7, [[ref]]([ref]) by a contributor
* support `__post_init_post_parse__` on dataclasses, [[ref]]([ref]) by a contributor
* allow dumping dataclasses to JSON, [[ref]]([ref]) by a contributor and a contributor
* ORM mode, [[ref]]([ref]) by a contributor
* fix `pydantic.compiled` on ipython, [[ref]]([ref]) by a contributor and a contributor
* add `StrictBool` type, [[ref]]([ref]) by a contributor

## v0.27 (2019-05-30)

* **breaking change**  `_pydantic_post_init` to execute dataclass' original `__post_init__` before
  validation, [[ref]]([ref]) by a contributor
* fix handling of generic types without specified parameters, [[ref]]([ref]) by a contributor
* **breaking change** (maybe): this is the first release compiled with **cython**, see the docs and please
  submit an issue if you run into problems

## v0.27.0a1 (2019-05-26)

* fix JSON Schema for `list`, `tuple`, and `set`, [[ref]]([ref]) by a contributor
* compiling with cython, `manylinux` binaries, some other performance improvements, [[ref]]([ref]) by a contributor

## v0.26 (2019-05-22)

* fix to schema generation for `IPvAnyAddress`, `IPvAnyInterface`, `IPvAnyNetwork` [[ref]]([ref]) by a contributor
* fix variable length tuples support, [[ref]]([ref]) by a contributor
* fix return type hint for `create_model`, [[ref]]([ref]) by a contributor
* **Breaking Change:** fix `.dict(skip_keys=True)` skipping values set via alias (this involves changing
  `validate_model()` to always returns `Tuple[Dict[str, Any], Set[str], Optional[ValidationError]]`), [[ref]]([ref]) by a contributor
* fix to schema generation for `IPv4Address`, `IPv6Address`, `IPv4Interface`,
  `IPv6Interface`, `IPv4Network`, `IPv6Network` [[ref]]([ref]) by a contributor
* add `Color` type, [[ref]]([ref]) by a contributor and a contributor

## v0.25 (2019-05-05)

* Improve documentation on self-referencing models and annotations, [[ref]]([ref]) by a contributor
* fix `.dict()` with extra keys, [[ref]]([ref]) by a contributor
* support `const` keyword in `Schema`, [[ref]]([ref]) by a contributor

## v0.24 (2019-04-23)

* fix handling `ForwardRef` in sub-types, like `Union`, [[ref]]([ref]) by a contributor
* fix secret serialization, [[ref]]([ref]) by a contributor
* Support custom validators for dataclasses, [[ref]]([ref]) by a contributor
* fix `parse_obj` to cope with dict-like objects, [[ref]]([ref]) by a contributor
* fix to schema generation in nested dataclass-based models, [[ref]]([ref]) by a contributor
* fix `json` for `Path`, `FilePath`, and `DirectoryPath` objects, [[ref]]([ref]) by a contributor

## v0.23 (2019-04-04)

* improve documentation for contributing section, [[ref]]([ref]) by a contributor
* improve README.rst to include essential information about the package, [[ref]]([ref]) by a contributor
* `IntEnum` support, [[ref]]([ref]) by a contributor
* fix PyObject callable value, [[ref]]([ref]) by a contributor
* fix `black` deprecation warnings after update, [[ref]]([ref]) by a contributor
* fix `ForwardRef` collection bug, [[ref]]([ref]) by a contributor
* Support specialized `ClassVars`, [[ref]]([ref]) by a contributor
* fix JSON serialization for `ipaddress` types, [[ref]]([ref]) by a contributor
* add `SecretStr` and `SecretBytes` types, [[ref]]([ref]) by a contributor

## v0.22 (2019-03-29)

* add `IPv{4,6,Any}Network` and `IPv{4,6,Any}Interface` types from `ipaddress` stdlib, [[ref]]([ref]) by a contributor
* add docs for `datetime` types, [[ref]]([ref]) by a contributor
* fix to schema generation in dataclass-based models, [[ref]]([ref]) by a contributor
* fix path in nested models, [[ref]]([ref]) by a contributor
* add `Sequence` support, [[ref]]([ref]) by a contributor

## v0.21.0 (2019-03-15)

* fix typo in `NoneIsNotAllowedError` message, [[ref]]([ref]) by a contributor
* add `IPvAnyAddress`, `IPv4Address` and `IPv6Address` types, [[ref]]([ref]) by a contributor

## v0.20.1 (2019-02-26)

* fix type hints of `parse_obj` and similar methods, [[ref]]([ref]) by a contributor
* fix submodel validation, [[ref]]([ref]) by a contributor
* correct type hints for `ValidationError.json`, [[ref]]([ref]) by a contributor

## v0.20.0 (2019-02-18)

* fix tests for Python 3.8, [[ref]]([ref]) by a contributor
* Adds fields to the `dir` method for autocompletion in interactive sessions, [[ref]]([ref]) by a contributor
* support `ForwardRef` (and therefore `from __future__ import annotations`) with dataclasses, [[ref]]([ref]) by a contributor

## v0.20.0a1 (2019-02-13)

* **breaking change** (maybe): more sophisticated argument parsing for validators, any subset of
  `values`, `config` and `field` is now permitted, eg. `(cls, value, field)`,
  however the variadic key word argument ("`**kwargs`") **must** be called `kwargs`, [[ref]]([ref]) by a contributor
* **breaking change**: Adds `skip_defaults` argument to `BaseModel.dict()` to allow skipping of fields that
  were not explicitly set, signature of `Model.construct()` changed, [[ref]]([ref]) by a contributor
* add `py.typed` marker file for PEP-561 support, [[ref]]([ref]) by a contributor
* Fix `extra` behaviour for multiple inheritance/mix-ins, [[ref]]([ref]) by a contributor

## v0.19.0 (2019-02-04)

* Support `Callable` type hint, fix [[ref]]([ref]) by a contributor
* Fix schema for fields with `validator` decorator, fix [[ref]]([ref]) by a contributor
* Add `multiple_of` constraint to `ConstrainedDecimal`, `ConstrainedFloat`, `ConstrainedInt`
  and their related types `condecimal`, `confloat`, and `conint` [[ref]]([ref]), thanks a contributor
* Deprecated `ignore_extra` and `allow_extra` Config fields in favor of `extra`, [[ref]]([ref]) by a contributor
* Add type annotations to all functions, test fully with mypy, [[ref]]([ref]) by a contributor
* fix for 'missing' error with `validate_all` or `validate_always`, [[ref]]([ref]) by a contributor
* Change the second/millisecond watershed for date/datetime parsing to `2e10`, [[ref]]([ref]) by a contributor

## v0.18.2 (2019-01-22)

* Fix to schema generation with `Optional` fields, fix [[ref]]([ref]) by a contributor

## v0.18.1 (2019-01-17)

* add `ConstrainedBytes` and `conbytes` types, [[ref]]([ref]) a contributor
* adding `MANIFEST.in` to include license in package `.tar.gz`, [[ref]]([ref]) by a contributor

## v0.18.0 (2019-01-13)

* **breaking change**: don't call validators on keys of dictionaries, [[ref]]([ref]) by a contributor
* Fix validators with `always=True` when the default is `None` or the type is optional, also prevent
  `whole` validators being called for sub-fields, fix [[ref]]([ref]) by a contributor
* improve documentation for settings priority and allow it to be easily changed, [[ref]]([ref]) by a contributor
* fix `ignore_extra=False` and `allow_population_by_alias=True`, fix [[ref]]([ref]) by a contributor
* **breaking change**: Set `BaseConfig` attributes `min_anystr_length` and `max_anystr_length` to
  `None` by default, fix [[ref]]([ref]) in [[ref]]([ref]) by a contributor
* add support for postponed annotations, [[ref]]([ref]) by a contributor

## v0.17.0 (2018-12-27)

* fix schema for `timedelta` as number, [[ref]]([ref]) by a contributor
* prevent validators being called repeatedly after inheritance, [[ref]]([ref]) by a contributor
* prevent duplicate validator check in ipython, fix [[ref]]([ref]) by a contributor
* add "Using Pydantic" section to docs, [[ref]]([ref]) by a contributor & [[ref]]([ref]) by a contributor
* fix schema generation for fields annotated as `: dict`, `: list`,
  `: tuple` and `: set`, [[ref]]([ref]) & [[ref]]([ref]) by a contributor
* add support for constrained strings as dict keys in schema, [[ref]]([ref]) by a contributor
* support for passing Config class in dataclasses decorator, [[ref]]([ref]) by a contributor
  (**breaking change**: this supersedes the `validate_assignment` argument with `config`)
* support for nested dataclasses, [[ref]]([ref]) by a contributor
* better errors when getting an `ImportError` with `PyObject`, [[ref]]([ref]) by a contributor
* rename `get_validators` to `__get_validators__`, deprecation warning on use of old name, [[ref]]([ref]) by a contributor
* support `ClassVar` by excluding such attributes from fields, [[ref]]([ref]) by a contributor

## v0.16.1 (2018-12-10)

* fix `create_model` to correctly use the passed `__config__`, [[ref]]([ref]) by a contributor

## v0.16.0 (2018-12-03)

* **breaking change**: refactor schema generation to be compatible with JSON Schema and OpenAPI specs, [[ref]]([ref]) by a contributor
* add `schema` to `schema` module to generate top-level schemas from base models, [[ref]]([ref]) by a contributor
* add additional fields to `Schema` class to declare validation for `str` and numeric values, [[ref]]([ref]) by a contributor
* rename `_schema` to `schema` on fields, [[ref]]([ref]) by a contributor
* add `case_insensitive` option to `BaseSettings` `Config`, [[ref]]([ref]) by a contributor

## v0.15.0 (2018-11-18)

* move codebase to use black, [[ref]]([ref]) by a contributor
* fix alias use in settings, [[ref]]([ref]) by a contributor and a contributor
* fix datetime parsing in `parse_date`, [[ref]]([ref]) by a contributor
* allow dataclass inheritance, fix [[ref]]([ref]) by a contributor
* fix `PyObject = None`, fix [[ref]]([ref]) by a contributor
* allow `Pattern` type, fix [[ref]]([ref]) by a contributor

## v0.14.0 (2018-10-02)

* dataclasses decorator, [[ref]]([ref]) by a contributor and a contributor

## v0.13.1 (2018-09-21)

* fix issue where int_validator doesn't cast a `bool` to an `int` [[ref]]([ref]) by a contributor
* add deep copy support for `BaseModel.copy()` [[ref]]([ref]), a contributor

## v0.13.0 (2018-08-25)

* raise an exception if a field's name shadows an existing `BaseModel` attribute [[ref]]([ref])
* add `UrlStr` and `urlstr` types [[ref]]([ref])
* timedelta json encoding ISO8601 and total seconds, custom json encoders [[ref]]([ref]), by a contributor and a contributor
* allow `timedelta` objects as values for properties of type `timedelta` (matches `datetime` etc. behavior) [[ref]]([ref])

## v0.12.1 (2018-07-31)

* fix schema generation for fields defined using `typing.Any` [[ref]]([ref])

## v0.12.0 (2018-07-31)

* add `by_alias` argument in `.dict()` and `.json()` model methods [[ref]]([ref])
* add Json type support [[ref]]([ref])
* support tuples [[ref]]([ref])
* major improvements and changes to schema [[ref]]([ref])

## v0.11.2 (2018-07-05)

* add `NewType` support [[ref]]([ref])
* fix `list`, `set` & `tuple` validation [[ref]]([ref])
* separate out `validate_model` method, allow errors to be returned along with valid values [[ref]]([ref])

## v0.11.1 (2018-07-02)

* support Python 3.7 [[ref]]([ref]), thanks a contributor
* Allow arbitrary types in model [[ref]]([ref]), thanks a contributor

## v0.11.0 (2018-06-28)

* make `list`, `tuple` and `set` types stricter [[ref]]([ref])
* **breaking change**: remove msgpack parsing [[ref]]([ref])
* add `FilePath` and `DirectoryPath` types [[ref]]([ref])
* model schema generation [[ref]]([ref])
* JSON serialization of models and schemas [[ref]]([ref])

## v0.10.0 (2018-06-11)

* add `Config.allow_population_by_alias` [[ref]]([ref]), thanks a contributor
* **breaking change**: new errors format [[ref]]([ref]), thanks a contributor
* **breaking change**: removed `Config.min_number_size` and `Config.max_number_size` [[ref]]([ref]), thanks a contributor
* **breaking change**: correct behaviour of `lt` and `gt` arguments to `conint` etc. [[ref]]([ref])
  for the old behaviour use `le` and `ge` [[ref]]([ref]), thanks a contributor
* added error context and ability to redefine error message templates using `Config.error_msg_templates` [[ref]]([ref]),
  thanks a contributor
* fix typo in validator exception [[ref]]([ref])
* copy defaults to model values, so different models don't share objects [[ref]]([ref])

## v0.9.1 (2018-05-10)

* allow custom `get_field_config` on config classes [[ref]]([ref])
* add `UUID1`, `UUID3`, `UUID4` and `UUID5` types [[ref]]([ref]), thanks a contributor
* modify some inconsistent docstrings and annotations [[ref]]([ref]), thanks a contributor
* fix type annotations for exotic types [[ref]]([ref]), thanks a contributor
* Reuse type validators in exotic types [[ref]]([ref])
* scheduled monthly requirements updates [[ref]]([ref])
* add `Decimal`, `ConstrainedDecimal` and `condecimal` types [[ref]]([ref]), thanks a contributor

## v0.9.0 (2018-04-28)

* tweak email-validator import error message [[ref]]([ref])
* fix parse error of `parse_date()` and `parse_datetime()` when input is 0 [[ref]]([ref]), thanks a contributor
* add `Config.anystr_strip_whitespace` and `strip_whitespace` kwarg to `constr`,
  by default values is `False` [[ref]]([ref]), thanks a contributor
* add `ConstrainedFloat`, `confloat`, `PositiveFloat` and `NegativeFloat` types [[ref]]([ref]), thanks a contributor

## v0.8.0 (2018-03-25)

* fix type annotation for `inherit_config` [[ref]]([ref])
* **breaking change**: check for invalid field names in validators [[ref]]([ref])
* validate attributes of parent models [[ref]]([ref])
* **breaking change**: email validation now uses
  [email-validator](https://github.com/JoshData/python-email-validator) [[ref]]([ref])

## v0.7.1 (2018-02-07)

* fix bug with `create_model` modifying the base class

## v0.7.0 (2018-02-06)

* added compatibility with abstract base classes (ABCs) [[ref]]([ref])
* add `create_model` method [[ref]]([ref]) [[ref]]([ref])
* **breaking change**: rename `.config` to `.__config__` on a model
* **breaking change**: remove deprecated `.values()` on a model, use `.dict()` instead
* remove use of `OrderedDict` and use simple dict [[ref]]([ref])
* add `Config.use_enum_values` [[ref]]([ref])
* add wildcard validators of the form `@validate('*')` [[ref]]([ref])

## v0.6.4 (2018-02-01)

* allow Python date and times objects [[ref]]([ref])

## v0.6.3 (2017-11-26)

* fix direct install without `README.rst` present

## v0.6.2 (2017-11-13)

* errors for invalid validator use
* safer check for complex models in `Settings`

## v0.6.1 (2017-11-08)

* prevent duplicate validators, [[ref]]([ref])
* add `always` kwarg to validators, [[ref]]([ref])

## v0.6.0 (2017-11-07)

* assignment validation [[ref]]([ref]), thanks petroswork!
* JSON in environment variables for complex types, [[ref]]([ref])
* add `validator` decorators for complex validation, [[ref]]([ref])
* depreciate `values(...)` and replace with `.dict(...)`, [[ref]]([ref])

## v0.5.0 (2017-10-23)

* add `UUID` validation [[ref]]([ref])
* remove `index` and `track` from error object (json) if they're null [[ref]]([ref])
* improve the error text when a list is provided rather than a dict [[ref]]([ref])
* add benchmarks table to docs [[ref]]([ref])

## v0.4.0 (2017-07-08)

* show length in string validation error
* fix aliases in config during inheritance [[ref]]([ref])
* simplify error display
* use unicode ellipsis in `truncate`
* add `parse_obj`, `parse_raw` and `parse_file` helper functions [[ref]]([ref])
* switch annotation only fields to come first in fields list not last

## v0.3.0 (2017-06-21)

* immutable models via `config.allow_mutation = False`, associated cleanup and performance improvement [[ref]]([ref])
* immutable helper methods `construct()` and `copy()` [[ref]]([ref])
* allow pickling of models [[ref]]([ref])
* `setattr` is removed as `__setattr__` is now intelligent [[ref]]([ref])
* `raise_exception` removed, Models now always raise exceptions [[ref]]([ref])
* instance method validators removed
* django-restful-framework benchmarks added [[ref]]([ref])
* fix inheritance bug [[ref]]([ref])
* make str type stricter so list, dict etc are not coerced to strings. [[ref]]([ref])
* add `StrictStr` which only always strings as input [[ref]]([ref])

## v0.2.1 (2017-06-07)

* pypi and travis together messed up the deploy of `v0.2` this should fix it

## v0.2.0 (2017-06-07)

* **breaking change**: `values()` on a model is now a method not a property,
  takes `include` and `exclude` arguments
* allow annotation only fields to support mypy
* add pretty `to_string(pretty=True)` method for models

## v0.1.0 (2017-06-03)

* add docs
* add history
