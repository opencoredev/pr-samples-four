<!-- BEGIN MUNGE: GENERATED_TOC -->
- [v1.3.10](#v1310)
  - [Downloads for v1.3.10](#downloads-for-v1310)
    - [Client Binaries](#client-binaries)
    - [Server Binaries](#server-binaries)
  - [Changelog since v1.3.9](#changelog-since-v139)
    - [Other notable changes](#other-notable-changes)
- [v1.3.9](#v139)
  - [Downloads](#downloads)
  - [Changelog since v1.3.8](#changelog-since-v138)
    - [Other notable changes](#other-notable-changes-1)
- [v1.3.8](#v138)
  - [Downloads](#downloads-1)
  - [Changelog since v1.3.7](#changelog-since-v137)
    - [Other notable changes](#other-notable-changes-2)
- [v1.3.7](#v137)
  - [Downloads](#downloads-2)
  - [Changelog since v1.3.6](#changelog-since-v136)
    - [Other notable changes](#other-notable-changes-3)
- [v1.3.6](#v136)
  - [Downloads](#downloads-3)
  - [Changelog since v1.3.5](#changelog-since-v135)
    - [Other notable changes](#other-notable-changes-4)
- [v1.3.5](#v135)
  - [Downloads](#downloads-4)
  - [Changelog since v1.3.4](#changelog-since-v134)
    - [Other notable changes](#other-notable-changes-5)
- [v1.3.4](#v134)
  - [Downloads](#downloads-5)
  - [Changelog since v1.3.3](#changelog-since-v133)
    - [Other notable changes](#other-notable-changes-6)
- [v1.3.3](#v133)
  - [Downloads](#downloads-6)
  - [Changelog since v1.3.2](#changelog-since-v132)
    - [Other notable changes](#other-notable-changes-7)
  - [Known Issues](#known-issues)
- [v1.3.2](#v132)
  - [Downloads](#downloads-7)
  - [Changelog since v1.3.1](#changelog-since-v131)
    - [Other notable changes](#other-notable-changes-8)
- [v1.3.1](#v131)
  - [Downloads](#downloads-8)
  - [Changelog since v1.3.0](#changelog-since-v130)
    - [Other notable changes](#other-notable-changes-9)
- [v1.3.0](#v130)
  - [Downloads](#downloads-9)
  - [Highlights](#highlights)
  - [Known Issues and Important Steps before Upgrading](#known-issues-and-important-steps-before-upgrading)
      - [ThirdPartyResource](#thirdpartyresource)
      - [kubectl](#kubectl)
      - [kubernetes Core Known Issues](#kubernetes-core-known-issues)
      - [Docker runtime Known Issues](#docker-runtime-known-issues)
      - [Rkt runtime Known Issues](#rkt-runtime-known-issues)
  - [Provider-specific Notes](#provider-specific-notes)
  - [Previous Releases Included in v1.3.0](#previous-releases-included-in-v130)
- [v1.3.0-beta.3](#v130-beta3)
  - [Downloads](#downloads-10)
  - [Changelog since v1.3.0-beta.2](#changelog-since-v130-beta2)
    - [Action Required](#action-required)
    - [Other notable changes](#other-notable-changes-10)
- [v1.3.0-beta.2](#v130-beta2)
  - [Downloads](#downloads-11)
  - [Changes since v1.3.0-beta.1](#changes-since-v130-beta1)
    - [Experimental Features](#experimental-features)
    - [Other notable changes](#other-notable-changes-11)
- [v1.3.0-beta.1](#v130-beta1)
  - [Downloads](#downloads-12)
  - [Changes since v1.3.0-alpha.5](#changes-since-v130-alpha5)
    - [Action Required](#action-required-1)
    - [Other notable changes](#other-notable-changes-12)
- [v1.3.0-alpha.5](#v130-alpha5)
  - [Downloads](#downloads-13)
  - [Changes since v1.3.0-alpha.4](#changes-since-v130-alpha4)
    - [Action Required](#action-required-2)
    - [Other notable changes](#other-notable-changes-13)
- [v1.3.0-alpha.4](#v130-alpha4)
  - [Downloads](#downloads-14)
  - [Changes since v1.3.0-alpha.3](#changes-since-v130-alpha3)
    - [Action Required](#action-required-3)
    - [Other notable changes](#other-notable-changes-14)
- [v1.3.0-alpha.3](#v130-alpha3)
  - [Downloads](#downloads-15)
  - [Changes since v1.3.0-alpha.2](#changes-since-v130-alpha2)
    - [Action Required](#action-required-4)
    - [Other notable changes](#other-notable-changes-15)
- [v1.3.0-alpha.2](#v130-alpha2)
  - [Downloads](#downloads-16)
  - [Changes since v1.3.0-alpha.1](#changes-since-v130-alpha1)
    - [Other notable changes](#other-notable-changes-16)
- [v1.3.0-alpha.1](#v130-alpha1)
  - [Downloads](#downloads-17)
  - [Changes since v1.2.0](#changes-since-v120)
    - [Action Required](#action-required-5)
    - [Other notable changes](#other-notable-changes-17)
<!-- END MUNGE: GENERATED_TOC -->

<!-- NEW RELEASE NOTES ENTRY -->


# v1.3.10

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads for v1.3.10


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes.tar.gz) | `0f61517fbab1feafbe1024da0b88bfe16e61fed7e612285d70e3ecb53ce518cf`
[kubernetes-src.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-src.tar.gz) | `7b1be0dcc12ae1b0cb1928b770c1025755fd0858ce7520907bacda19e5bfa53f`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-client-darwin-386.tar.gz) | `64a7012411a506ff7825e7b9c64b50197917d6f4e1128ea0e7b30a121059da47`
[kubernetes-client-darwin-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-client-darwin-amd64.tar.gz) | `5d85843e643eaebe3e34e48810f4786430b5ecce915144e01ba2d8539aa77364`
[kubernetes-client-linux-386.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-client-linux-386.tar.gz) | `06d478c601b1d4aa1fc539e9120adbcbbd2fb370d062516f84a064e465d8eadc`
[kubernetes-client-linux-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-client-linux-amd64.tar.gz) | `fe571542482b8ba3ff94b9e5e9657f6ab4fc0feb8971930dc80b7ae2548d669b`
[kubernetes-client-linux-arm64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-client-linux-arm64.tar.gz) | `176b52d35150ca9f08a7e90e33e2839b7574afe350edf4fafa46745d77bb5aa4`
[kubernetes-client-linux-arm.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-client-linux-arm.tar.gz) | `1c3bf4ac1e4eb0e02f785db725efd490beaf06c8acd26d694971ba510b60a94d`
[kubernetes-client-linux-ppc64le.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-client-linux-ppc64le.tar.gz) | `172cd0af71fcba7c51e9476732dbe86ba251c03b1d74f912111e4e755be540ce`
[kubernetes-client-windows-386.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-client-windows-386.tar.gz) | `f2d2f82d7e285c98d8cc58a8a6e13a1122c9f60bb2c73e4cefe3555f963e56cd`
[kubernetes-client-windows-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-client-windows-amd64.tar.gz) | `ac0aa2b09dfeb8001e76f3aefe82c7bd2fda5bd0ef744ac3aed966b99c8dc8e5`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-server-linux-amd64.tar.gz) | `bf0d3924ff84c95c316fcb4b21876cc019bd648ca8ab87fd6b2712ccda30992b`
[kubernetes-server-linux-arm64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-server-linux-arm64.tar.gz) | `45e88d1c8edc17d7f1deab8d040a769d8647203c465d76763abb1ce445a98773`
[kubernetes-server-linux-arm.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-server-linux-arm.tar.gz) | `40ac46a265021615637f07d532cd563b4256dcf340a27c594bfd3501fe66b84c`
[kubernetes-server-linux-ppc64le.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.10/kubernetes-server-linux-ppc64le.tar.gz) | `faa5075ab3e6688666bbbb274fa55a825513ee082a3b17bcddb5b8f4fd6f9aa0`

## Changelog since v1.3.9

### Other notable changes

* gci: decouple from the built-in kubelet version ([[ref]]([ref]), a contributor)
* Bump GCE debian image to container-vm-v20161025 (CVE-2016-5195 Dirty… ([[ref]]([ref]), a contributor)
* Add RELEASE_INFRA_PUSH related code to support pushes from kubernetes/release. ([[ref]]([ref]), a contributor)



# v1.3.9

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha256 hash
------ | -----------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.9/kubernetes.tar.gz) | `a994c732d2b852bbee55a78601d50d046323021a99b0801aea07dacf64c2c59a`

## Changelog since v1.3.8

### Other notable changes

* Test x509 intermediates correctly ([[ref]]([ref]), a contributor)
* Remove headers that are unnecessary for proxy target ([[ref]]([ref]), a contributor)



# v1.3.8

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha256 hash
------ | -----------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.8/kubernetes.tar.gz) | `66cf72d8f07e2f700acfcb11536694e0d904483611ff154f34a8380c63720a8d`

## Changelog since v1.3.7

### Other notable changes

* AWS: fix volume device assignment race condition ([[ref]]([ref]), a contributor)



# v1.3.7

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha256 hash
------ | -----------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.7/kubernetes.tar.gz) | `ad18566a09ff87b36107c2ea238fa5e20988d7a62c85df9c8598920679fec4a1`

## Changelog since v1.3.6

### Other notable changes

* AWS: Add ap-south-1 to list of known AWS regions ([[ref]]([ref]), a contributor)
* Back porting critical vSphere bug fixes to release 1.3 ([[ref]]([ref]), a contributor)
* Back port - Openstack provider allowing more than one service port for lbaas v2 ([[ref]]([ref]), a contributor)
* Fix a bug in kubelet hostport logic which flushes KUBE-MARK-MASQ iptables chain ([[ref]]([ref]), a contributor)
* Fixes the panic that occurs in the federation controller manager when registering a GKE cluster to the federation. Fixes issue [[ref]]([ref]). ([[ref]]([ref]), a contributor)



# v1.3.6

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha256 hash
------ | -----------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.6/kubernetes.tar.gz) | `2db7ace2f72a2e162329a6dc969a5a158bb8c5d0f8054c5b1b2b1063aa22020d`

## Changelog since v1.3.5

### Other notable changes

* Addresses vSphere Volume Attach limits ([[ref]]([ref]), a contributor)
* Increase request timeout based on termination grace period ([[ref]]([ref]), a contributor)
* Skip safe to detach check if node API object no longer exists ([[ref]]([ref]), a contributor)
* Nodecontroller doesn't flip readiness on pods if kubeletVersion < 1.2.0 ([[ref]]([ref]), a contributor)
* Update cadvisor to v0.23.9 to fix a problem where attempting to gather container filesystem usage statistics could result in corrupted devicemapper thin pool storage for Docker. ([[ref]]([ref]), a contributor)



# v1.3.5

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha256 hash
------ | -----------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.5/kubernetes.tar.gz) | `46be88ce927124f7cef7e280720b42c63051086880b7ebdba298b561dbe19f82`

## Changelog since v1.3.4

### Other notable changes

* Update Dashboard UI to version v1.1.1 ([[ref]]([ref]), a contributor)
* allow restricting subresource access ([[ref]]([ref]), a contributor)
* Fix PVC.Status.Capacity and AccessModes after binding ([[ref]]([ref]), a contributor)
* oidc authentication plugin: don't trim issuer URLs with trailing slashes ([[ref]]([ref]), a contributor)
* network/cni: Bring up the `lo` interface for rkt ([[ref]]([ref]), a contributor)
* Fixing kube-up for CVM masters. ([[ref]]([ref]), a contributor)



# v1.3.4

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha256 hash
------ | -----------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.4/kubernetes.tar.gz) | `818acc1a8ba61cff434d4c0c5aa3d342d06e6907b565cfd8651b8cfcf3f0a1e6`

## Changelog since v1.3.3

### Other notable changes

* NetworkPolicy cherry-pick 1.3 ([[ref]]([ref]), a contributor)
* Allow mounts to run in parallel for non-attachable volumes ([[ref]]([ref]), a contributor)
* add enhanced volume and mount logging for block devices ([[ref]]([ref]), a contributor)
* kube-up: increase download timeout for kubernetes.tar.gz ([[ref]]([ref]), a contributor)
* Fix RBAC authorizer of ServiceAccount ([[ref]]([ref]), a contributor)
* Update docker engine-api to dea108d3aa ([[ref]]([ref]), a contributor)
* Assume volume is detached if node doesn't exist ([[ref]]([ref]), a contributor)
* Make PD E2E Tests Wait for Detach to Prevent Kernel Errors ([[ref]]([ref]), a contributor)
* Fix "PVC Volume not detached if pod deleted via namespace deletion" issue ([[ref]]([ref]), a contributor)
* append an abac rule for $KUBE_USER. ([[ref]]([ref]), a contributor)



# v1.3.3

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha256 hash
------ | -----------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.3/kubernetes.tar.gz) | `a92a74a0d3f7d02d01ac2c8dfb5ee2e97b0485819e77b2110eb7c6b7c782478c`

## Changelog since v1.3.2

### Other notable changes

* Removing images with multiple tags ([[ref]]([ref]), a contributor)
* kubectl: don't display an empty list when trying to get a single resource that isn't found ([[ref]]([ref]), a contributor)
* Fix working_set calculation in kubelet ([[ref]]([ref]), a contributor)
* Don't delete affinity when endpoints are empty ([[ref]]([ref]), a contributor)
* GCE bring-up: Differentiate NODE_TAGS from NODE_INSTANCE_PREFIX ([[ref]]([ref]), a contributor)
* Fix logrotate config on GCI ([[ref]]([ref]), a contributor)
* Do not query the metadata server to find out if running on GCE.  Retry metadata server query for gcr if running on gce. ([[ref]]([ref]), a contributor)
* Fix GPU resource validation ([[ref]]([ref]), a contributor)
* Scale kube-proxy conntrack limits by cores (new default behavior) ([[ref]]([ref]), a contributor)
* Don't recreate lb cloud resources on kcm restart ([[ref]]([ref]), a contributor)

## Known Issues

There are a number of known issues that have been found and are being worked on.
Please be aware of them as you test your workloads.

* PVC Volume not detached if pod deleted via namespace deletion ([29051]([ref]))
* Google Compute Engine PD Detach fails if node no longer exists ([29358]([ref]))
* Mounting (only 'default-token') volume takes a long time when creating a batch of pods  (parallelization issue) ([28616]([ref]))
* Error while tearing down pod, "device or resource busy" on service account secret ([28750]([ref]))



# v1.3.2

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha1 hash | md5 hash
------ | --------- | --------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.2/kubernetes.tar.gz) | `f46664d04dc2966c77d8727bba57f57b5f917572` | `1a5b0639941054585d0432dd5ce3abc7`

## Changelog since v1.3.1

### Other notable changes

* List all nodes and occupy cidr map before starting allocations ([[ref]]([ref]), a contributor)
* Fix watch cache filtering ([[ref]]([ref]), a contributor)
* Lock all possible kubecfg files at the beginning of ModifyConfig. ([[ref]]([ref]), a contributor)



# v1.3.1

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha1 hash | md5 hash
------ | --------- | --------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.1/kubernetes.tar.gz) | `5645b12beda22137204439de8260c62c9925f89b` | `ae6e9902ec70c1322d9a0a29ef385190`

## Changelog since v1.3.0

### Other notable changes

* Fix watch cache filtering ([[ref]]([ref]), a contributor)



# v1.3.0

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha1 hash | md5 hash
------ | --------- | --------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.0/kubernetes.tar.gz) | `88249c443d438666928379aa7fe865b389ed72ea` | `9270f001aef8c03ff5db63456ca9eecc`

## Highlights

* Authorization:
  * **Alpha** RBAC authorization API group
* Federation
  * federation api group is now **beta**
  * Services from all federated clusters are now registered in Cloud DNS (AWS and GCP).
* Stateful Apps:
  * **alpha** PetSets manage stateful apps
  * **alpha** Init containers provide one-time setup for stateful containers
* Updating:
  * Retry Pod/RC updates in kubectl rolling-update.
  * Stop 'kubectl drain' deleting pods with local storage.
  * Add `kubectl rollout status`
* Security/Auth
  * L7 LB controller and disk attach controllers run on master, so nodes do not need those privileges.
  * Setting TLS1.2 minimum
  * `kubectl create secret tls` command
  * Webhook Token Authenticator
  * **beta** PodSecurityPolicy objects limits use of security-sensitive features by pods.
* Kubectl
  * Display line number on JSON errors
  * Add flag -t as shorthand for --tty
* Resources
  * Improved node stability by *optionally* evicting pods upon memory pressure - [Design Doc](https://code.example.com/kubernetes/kubernetes/blob/release-1.3/docs/proposals/kubelet-eviction.md)
  * **alpha**: NVIDIA GPU support ([[ref]]([ref]), a contributor)
  * Adding loadBalancer services and nodeports services to quota system

## Known Issues and Important Steps before Upgrading

The following versions of Docker Engine are supported - *[v1.10]([ref])*, *[v1.11]([ref])*
Although *v1.9* is still compatible, we recommend upgrading to one of the supported versions.
All prior versions of docker will not be supported.

#### ThirdPartyResource

If you use ThirdPartyResource objects, they have moved from being namespaced-scoped to be cluster-scoped. Before upgrading to 1.3.0, export and delete any existing ThirdPartyResource objects using a 1.2.x client:

kubectl get thirdpartyresource --all-namespaces -o yaml > tprs.yaml
kubectl delete -f tprs.yaml

After upgrading to 1.3.0, re-register the third party resource objects at the root scope (using a 1.3 server and client):

kubectl create -f tprs.yaml

#### kubectl

Kubectl flag `--container-port` flag is deprecated: it will be removed in the future, please use `--target-port` instead.

#### kubernetes Core Known Issues

- Kube Proxy crashes infrequently due to a docker bug ([[ref]]([ref]))
  - This issue can be resolved by restarting docker daemon
- CORS works only in insecure mode ([[ref]]([ref]))
- Persistent volume claims gets added incorrectly after being deleted under stress. Happens very infrequently. ([[ref]]([ref]))

#### Docker runtime Known Issues

- Kernel crash with Aufs storage driver on Debian Jessie ([[ref]]([ref]))
  - Consider running the *new* [kubernetes node problem detector](https://github.com/kubernetes/node-problem-detector) to identify this (and other) kernel issues automatically.

- File descriptors are leaked in docker v1.11 ([[ref]]([ref]))
- Additional memory overhead per container in docker v1.11 ([[ref]]([ref]))
- [List of upstream fixes]([ref]) for docker v1.10 identified by RedHat

#### Rkt runtime Known Issues

- A detailed list of known issues can be found [here](https://code.example.com/kubernetes/kubernetes.github.io/blob/release-1.3/docs/getting-started-guides/rkt/notes.md)

*More Instructions coming soon*

## Provider-specific Notes

* AWS
  * Support for ap-northeast-2 region (Seoul)
  * Allow cross-region image pulling with ECR
  * More reliable kube-up/kube-down
  * Enable ICMP Type 3 Code 4 for ELBs
  * ARP caching fix
  * Use /dev/xvdXX names
  * ELB:
    * ELB proxy protocol support 
	* mixed plaintext/encrypted ports support in ELBs
    * SSL support for ELB listeners
  * Allow VPC CIDR to be specified (experimental)
  * Fix problems with >2 security groups
* GCP:
  * Enable using gcr.io as a Docker registry mirror.
  * Make bigger master root disks in GCE for large clusters.
  * Change default clusterCIDRs from /16 to /14 allowing 1000 Node clusters by default.
  * Allow Debian Jessie on GCE.
  * Node problem detector addon pod detects and reports kernel deadlocks.
* OpenStack
  * Provider added.
* VSphere:
  * Provider updated.

## Previous Releases Included in v1.3.0

- [v1.3.0-beta.3](CHANGELOG.md#v130-beta3)
- [v1.3.0-beta.2](CHANGELOG.md#v130-beta2)
- [v1.3.0-beta.1](CHANGELOG.md#v130-beta1)
- [v1.3.0-alpha.5](CHANGELOG.md#v130-alpha5)
- [v1.3.0-alpha.4](CHANGELOG.md#v130-alpha4)
- [v1.3.0-alpha.3](CHANGELOG.md#v130-alpha3)
- [v1.3.0-alpha.2](CHANGELOG.md#v130-alpha2)
- [v1.3.0-alpha.1](CHANGELOG.md#v130-alpha1)



# v1.3.0-beta.3

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha1 hash | md5 hash
------ | --------- | --------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.0-beta.3/kubernetes.tar.gz) | `9d18964a294f356bfdc841957dcad8ff35ed909c` | `ee5fcdf86645135ed132663967876dd6`

## Changelog since v1.3.0-beta.2

### Action Required

* [kubelet] Allow opting out of automatic cloud provider detection in kubelet. By default kubelet will auto-detect cloud providers ([[ref]]([ref]), a contributor)
* If you use one of the kube-dns replication controller manifest in `cluster/saltbase/salt/kube-dns`, i.e. `cluster/saltbase/salt/kube-dns/{skydns-rc.yaml.base,skydns-rc.yaml.in}`, either substitute one of `__PILLAR__FEDERATIONS__DOMAIN__MAP__` or `{{ pillar['federations_domain_map'] }}` with the corresponding federation name to domain name value or remove them if you do not support cluster federation at this time. If you plan to substitute the parameter with its value, here is an example for `{{ pillar['federations_domain_map'] }}` ([[ref]]([ref]), a contributor)
    * pillar['federations_domain_map'] = "- --federations=myfederation=federation.test"
    * where `myfederation` is the name of the federation and `federation.test` is the domain name registered for the federation.
* federation: Upgrading the groupversion to v1beta1 ([[ref]]([ref]), a contributor)
* Set Dashboard UI version to v1.1.0 ([[ref]]([ref]), a contributor)

### Other notable changes

* Build: Add KUBE_GCS_RELEASE_BUCKET_MIRROR option to push-ci-build.sh ([[ref]]([ref]), a contributor)
* Image GC logic should compensate for reserved blocks ([[ref]]([ref]), a contributor)
* Bump minimum API version for docker to 1.21 ([[ref]]([ref]), a contributor)
* Adding lock files for kubeconfig updating ([[ref]]([ref]), a contributor)
* federation service controller: fixing the logic to update DNS records ([[ref]]([ref]), a contributor)
* federation: Updating KubeDNS to try finding a local service first for federation query ([[ref]]([ref]), a contributor)
* Support journal logs in fluentd-gcp on GCI ([[ref]]([ref]), a contributor)
* Copy and display source location prominently on Kubernetes instances ([[ref]]([ref]), a contributor)
* Federation e2e support for AWS ([[ref]]([ref]), a contributor)
* Copy and display source location prominently on Kubernetes instances ([[ref]]([ref]), a contributor)
* AWS/GCE: Spread PetSet volume creation across zones, create GCE volumes in non-master zones ([[ref]]([ref]), a contributor)
* GCE provider: Create TargetPool with 200 instances, then update with rest ([[ref]]([ref]), a contributor)
* Add sources to server tarballs. ([[ref]]([ref]), a contributor)
* Retry Pod/RC updates in kubectl rolling-update ([[ref]]([ref]), a contributor)
* AWS kube-up: Authorize route53 in the IAM policy ([[ref]]([ref]), a contributor)
* Allow conformance tests to run on non-GCE providers ([[ref]]([ref]), a contributor)
* AWS kube-up: move to Docker 1.11.2 ([[ref]]([ref]), a contributor)
* Fixed an issue that Deployment may be scaled down further than allowed by maxUnavailable when minReadySeconds is set. ([[ref]]([ref]), a contributor)



# v1.3.0-beta.2

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha1 hash | md5 hash
------ | --------- | --------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.0-beta.2/kubernetes.tar.gz) | `9c95762970b943d6c6547f0841c1e5471148b0e3` | `dc9e8560f24459b2313317b15910bee7`

## Changes since v1.3.0-beta.1

### Experimental Features

* Init containers enable pod authors to perform tasks before their normal containers start. Each init container is started in order, and failing containers will prevent the application from starting. ([[ref]]([ref]), a contributor)

### Other notable changes

* GCE provider: Limit Filter calls to regexps rather than large blobs ([[ref]]([ref]), a contributor)
* Show LASTSEEN, the sorting key, as the first column in `kubectl get event` output ([[ref]]([ref]), a contributor)
* GCI: fix kubectl permission issue [[ref]]([ref]) ([[ref]]([ref]), a contributor)
* Add federation api and cm servers to hyperkube ([[ref]]([ref]), a contributor)
* federation: Creating kubeconfig files to be used for creating secrets for clusters on aws and gke ([[ref]]([ref]), a contributor)
* AWS: Enable ICMP Type 3 Code 4 for ELBs ([[ref]]([ref]), a contributor)
* Bumped Heapster to v1.1.0. ([[ref]]([ref]), a contributor)
    * More details about the release [ref]
* Deleting federation-push.sh ([[ref]]([ref]), a contributor)
* Validate-cluster finishes shortly after at most ALLOWED_NOTREADY_NODE… ([[ref]]([ref]), a contributor)
* AWS kube-down: Issue warning if VPC not found ([[ref]]([ref]), a contributor)
* gce/kube-down: Parallelize IGM deletion, batch more ([[ref]]([ref]), a contributor)
* Enable dynamic allocation of heapster/eventer cpu request/limit ([[ref]]([ref]), a contributor)
* 'kubectl describe pv' now shows events ([[ref]]([ref]), a contributor)
* AWS kube-up: set net.ipv4.neigh.default.gc_thresh1=0 to avoid ARP over-caching ([[ref]]([ref]), a contributor)
* AWS volumes: Use /dev/xvdXX names with EC2 ([[ref]]([ref]), a contributor)
* Add a test config variable to specify desired Docker version to run on GCI. ([[ref]]([ref]), a contributor)
* Check for thin_is binary in path for devicemapper when using ThinPoolWatcher and fix uint64 overflow issue for CPU stats ([[ref]]([ref]), a contributor)
* Change default value of deleting-pods-burst to 1 ([[ref]]([ref]), a contributor)
* MESOS: fix race condition in contrib/mesos/pkg/queue/delay ([[ref]]([ref]), a contributor)
* including federation binaries in the list of images we push during release ([[ref]]([ref]), a contributor)
* fix updatePod() of RS and RC controllers ([[ref]]([ref]), a contributor)
* Change default value of deleting-pods-burst to 1 ([[ref]]([ref]), a contributor)
* A new volume manager was introduced in kubelet that synchronizes volume mount/unmount (and attach/detach, if attach/detach controller is not enabled). ([[ref]]([ref]), a contributor)
    * This eliminates the race conditions between the pod creation loop and the orphaned volumes loops. It also removes the unmount/detach from the `syncPod()` path so volume clean up never blocks the `syncPod` loop.



# v1.3.0-beta.1

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha1 hash | md5 hash
------ | --------- | --------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.0-beta.1/kubernetes.tar.gz) | `2b54995ee8f52d78dc31c3d7291e8dfa5c809fe7` | `f1022a84c3441cae4ebe1d295470be8f`

## Changes since v1.3.0-alpha.5

### Action Required

* Fixing logic to generate ExternalHost in genericapiserver ([[ref]]([ref]), a contributor)
* federation: Updating federation-controller-manager to use secret to get federation-apiserver's kubeconfig ([[ref]]([ref]), a contributor)

### Other notable changes

* federation: fix dns provider initialization issues ([[ref]]([ref]), a contributor)
* Updating federation up scripts to work in non e2e setup ([[ref]]([ref]), a contributor)
* version bump for gci to milestone 53 ([[ref]]([ref]), a contributor)
* kubectl apply: retry applying a patch if a version conflict error is encountered ([[ref]]([ref]), a contributor)
* Revert "Wait for arc.getArchive() to complete before running tests" ([[ref]]([ref]), a contributor)
* ResourceQuota BestEffort scope aligned with Pod level QoS ([[ref]]([ref]), a contributor)
* The AWS cloudprovider will cache results from DescribeInstances() if the set of nodes hasn't changed ([[ref]]([ref]), a contributor)
* GCE provider: Log full contents of long operations ([[ref]]([ref]), a contributor)
* Fix system container detection in kubelet on systemd. ([[ref]]([ref]), a contributor)
    * This fixed environments where CPU and Memory Accounting were not enabled on the unit that launched the kubelet or docker from reporting the root cgroup when monitoring usage stats for those components.
* New default horizontalpodautoscaler/v1 generator for kubectl autoscale. ([[ref]]([ref]), a contributor)
    * Use autoscaling/v1 in kubectl by default.
* federation: Adding dnsprovider flags to federation-controller-manager ([[ref]]([ref]), a contributor)
* federation service controller: fixing a bug so that existing services are created in newly registered clusters ([[ref]]([ref]), a contributor)
* Rename environment variables (KUBE_)ENABLE_NODE_AUTOSCALER to (KUBE_)ENABLE_CLUSTER_AUTOSCALER.  ([[ref]]([ref]), a contributor)
* support for mounting local-ssds on GCI ([[ref]]([ref]), a contributor)
* AWS: support mixed plaintext/encrypted ports in ELBs via service.beta.kubernetes.io/aws-load-balancer-ssl-ports annotation ([[ref]]([ref]), a contributor)
* Updating e2e docs with instructions on running federation tests ([[ref]]([ref]), a contributor)
* LBaaS v2 Support for Openstack Cloud Provider Plugin ([[ref]]([ref]), a contributor)
* GCI: add support for network plugin ([[ref]]([ref]), a contributor)
* Bump cAdvisor to v0.23.3 ([[ref]]([ref]), a contributor)
* Stop 'kubectl drain' deleting pods with local storage. ([[ref]]([ref]), a contributor)
* Networking e2es: Wait for all nodes to be schedulable in kubeproxy and networking tests ([[ref]]([ref]), a contributor)
* change clientset of service controller to versioned ([[ref]]([ref]), a contributor)
* Use gcr.io as a Docker registry mirror when setting up a cluster in GCE. ([[ref]]([ref]), a contributor)
* correction on rbd volume object and defaults ([[ref]]([ref]), a contributor)
* Bump GCE debian image to container-v1-3-v20160604 ([[ref]]([ref]), a contributor)
* Option to enable http2 on client connections. ([[ref]]([ref]), a contributor)
* kubectl get ingress output remove rules ([[ref]]([ref]), a contributor)
* AWS kube-up: Remove SecurityContextDeny admission controller (to mirror GCE) ([[ref]]([ref]), a contributor)
* Fix third party ([[ref]]([ref]), a contributor)
* AWS Route53 dnsprovider ([[ref]]([ref]), a contributor)
* GCI/Trusty: support the Docker registry mirror ([[ref]]([ref]), a contributor)
* Kubernetes v1.3 introduces a new Attach/Detach Controller. This controller manages attaching and detaching of volumes on-behalf of nodes.  ([[ref]]([ref]), a contributor)
    * This ensures that attachment and detachment of volumes is independent of any single nodes’ availability. Meaning, if a node or kubelet becomes unavailable for any reason, the volumes attached to that node will be detached so they are free to be attached to other nodes.
    * Specifically the new controller watches the API server for scheduled pods. It processes each pod and ensures that any volumes that implement the volume Attacher interface are attached to the node their pod is scheduled to.
    * When a pod is deleted, the controller waits for the volume to be safely unmounted by kubelet. It does this by waiting for the volume to no longer be present in the nodes Node.Status.VolumesInUse list. If the volume is not safely unmounted by kubelet within a pre-configured duration (3 minutes in Kubernetes v1.3), the controller unilaterally detaches the volume (this prevents volumes from getting stranded on nodes that become unavailable).
    * In order to remain backwards compatible, the new controller only manages attach/detach of volumes that are scheduled to nodes that opt-in to controller management. Nodes running v1.3 or higher of Kubernetes opt-in to controller management by default by setting the "volumes.kubernetes.io/controller-managed-attach-detach" annotation on the Node object on startup. This behavior is gated by a new kubelet flag, "enable-controller-attach-detach,” (default true).
    * In order to safely upgrade an existing Kubernetes cluster without interruption of volume attach/detach logic:
        * First upgrade the master to Kubernetes v1.3.
            * This will start the new attach/detach controller.
            * The new controller will initially ignore volumes for all nodes since they lack the "volumes.kubernetes.io/controller-managed-attach-detach" annotation.
        * Then upgrade nodes to Kubernetes v1.3.
            * As nodes are upgraded, they will automatically, by default, opt-in to attach/detach controller management, which will cause the controller to start managing attaches/detaches for volumes that get scheduled to those nodes.
* Added DNS Reverse Record logic for service IPs ([[ref]]([ref]), a contributor)
* read gluster log to surface glusterfs plugin errors properly in describe events ([[ref]]([ref]), a contributor)



# v1.3.0-alpha.5

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha1 hash | md5 hash
------ | --------- | --------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.0-alpha.5/kubernetes.tar.gz) | `724bf5a4437ca9dc75d9297382f47a179e8dc5a6` | `2a8b4a5297df3007fce69f1e344fd87e`

## Changes since v1.3.0-alpha.4

### Action Required

* Add direct serializer ([[ref]]([ref]), a contributor)
* Add a NodeCondition "NetworkUnavailable" to prevent scheduling onto a node until the routes have been created  ([[ref]]([ref]), a contributor)
* Add garbage collector into kube-controller-manager ([[ref]]([ref]), a contributor)
* Add orphaning finalizer logic to GC ([[ref]]([ref]), a contributor)
* GCI-backed masters mount srv/kubernetes and srv/sshproxy in the right place ([[ref]]([ref]), a contributor)
* Updaing QoS policy to be at the pod level ([[ref]]([ref]), a contributor)
* add CIDR allocator for NodeController ([[ref]]([ref]), a contributor)
* Adding garbage collector controller ([[ref]]([ref]), a contributor)

### Other notable changes

* Fix a bug with pluralization of third party resources ([[ref]]([ref]), a contributor)
* Run l7 controller on master  ([[ref]]([ref]), a contributor)
* AWS: ELB proxy protocol support via annotation service.beta.kubernetes.io/aws-load-balancer-proxy-protocol ([[ref]]([ref]), a contributor)
* kubectl run --restart=Never creates pods ([[ref]]([ref]), a contributor)
* Add LabelSelector to PersistentVolumeClaimSpec ([[ref]]([ref]), a contributor)
* Removed metrics api group ([[ref]]([ref]), a contributor)
* Fixed check in kubectl autoscale: cpu consumption can be higher than 100%. ([[ref]]([ref]), a contributor)
* Add support for 3rd party objects to kubectl label ([[ref]]([ref]), a contributor)
* Move shell completion generation into 'kubectl completion' command ([[ref]]([ref]), a contributor)
* Fix strategic merge diff list diff bug ([[ref]]([ref]), a contributor)
* Setting TLS1.2 minimum because TLS1.0 and TLS1.1 are vulnerable ([[ref]]([ref]), a contributor)
* Kubelet: Periodically reporting image pulling progress in log ([[ref]]([ref]), a contributor)
* Federation service controller is one key component of federation controller manager, it watches federation service, creates/updates services to all registered clusters, and update DNS records to global DNS server. ([[ref]]([ref]), a contributor)
* Stabilize map order in kubectl describe ([[ref]]([ref]), a contributor)
* Google Cloud DNS dnsprovider - replacement for [[ref]]([ref]) ([[ref]]([ref]), a contributor)
* Fix system container detection in kubelet on systemd. ([[ref]]([ref]), a contributor)
    * This fixed environments where CPU and Memory Accounting were not enabled on the unit that launched the kubelet or docker from reporting the root cgroup when monitoring usage stats for those components.
* Added pods-per-core to kubelet. [[ref]]([ref]) ([[ref]]([ref]), a contributor)
* promote sourceRange into service spec ([[ref]]([ref]), a contributor)
* kube-controller-manager: Add configure-cloud-routes option ([[ref]]([ref]), a contributor)
* kubelet: reading cloudinfo from cadvisor ([[ref]]([ref]), a contributor)
* Disable cAdvisor event storage by default ([[ref]]([ref]), a contributor)
* Remove docker-multinode ([[ref]]([ref]), a contributor)
* nodecontroller: Fix log message on successful update ([[ref]]([ref]), a contributor)
* remove deprecated generated typed clients ([[ref]]([ref]), a contributor)
* Kubenet host-port support through iptables ([[ref]]([ref]), a contributor)
* Add metrics support for a GCE PD, EC2 EBS & Azure File volumes ([[ref]]([ref]), a contributor)
* Bump cAdvisor to v0.23.2 - See [changelog](https://github.com/google/cadvisor/blob/master/CHANGELOG.md) for details ([[ref]]([ref]), a contributor)
* Alpha version of "Role Based Access Control" API. ([[ref]]([ref]), a contributor)
* Add Seccomp API ([[ref]]([ref]), a contributor)
* AWS: Fix long-standing bug in stringSetToPointers ([[ref]]([ref]), a contributor)
* Add dnsmasq as a DNS cache in kube-dns pod ([[ref]]([ref]), a contributor)
* routecontroller: Add wait.NonSlidingUntil, use it ([[ref]]([ref]), a contributor)
* Attempt 2: Bump GCE containerVM to container-v1-3-v20160517 (Docker 1.11.1) again. ([[ref]]([ref]), a contributor)
* Downward API implementation for resources limits and requests ([[ref]]([ref]), a contributor)
* GCE clusters start using GCI as the default OS image for masters ([[ref]]([ref]), a contributor)
* Add a 'kubectl clusterinfo dump' option ([[ref]]([ref]), a contributor)
* Fixing heapster memory requirements. ([[ref]]([ref]), a contributor)
* Handle federated service name lookups in kube-dns. ([[ref]]([ref]), a contributor)
* Support sort-by timestamp in kubectl get ([[ref]]([ref]), a contributor)
* vSphere Volume Plugin Implementation ([[ref]]([ref]), a contributor)
* ResourceQuota controller uses rate limiter to prevent hot-loops in error situations ([[ref]]([ref]), a contributor)
* Fix hyperkube flag parsing ([[ref]]([ref]), a contributor)
* Add a kubectl create secret tls command ([[ref]]([ref]), a contributor)
* Introduce a new add-on pod NodeProblemDetector. ([[ref]]([ref]), a contributor)
    * NodeProblemDetector is a DaemonSet running on each node, monitoring node health and reporting node problems as NodeCondition and Event. Currently it already supports kernel log monitoring, and will support more problem detection in the future. It is enabled by default on gce now.
* Handle cAdvisor partial failures ([[ref]]([ref]), a contributor)
* Use SkyDNS as a library for a more integrated kube DNS ([[ref]]([ref]), a contributor)
* Introduce node memory pressure condition to scheduler ([[ref]]([ref]), a contributor)
* Fix detection of docker cgroup on RHEL ([[ref]]([ref]), a contributor)
* Kubelet evicts pods when available memory falls below configured eviction thresholds ([[ref]]([ref]), a contributor)
* Use protobufs by default to communicate with apiserver (still store JSONs in etcd) ([[ref]]([ref]), a contributor)
* Implement NetworkPolicy v1beta1 API object / client support. ([[ref]]([ref]), a contributor)
* Only expose top N images in `NodeStatus` ([[ref]]([ref]), a contributor)
* Extend secrets volumes with path control ([[ref]]([ref]), a contributor)
* With this PR, kubectl and other RestClient's using the AuthProvider framework can make OIDC authenticated requests, and, if there is a refresh token present, the tokens will be refreshed as needed. ([[ref]]([ref]), a contributor)
* Make addon-manager cross-platform and use it with hyperkube ([[ref]]([ref]), a contributor)
* kubelet: Optionally, have kubelet exit if lock file contention is observed, using --exit-on-lock-contention flag ([[ref]]([ref]), a contributor)
* Bump up glbc version to 0.6.2 ([[ref]]([ref]), a contributor)
* Add "kubectl set image" for easier updating container images (for pods or resources with pod templates).  ([[ref]]([ref]), a contributor)
* NodeController doesn't evict Pods if no Nodes are Ready ([[ref]]([ref]), a contributor)
* Incompatible change of kube-up.sh:  ([[ref]]([ref]), a contributor)
    * When turning on cluster autoscaler by setting KUBE_ENABLE_NODE_AUTOSCALER=true,KUBE_AUTOSCALER_MIN_NODES and KUBE_AUTOSCALER_MAX_NODES need to be set.
* systemd node spec proposal ([[ref]]([ref]), a contributor)
* Bump GCE ContainerVM to container-v1-3-v20160517 (Docker 1.11.1) ([[ref]]([ref]), a contributor)
* AWS: Move enforcement of attached AWS device limit from kubelet to scheduler ([[ref]]([ref]), a contributor)
* Refactor persistent volume controller ([[ref]]([ref]), a contributor)
* Add support for running GCI on the GCE cloud provider ([[ref]]([ref]), a contributor)
* Implement taints and tolerations ([[ref]]([ref]), a contributor)
* Add init containers to pods ([[ref]]([ref]), a contributor)



# v1.3.0-alpha.4

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha1 hash | md5 hash
------ | --------- | --------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.0-alpha.4/kubernetes.tar.gz) | `758e97e7e50153840379ecd9f8fda1869543539f` | `4e18ae6a428c99fcc30e2137d7c41854`

## Changes since v1.3.0-alpha.3

### Action Required

* validate third party resources ([[ref]]([ref]), a contributor)
* Automatically create the kube-system namespace ([[ref]]([ref]), a contributor)
* Make ThirdPartyResource a root scoped object ([[ref]]([ref]), a contributor)
* mark container-port flag as deprecated ([[ref]]([ref]), a contributor)
* Provide flags to use etcd3 backed storage ([[ref]]([ref]), a contributor)

### Other notable changes

* Fix hyperkube's layer caching, and remove --make-symlinks at build time ([[ref]]([ref]), a contributor)
* AWS: More support for ap-northeast-2 region ([[ref]]([ref]), a contributor)
* Make bigger master root disks in GCE for large clusters ([[ref]]([ref]), a contributor)
* AWS kube-down: don't fail if ELB not in VPC - [[ref]]([ref]) ([[ref]]([ref]), a contributor)
* Build hyperkube in hack/local-up-cluster instead of separate binaries ([[ref]]([ref]), a contributor)
* enable recursive processing in kubectl rollout ([[ref]]([ref]), a contributor)
* Support struct,array,slice types when sorting kubectl output ([[ref]]([ref]), a contributor)
* federated api servers: Adding a discovery summarizer server ([[ref]]([ref]), a contributor)
* AWS: Allow cross-region image pulling with ECR ([[ref]]([ref]), a contributor)
* Automatically add node labels beta.kubernetes.io/{os,arch} ([[ref]]([ref]), a contributor)
* kubectl "rm" will suggest using "delete"; "ps" and "list" will suggest "get". ([[ref]]([ref]), a contributor)
* Add IPv6 address support for pods - does NOT include services ([[ref]]([ref]), a contributor)
* Use local disk for ConfigMap volume instead of tmpfs ([[ref]]([ref]), a contributor)
* Alpha support for scheduling pods on machines with NVIDIA GPUs whose kubelets use the `--experimental-nvidia-gpus` flag, using the alpha.kubernetes.io/nvidia-gpu resource  ([[ref]]([ref]), a contributor)
* AWS: SSL support for ELB listeners through annotations ([[ref]]([ref]), a contributor)
* Implement `kubectl rollout status` that can be used to watch a deployment's rollout status ([[ref]]([ref]), a contributor)
* Webhook Token Authenticator ([[ref]]([ref]), a contributor)
* Update PodSecurityPolicy types and add admission controller that could enforce them ([[ref]]([ref]), a contributor)
* Introducing ScheduledJobs as described in [the proposal](docs/proposals/scheduledjob.md) as part of `batch/v2alpha1` version (experimental feature). ([[ref]]([ref]), a contributor)
* kubectl now supports validation of nested objects with different ApiGroups (e.g. objects in a List) ([[ref]]([ref]), a contributor)
* Change default clusterCIDRs from /16 to /14 in GCE configs allowing 1000 Node clusters by default. ([[ref]]([ref]), a contributor)
* Add 'kubectl set' ([[ref]]([ref]), a contributor)
* vSphere Cloud Provider Implementation  ([[ref]]([ref]), a contributor)
* Added JobTemplate, a preliminary step for ScheduledJob and Workflow ([[ref]]([ref]), a contributor)
* Openstack provider ([[ref]]([ref]), a contributor)
* AWS kube-up: Allow VPC CIDR to be specified (experimental) ([[ref]]([ref]), a contributor)
* Return "410 Gone" errors via watch stream when using watch cache ([[ref]]([ref]), a contributor)
* GKE provider: Add cluster-ipv4-cidr and arbitrary flags ([[ref]]([ref]), a contributor)
* AWS kube-up: Increase timeout waiting for docker start ([[ref]]([ref]), a contributor)
* Sort resources in quota errors to avoid duplicate events ([[ref]]([ref]), a contributor)
* Display line number on JSON errors ([[ref]]([ref]), a contributor)
* If the cluster node count exceeds the GCE TargetPool maximum (currently 1000), ([[ref]]([ref]), a contributor)
    * randomly select which nodes are members of Kubernetes External Load Balancers.
* Clarify supported version skew between masters, nodes, and clients ([[ref]]([ref]), a contributor)
* Move godeps to vendor/ ([[ref]]([ref]), a contributor)
* Introduce events flag for describers ([[ref]]([ref]), a contributor)
* run kube-addon-manager in a static pod ([[ref]]([ref]), a contributor)
* Reimplement 'pause' in C - smaller footprint all around ([[ref]]([ref]), a contributor)
* Add subPath to mount a child dir or file of a volumeMount ([[ref]]([ref]), a contributor)
* Handle image digests in node status and image GC ([[ref]]([ref]), a contributor)
* PLEG: reinspect pods that failed prior inspections ([[ref]]([ref]), a contributor)
* Fix kubectl create secret/configmap to allow = values ([[ref]]([ref]), a contributor)
* Upgrade installed packages when building hyperkube to improve the security profile ([[ref]]([ref]), a contributor)
* GCI/Trusty: Support ABAC authorization ([[ref]]([ref]), a contributor)
* fix cinder volume dir umount issue [[ref]]([ref]) ([[ref]]([ref]), a contributor)
* Inter pod topological affinity and anti-affinity implementation ([[ref]]([ref]), a contributor)
* start etcd compactor in background ([[ref]]([ref]), a contributor)
* GCI: Add two GCI specific metadata pairs ([[ref]]([ref]), a contributor)
* Ensure status is not changed during an update of PV, PVC, HPA objects ([[ref]]([ref]), a contributor)
* GCE: Prefer preconfigured node tags for firewalls, if available ([[ref]]([ref]), a contributor)
* kubectl rolling-update support for same image ([[ref]]([ref]), a contributor)
* Add an entry to the salt config to allow Debian jessie on GCE. ([[ref]]([ref]), a contributor)
    * As with the existing Wheezy image on GCE, docker is expected to already be installed in the image.
* Mark kube-push.sh as broken ([[ref]]([ref]), a contributor)
* AWS: Add support for ap-northeast-2 region (Seoul) ([[ref]]([ref]), a contributor)
* GCI: Update the command to get the image ([[ref]]([ref]), a contributor)
* Port-forward: use out and error streams instead of glog ([[ref]]([ref]), a contributor)
* Promote Pod Hostname & Subdomain to fields (were annotations) ([[ref]]([ref]), a contributor)
* Validate deletion timestamp doesn't change on update ([[ref]]([ref]), a contributor)
* Add flag -t as shorthand for --tty ([[ref]]([ref]), a contributor)
* Add support for running clusters on GCI ([[ref]]([ref]), a contributor)
* Switch to ABAC authorization from AllowAll ([[ref]]([ref]), a contributor)
* Fix DeletingLoadBalancer event generation. ([[ref]]([ref]), a contributor)



# v1.3.0-alpha.3

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha1 hash | md5 hash
------ | --------- | --------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.0-alpha.3/kubernetes.tar.gz) | `01e0dc68653173614dc99f44875173478f837b38` | `ae22c35f3a963743d21daa17683e0288`

## Changes since v1.3.0-alpha.2

### Action Required

* Updating go-restful to generate "type":"object" instead of "type":"any" in swagger-spec (breaks kubectl 1.1) ([[ref]]([ref]), a contributor)
* Make watch cache treat resourceVersion consistent with uncached watch ([[ref]]([ref]), a contributor)

### Other notable changes

* Trusty: Add retry in curl commands ([[ref]]([ref]), a contributor)
* Collect and expose runtime's image storage usage via Kubelet's /stats/summary endpoint ([[ref]]([ref]), a contributor)
* Adding loadBalancer services to quota system ([[ref]]([ref]), a contributor)
* Enforce --max-pods in kubelet admission; previously was only enforced in scheduler ([[ref]]([ref]), a contributor)
* All clients under ClientSet share one RateLimiter. ([[ref]]([ref]), a contributor)
* Remove requirement that Endpoints IPs be IPv4 ([[ref]]([ref]), a contributor)
* Fix unintended change of Service.spec.ports[].nodePort during kubectl apply ([[ref]]([ref]), a contributor)
* Don't log private SSH key ([[ref]]([ref]), a contributor)
* Incremental improvements to kubelet e2e tests ([[ref]]([ref]), a contributor)
* Bridge off-cluster traffic into services by masquerading. ([[ref]]([ref]), a contributor)
* Flush conntrack state for removed/changed UDP Services ([[ref]]([ref]), a contributor)
* Allow setting the Host header in a httpGet probe ([[ref]]([ref]), a contributor)
* Fix goroutine leak in ssh-tunnel healthcheck. ([[ref]]([ref]), a contributor)
* Fix gce.getDiskByNameUnknownZone logic. ([[ref]]([ref]), a contributor)
* Make etcd cache size configurable ([[ref]]([ref]), a contributor)
* Drain pods created from ReplicaSets in 'kubectl drain' ([[ref]]([ref]), a contributor)
* Make kubectl edit not convert GV on edits ([[ref]]([ref]), a contributor)
* don't ship kube-registry-proxy and pause images in tars. ([[ref]]([ref]), a contributor)
* Do not throw creation errors for containers that fail immediately after being started ([[ref]]([ref]), a contributor)
* Add a client flag to delete "--now" for grace period 0 ([[ref]]([ref]), a contributor)
* add act-as powers ([[ref]]([ref]), a contributor)
* Build Kubernetes, etcd and flannel for arm64 and ppc64le ([[ref]]([ref]), a contributor)
* Honor starting resourceVersion in watch cache ([[ref]]([ref]), a contributor)
* Update the pause image to build for arm64 and ppc64le ([[ref]]([ref]), a contributor)
* Return more useful error information when a persistent volume fails to mount ([[ref]]([ref]), a contributor)
* Trusty: Avoid unnecessary in-memory temp files ([[ref]]([ref]), a contributor)
* e2e: fix error checking in kubelet stats ([[ref]]([ref]), a contributor)
* Fixed mounting with containerized kubelet ([[ref]]([ref]), a contributor)
* Adding nodeports services to quota ([[ref]]([ref]), a contributor)
* e2e: adapt kubelet_perf.go to use the new summary metrics API ([[ref]]([ref]), a contributor)
* kubelet: add RSS memory to the summary API ([[ref]]([ref]), a contributor)



# v1.3.0-alpha.2

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha1 hash | md5 hash
------ | --------- | --------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.0-alpha.2/kubernetes.tar.gz) | `305c8c2af7e99d463dbbe4208ecfe2b50585e796` | `aadb8d729d855e69212008f8fda628c0`

## Changes since v1.3.0-alpha.1

### Other notable changes

* Make kube2sky and skydns docker images cross-platform ([[ref]]([ref]), a contributor)
* Allowing type object in kubectl swagger validation ([[ref]]([ref]), a contributor)
* Fix TerminationMessagePath ([[ref]]([ref]), a contributor)
* Trusty: Do not create the docker-daemon cgroup ([[ref]]([ref]), a contributor)
* Make ConfigMap volume readable as non-root ([[ref]]([ref]), a contributor)
* only include running and pending pods in daemonset should place calculation ([[ref]]([ref]), a contributor)
* Upgrade to golang 1.6 ([[ref]]([ref]), a contributor)
* Cross-build hyperkube and debian-iptables for ARM. Also add a flannel image ([[ref]]([ref]), a contributor)
* Add a timeout to the sshDialer to prevent indefinite hangs. ([[ref]]([ref]), a contributor)
* Ensure object returned by volume getCloudProvider incorporates cloud config ([[ref]]([ref]), a contributor)
* Update Dashboard UI addon to v1.0.1 ([[ref]]([ref]), a contributor)
* Add zsh completion for kubectl ([[ref]]([ref]), a contributor)
* AWS kube-up: tolerate a lack of ephemeral volumes ([[ref]]([ref]), a contributor)
* duplicate kube-apiserver to federated-apiserver ([[ref]]([ref]), a contributor)
* Kubelet: Start using the official docker engine-api ([[ref]]([ref]), a contributor)
* Fix so setup-files don't recreate/invalidate certificates that already exist ([[ref]]([ref]), a contributor)
* A pod never terminated if a container image registry was unavailable ([[ref]]([ref]), a contributor)
* Fix jsonpath to handle maps with key of nonstring types ([[ref]]([ref]), a contributor)
* Trusty: Regional release .tar.gz support ([[ref]]([ref]), a contributor)
* Add support for 3rd party objects to kubectl ([[ref]]([ref]), a contributor)
* Remove unnecessary override of /etc/init.d/docker on containervm image. ([[ref]]([ref]), a contributor)
* make docker-checker more robust ([[ref]]([ref]), a contributor)
* Change kube-proxy & fluentd CPU request to 20m/80m. ([[ref]]([ref]), a contributor)
* Create a new Deployment in kube-system for every version. ([[ref]]([ref]), a contributor)
* IngressTLS: allow secretName to be blank for SNI routing ([[ref]]([ref]), a contributor)
* don't sync deployment when pod selector is empty ([[ref]]([ref]), a contributor)
* AWS: Fix problems with >2 security groups ([[ref]]([ref]), a contributor)



# v1.3.0-alpha.1

[Documentation](http://kubernetes.github.io) & [Examples](http://releases.k8s.io/release-1.3/examples)

## Downloads

binary | sha1 hash | md5 hash
------ | --------- | --------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.3.0-alpha.1/kubernetes.tar.gz) | `e0041b08e220a4704ea2ad90a6ec7c8f2120c2d3` | `7bb2df32aea94678f72a8d1f43a12098`

## Changes since v1.2.0

### Action Required

* Disabling swagger ui by default on apiserver. Adding a flag that can enable it ([[ref]]([ref]), a contributor)
* restore ability to run against secured etcd ([[ref]]([ref]), a contributor)

### Other notable changes

* validate that daemonsets don't have empty selectors on creation ([[ref]]([ref]), a contributor)
* Trusty: Update heapster manifest handling code ([[ref]]([ref]), a contributor)
* Support differentiation of OS distro in e2e tests ([[ref]]([ref]), a contributor)
* don't sync daemonsets with selectors that match all pods ([[ref]]([ref]), a contributor)
* Trusty: Avoid reaching GCE custom metadata size limit ([[ref]]([ref]), a contributor)
* Update kubectl help for 1.2 resources ([[ref]]([ref]), a contributor)
* Support addon Deployments, make heapster a deployment with a nanny. ([[ref]]([ref]), a contributor)
* Removing URL query param from swagger UI to fix the XSS issue ([[ref]]([ref]), a contributor)
* Fix hairpin mode ([[ref]]([ref]), a contributor)
* Bump to container-vm-v20160321 ([[ref]]([ref]), a contributor)
* Remove the restart-kube-proxy and restart-apiserver functions ([[ref]]([ref]), a contributor)
* Copy annotations back from RS to Deployment on rollback ([[ref]]([ref]), a contributor)
* Trusty: Support hybrid cluster with nodes on ContainerVM ([[ref]]([ref]), a contributor)
* update expose command description to add deployment ([[ref]]([ref]), a contributor)
* Add a rate limiter to the GCE cloudprovider ([[ref]]([ref]), a contributor)
* Add a Deployment example for kubectl expose. ([[ref]]([ref]), a contributor)
* Use versioned object when computing patch ([[ref]]([ref]), a contributor)
* kubelet: send all recevied pods in one update ([[ref]]([ref]), a contributor)
* Add a SSHKey sync check to the master's healthz (when using SSHTunnels). ([[ref]]([ref]), a contributor)
* Validate minimum CPU limits to be >= 10m ([[ref]]([ref]), a contributor)
* Fix controller-manager race condition issue which cause endpoints flush during restart ([[ref]]([ref]), a contributor)
* MESOS: forward globally declared cadvisor housekeeping flags ([[ref]]([ref]), a contributor)
* Trusty: support developer workflow on base image ([[ref]]([ref]), a contributor)
* Bumped Heapster to stable version 1.0.0 ([[ref]]([ref]), a contributor)
* Deprecating --api-version flag ([[ref]]([ref]), a contributor)
* allow resource.version.group in kubectl ([[ref]]([ref]), a contributor)
* Use SCP to dump logs and parallelize a bit. ([[ref]]([ref]), a contributor)
* update wide option output ([[ref]]([ref]), a contributor)
* Change scheduler logic from random to round-robin ([[ref]]([ref]), a contributor)

Please see the [Releases Page](https://code.example.com/kubernetes/kubernetes/releases) for older releases.

Release notes of older releases can be found in:
- [CHANGELOG-1.2.md](https://code.example.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.2.md)
