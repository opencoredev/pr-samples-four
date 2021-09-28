<!-- BEGIN MUNGE: GENERATED_TOC -->
- [v1.9.11](#v1911)
  - [Downloads for v1.9.11](#downloads-for-v1911)
    - [Client Binaries](#client-binaries)
    - [Server Binaries](#server-binaries)
    - [Node Binaries](#node-binaries)
  - [Changelog since v1.9.10](#changelog-since-v1910)
    - [Action Required](#action-required)
    - [Other notable changes](#other-notable-changes)
- [v1.9.10](#v1910)
  - [Downloads for v1.9.10](#downloads-for-v1910)
    - [Client Binaries](#client-binaries-1)
    - [Server Binaries](#server-binaries-1)
    - [Node Binaries](#node-binaries-1)
  - [Changelog since v1.9.9](#changelog-since-v199)
    - [Other notable changes](#other-notable-changes-1)
- [v1.9.9](#v199)
  - [Downloads for v1.9.9](#downloads-for-v199)
    - [Client Binaries](#client-binaries-2)
    - [Server Binaries](#server-binaries-2)
    - [Node Binaries](#node-binaries-2)
  - [Changelog since v1.9.8](#changelog-since-v198)
    - [Action Required](#action-required-1)
    - [Other notable changes](#other-notable-changes-2)
- [v1.9.8](#v198)
  - [Downloads for v1.9.8](#downloads-for-v198)
    - [Client Binaries](#client-binaries-3)
    - [Server Binaries](#server-binaries-3)
    - [Node Binaries](#node-binaries-3)
  - [Changelog since v1.9.7](#changelog-since-v197)
    - [Other notable changes](#other-notable-changes-3)
- [v1.9.7](#v197)
  - [Downloads for v1.9.7](#downloads-for-v197)
    - [Client Binaries](#client-binaries-4)
    - [Server Binaries](#server-binaries-4)
    - [Node Binaries](#node-binaries-4)
  - [Changelog since v1.9.6](#changelog-since-v196)
    - [Action Required](#action-required-2)
    - [Other notable changes](#other-notable-changes-4)
- [v1.9.6](#v196)
  - [Downloads for v1.9.6](#downloads-for-v196)
    - [Client Binaries](#client-binaries-5)
    - [Server Binaries](#server-binaries-5)
    - [Node Binaries](#node-binaries-5)
  - [Changelog since v1.9.5](#changelog-since-v195)
    - [Other notable changes](#other-notable-changes-5)
- [v1.9.5](#v195)
  - [Downloads for v1.9.5](#downloads-for-v195)
    - [Client Binaries](#client-binaries-6)
    - [Server Binaries](#server-binaries-6)
    - [Node Binaries](#node-binaries-6)
  - [Changelog since v1.9.4](#changelog-since-v194)
    - [Other notable changes](#other-notable-changes-6)
- [v1.9.4](#v194)
  - [Downloads for v1.9.4](#downloads-for-v194)
    - [Client Binaries](#client-binaries-7)
    - [Server Binaries](#server-binaries-7)
    - [Node Binaries](#node-binaries-7)
  - [Changelog since v1.9.3](#changelog-since-v193)
    - [Other notable changes](#other-notable-changes-7)
- [v1.9.3](#v193)
  - [Downloads for v1.9.3](#downloads-for-v193)
    - [Client Binaries](#client-binaries-8)
    - [Server Binaries](#server-binaries-8)
    - [Node Binaries](#node-binaries-8)
  - [Changelog since v1.9.2](#changelog-since-v192)
    - [Action Required](#action-required-3)
    - [Other notable changes](#other-notable-changes-8)
- [v1.9.2](#v192)
  - [Downloads for v1.9.2](#downloads-for-v192)
    - [Client Binaries](#client-binaries-9)
    - [Server Binaries](#server-binaries-9)
    - [Node Binaries](#node-binaries-9)
  - [Changelog since v1.9.1](#changelog-since-v191)
    - [Other notable changes](#other-notable-changes-9)
- [v1.9.1](#v191)
  - [Downloads for v1.9.1](#downloads-for-v191)
    - [Client Binaries](#client-binaries-10)
    - [Server Binaries](#server-binaries-10)
    - [Node Binaries](#node-binaries-10)
  - [Changelog since v1.9.0](#changelog-since-v190)
    - [Other notable changes](#other-notable-changes-10)
- [v1.9.0](#v190)
  - [Downloads for v1.9.0](#downloads-for-v190)
    - [Client Binaries](#client-binaries-11)
    - [Server Binaries](#server-binaries-11)
    - [Node Binaries](#node-binaries-11)
  - [1.9 Release Notes](#19-release-notes)
  - [WARNING: etcd backup strongly recommended](#warning-etcd-backup-strongly-recommended)
  - [Introduction to 1.9.0](#introduction-to-190)
  - [Major themes](#major-themes)
    - [API Machinery](#api-machinery)
    - [Apps](#apps)
    - [Auth](#auth)
    - [AWS](#aws)
    - [Azure](#azure)
    - [Cluster Lifecycle](#cluster-lifecycle)
    - [Instrumentation](#instrumentation)
    - [Network](#network)
    - [Node](#node)
    - [OpenStack](#openstack)
    - [Storage](#storage)
    - [Windows](#windows)
  - [Before Upgrading](#before-upgrading)
    - [**API Machinery**](#api-machinery-1)
    - [**Auth**](#auth-1)
    - [**CLI**](#cli)
    - [**Cluster Lifecycle**](#cluster-lifecycle-1)
    - [**Multicluster**](#multicluster)
    - [**Node**](#node-1)
    - [**Network**](#network-1)
    - [**Scheduling**](#scheduling)
    - [**Storage**](#storage-1)
    - [**OpenStack**](#openstack-1)
  - [Known Issues](#known-issues)
  - [Deprecations](#deprecations)
    - [**API Machinery**](#api-machinery-2)
    - [**Auth**](#auth-2)
    - [**Cluster Lifecycle**](#cluster-lifecycle-2)
    - [**Network**](#network-2)
    - [**Storage**](#storage-2)
    - [**Scheduling**](#scheduling-1)
    - [**Node**](#node-2)
  - [Notable Changes](#notable-changes)
    - [**Workloads API (apps/v1)**](#workloads-api-appsv1)
    - [**API Machinery**](#api-machinery-3)
      - [**Admission Control**](#admission-control)
      - [**API & API server**](#api-&-api-server)
      - [**Audit**](#audit)
      - [**Custom Resources**](#custom-resources)
      - [**Other**](#other)
    - [**Apps**](#apps-1)
    - [**Auth**](#auth-3)
      - [**Audit**](#audit-1)
      - [**RBAC**](#rbac)
      - [**Other**](#other-1)
      - [**GCE**](#gce)
    - [**Autoscaling**](#autoscaling)
    - [**AWS**](#aws-1)
    - [**Azure**](#azure-1)
    - [**CLI**](#cli-1)
      - [**Kubectl**](#kubectl)
    - [**Cluster Lifecycle**](#cluster-lifecycle-3)
      - [**API Server**](#api-server)
      - [**Cloud Provider Integration**](#cloud-provider-integration)
      - [**Kubeadm**](#kubeadm)
      - [**Juju**](#juju)
      - [**Other**](#other-2)
      - [**GCP**](#gcp)
    - [**Instrumentation**](#instrumentation-1)
      - [**Audit**](#audit-2)
      - [**Other**](#other-3)
    - [**Multicluster**](#multicluster-1)
      - [**Federation**](#federation)
    - [**Network**](#network-3)
      - [**IPv6**](#ipv6)
      - [**IPVS**](#ipvs)
      - [**Kube-Proxy**](#kube-proxy)
      - [**CoreDNS**](#coredns)
      - [**Other**](#other-4)
    - [**Node**](#node-3)
      - [**Pod API**](#pod-api)
      - [**Hardware Accelerators**](#hardware-accelerators)
      - [**Container Runtime**](#container-runtime)
      - [**Kubelet**](#kubelet)
        - [**Other**](#other-5)
    - [**OpenStack**](#openstack-2)
    - [**Scheduling**](#scheduling-2)
      - [**Hardware Accelerators**](#hardware-accelerators-1)
      - [**Other**](#other-6)
    - [**Storage**](#storage-3)
  - [External Dependencies](#external-dependencies)
- [v1.9.0-beta.2](#v190-beta2)
  - [Downloads for v1.9.0-beta.2](#downloads-for-v190-beta2)
    - [Client Binaries](#client-binaries-12)
    - [Server Binaries](#server-binaries-12)
    - [Node Binaries](#node-binaries-12)
  - [Changelog since v1.9.0-beta.1](#changelog-since-v190-beta1)
    - [Other notable changes](#other-notable-changes-11)
- [v1.9.0-beta.1](#v190-beta1)
  - [Downloads for v1.9.0-beta.1](#downloads-for-v190-beta1)
    - [Client Binaries](#client-binaries-13)
    - [Server Binaries](#server-binaries-13)
    - [Node Binaries](#node-binaries-13)
  - [Changelog since v1.9.0-alpha.3](#changelog-since-v190-alpha3)
    - [Action Required](#action-required-4)
    - [Other notable changes](#other-notable-changes-12)
- [v1.9.0-alpha.3](#v190-alpha3)
  - [Downloads for v1.9.0-alpha.3](#downloads-for-v190-alpha3)
    - [Client Binaries](#client-binaries-14)
    - [Server Binaries](#server-binaries-14)
    - [Node Binaries](#node-binaries-14)
  - [Changelog since v1.9.0-alpha.2](#changelog-since-v190-alpha2)
    - [Action Required](#action-required-5)
    - [Other notable changes](#other-notable-changes-13)
- [v1.9.0-alpha.2](#v190-alpha2)
  - [Downloads for v1.9.0-alpha.2](#downloads-for-v190-alpha2)
    - [Client Binaries](#client-binaries-15)
    - [Server Binaries](#server-binaries-15)
    - [Node Binaries](#node-binaries-15)
  - [Changelog since v1.8.0](#changelog-since-v180)
    - [Action Required](#action-required-6)
    - [Other notable changes](#other-notable-changes-14)
- [v1.9.0-alpha.1](#v190-alpha1)
  - [Downloads for v1.9.0-alpha.1](#downloads-for-v190-alpha1)
    - [Client Binaries](#client-binaries-16)
    - [Server Binaries](#server-binaries-16)
    - [Node Binaries](#node-binaries-16)
  - [Changelog since v1.8.0-alpha.3](#changelog-since-v180-alpha3)
    - [Action Required](#action-required-7)
    - [Other notable changes](#other-notable-changes-15)
<!-- END MUNGE: GENERATED_TOC -->

<!-- NEW RELEASE NOTES ENTRY -->


# v1.9.11

[Documentation](https://docs.k8s.io)

## Downloads for v1.9.11


filename | sha512 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes.tar.gz) | `4f04d07e31ca49c033680cabb011de1d893db94213ee3d68cb4345be435012279682b299f2b44dce596bcfd6806a253e9544e263d5a7003ccbab92da8dcfed24`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-src.tar.gz) | `49e1134c365d2a6662bc85e055960581909704508e67aad920c46662666c230430c44bd08ce242825a2bb316b3220fbcbdf40232d8c42491cb3aa27a2ce8def8`

### Client Binaries

filename | sha512 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-client-darwin-386.tar.gz) | `1136c55df76d99abaac0a9a7543a72d02af6f445434b21f708e7c146f073b700b03535389d9e4d8bff1985f8a71d4571a30c4c813346db06c6a38e37e720a558`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-client-darwin-amd64.tar.gz) | `a83ff68d1ead35885a5ac6f3f1457e53d67448210bdccd96bbede823e9c1d93de9344f54dd714bd5779d20ed306d42e174711fe4928ffc9881cd2975a39f387f`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-client-linux-386.tar.gz) | `9a34cf0015b57d8c85f2f995a2710725748142c4eee9050af85f4295fce66f8287fba4da1825027a72d452e7d89081fb28be26935ce21f1d5d6ccfe29f6ad1c6`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-client-linux-amd64.tar.gz) | `c5601d6564b7168dd93725609b9b46018243dd52eb4fad40f977da2af2fb8554250b0381bfd2edce846d38c8ff264c29bb8cd89f4988a89c630dc1ca124e0be8`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-client-linux-arm.tar.gz) | `04b8db6de27450ed5f2df162df759cad0a35d4d3317d45b29c486f4b29c040551393788ddb18711bfcb7a8bdb6d530084641640a1e72955126050e50c2fade9d`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-client-linux-arm64.tar.gz) | `d46a460a699b778d5bb2f743b077c8cb3ad430dd426b953b8a6cdddb35d6a6188692dd8449ad40e7a1b17e2c63ed8c240c50b85cd8fafd71c501b8f5f67eaa7b`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-client-linux-ppc64le.tar.gz) | `846d095b236990030292b4abbfd279a7264355c8ad778aafb42c58c6d694227b3dba205ffd38146af055ee9e00280fac08c82acdff3228f3657b4838af8fbaf4`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-client-linux-s390x.tar.gz) | `d4637eb0336c4333644ebfa5714b9b9edc50ee942c14e044f9300c3cf61353bbb88766f9cf1eedd042c7a6b8573a212345d73bde1a093e5e31c85cdf45132957`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-client-windows-386.tar.gz) | `00b0b9c39ce4b05685d7047adb8b06269f439fef6b39c35c95c67bba7b948507c8ec947cafef660a7fa943e67aa9a1b72555250d5af6edc664053b8ed0365ca6`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-client-windows-amd64.tar.gz) | `ac5d530c61044ee03fa2b9aad02e66c5c4715236aeb8d3cf71d740ac41c8cc8973afd5b5d9c6b3ef3dd7e5a9e90b75b5219132809b8b5ccf6e14181ca7f3a57b`

### Server Binaries

filename | sha512 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-server-linux-amd64.tar.gz) | `0d1d6bf7a06375c3698a5a513de63c15201a064fd43f80913a1eccb4062f46184e952814e75e66dfafcfb449b6f21f8ea59dd49b3695b1172095d1016ae1c543`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-server-linux-arm.tar.gz) | `a63f310a8af4ec4262ecf9f5d133b55207163d55a7ac0ae1c4be9e97293ab26004d7deffcdda803e3db7401419f8c26834ef8c5c2f670e238633d3ca268aebf7`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-server-linux-arm64.tar.gz) | `e26ef5a4c72cf873894ba8a7cccfb179ecc9c8e6bbabe3f09b27bbbc83562074d45f67e1ed083b7489ea916061956b96de12c4336e5d8da69ea6e4c48648126f`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-server-linux-ppc64le.tar.gz) | `5f5c7a29f47f91c5659e7dae9d1e67121fdaa7a375a2832ff94b52443c7b050d01a976a33a790ee237532711f311a00e3ea0c1e67f35851477cedb201e45b547`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-server-linux-s390x.tar.gz) | `09e0bd18f193bc0fc3594d7899f74ebfb8635c695661c4f9ee79e0f497e24fdafeb612b6f15a928b720fec8da691f79c274c30d76937321958abc2e8b184c094`

### Node Binaries

filename | sha512 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-node-linux-amd64.tar.gz) | `078e2a040d147a768744b5caa495b14bc6d98c98555116229fd6824fa94568733c96efe830a613245e2dea77fd384847d7a8bf31035175b6b7db6b933dcc2a6b`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-node-linux-arm.tar.gz) | `5a0f8027ed446e1cd564416dd669b36b324d2b30759be01c3746c460e37b1a48ff5f723868c6d6e06f0e2a4550b29e08fade38864b18464e43fa85ec32d9b5eb`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-node-linux-arm64.tar.gz) | `e45bcce3e4e7a2788d4e8dab032aaff30a57150d489c1d143780f5c17c1539ae8bc3c6090cfb08ff77feefec4605034412b87ae5376f2a7e83cc46b3db0a899c`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-node-linux-ppc64le.tar.gz) | `411fc9eeee0fcf0b0c616c871aa6d1e8f102fe7b6c3cde8bbad89af64a2014342574ea9650dee55db15a4444cc7999d657448f7b65c7bfb0b0cfcc222b1a9a68`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-node-linux-s390x.tar.gz) | `ff6742741999851df1494467227f47c1e319004da05b7b0d1cdd09c602c64155de18863ea3289998f8dd204aac2c8a99529c84462eff257d6ddd65e5a62db527`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.11/kubernetes-node-windows-amd64.tar.gz) | `b17127e1bae7521fe5f99e600bf7bf961beda6dea7a9934c39bf2f07f24379644b1226b139878fe355f826979178f487e02e3aef780aa08db125da4b2989aeda`

## Changelog since v1.9.10

### Action Required

* action required: the API server and client-go libraries have been fixed to support additional non-alpha-numeric characters in UserInfo "extra" data keys. Both should be updated in order to properly support extra data containing "/" characters or other characters disallowed in HTTP headers. ([[ref]]([ref]), a contributor)

### Other notable changes

* Add fallbacks to ARM API when getting empty node IP from Azure IMDS ([[ref]]([ref]), a contributor)
* fix UnmountDevice failure on Windows ([[ref]]([ref]), a contributor)
* adjusted http/2 buffer sizes for apiservers to prevent starvation issues between concurrent streams ([[ref]]([ref]), a contributor)
* Bump up version number of debian-base, debian-hyperkube-base and debian-iptables.  ([[ref]]([ref]), a contributor)
    * Also updates dependencies of users of debian-base.
    * debian-base version 0.3.1 is already available.
* Update debian-iptables and hyperkube-base images to include CVE fixes. ([[ref]]([ref]), a contributor)
* Immediately close the other side of the connection when proxying. ([[ref]]([ref]), a contributor)
* Fix potential panic when getting azure load balancer status ([[ref]]([ref]), a contributor)
* [fluentd-gcp-scaler addon] Bump fluentd-gcp-scaler to 0.4 to pick up security fixes. ([[ref]]([ref]), a contributor)
    * [prometheus-to-sd addon] Bump prometheus-to-sd to 0.3.1 to pick up security fixes, bug fixes and new features.
    * [event-exporter addon] Bump event-exporter to 0.2.3 to pick up security fixes.
* PVC may not be synced to controller local cache in time if PV is bound by external PV binder (e.g. kube-scheduler), double check if PVC is not found to prevent reclaiming PV wrongly. ([[ref]]([ref]), a contributor)
* support cross resource group for azure file ([[ref]]([ref]), a contributor)
* Use real device path in isDeviceOpen check on umount ([[ref]]([ref]), a contributor)
* Bump ip-masq-agent to v2.1.1 ([[ref]]([ref]), a contributor)
    * - Update debian-iptables image for CVEs.
    * - Change chain name to IP-MASQ to be compatible with the
    * pre-injected masquerade rules.
* Add NoSchedule/NoExecute tolerations to ip-masq-agent, ensuring it to be scheduled in all nodes except master. ([[ref]]([ref]), a contributor)
* set EnableHTTPSTrafficOnly in azure storage account creation ([[ref]]([ref]), a contributor)
* Fix VMWare VM freezing bug by reverting [[ref]]([ref]) ([[ref]]([ref]), a contributor)
* [fluentd-gcp addon] Bump version of fluentd-gcp to 2.0.18 to include latest security fixes. ([[ref]]([ref]), a contributor)
* Return apiserver panics as 500 errors instead terminating the apiserver process. ([[ref]]([ref]), a contributor)
* fix issue that pull image failed from a cross-subscription Azure Container Registry by SP access ([[ref]]([ref]), a contributor)
* kube-controller-manager can now start the quota controller when discovery results can only be partially determined. ([[ref]]([ref]), a contributor)
* attachdetach controller attaches volumes immediately when Pod's PVCs are bound ([[ref]]([ref]), a contributor)
* This fix prevents a GCE PD volume from being mounted if the udev device link is stale and tries to correct the link. ([[ref]]([ref]), a contributor)
* skip nodes that have a primary NIC in a 'Failed' provisioningState ([[ref]]([ref]), a contributor)
* A smaller fix for the apiserver panic. ([[ref]]([ref]), a contributor)
* Allows extension API server to dynamically discover the requestheader CA certificate when the core API server doesn't use certificate based authentication for it's clients ([[ref]]([ref]), a contributor)
* add external resource group support for azure disk ([[ref]]([ref]), a contributor)



# v1.9.10

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.10


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes.tar.gz) | `77dbeb124f399e7e7ae0d7e3111316e6325b66383fc0ce7c2505758616fb6cd8`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-src.tar.gz) | `ce2556081fa209deac0d32bdb95fb6cf6ef147b6e18f06cbb4dbbca0a97630a3`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-client-darwin-386.tar.gz) | `989994a73ba6009acc74e4e0c43f1ab5f353033df1012ee02568abac162c0ef6`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-client-darwin-amd64.tar.gz) | `e5ee33e2b85ee0968f625b931ebe6f87fc5d3f116af54b3457aee114e0fd3629`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-client-linux-386.tar.gz) | `a6c9bdb3e1b70f4c44461596124262464988f167da3acc00a5d50b853e725daa`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-client-linux-amd64.tar.gz) | `94da1929a9ef1129cf23b85b690effeca1e1029696ed4e174b1c47747e6e40e2`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-client-linux-arm.tar.gz) | `e89b0e48be3b54cb3f598350fd357cea0e5d143e208d15394a0b54d17bf9dba0`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-client-linux-arm64.tar.gz) | `79dd62511b2465797b1d50b4ff7894ac77fb7cd9a30437aa0c54db10dce2f3cc`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-client-linux-ppc64le.tar.gz) | `c30b014a0630672eb07272782203b99390b653c8ccde339fbef5f3c2031d6a2a`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-client-linux-s390x.tar.gz) | `e408569f43fc8c93cb49bd122d61d06204d526d1f4855ccb8ea5f1ce6423f120`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-client-windows-386.tar.gz) | `f92f23bada75b3128ec61294e8d342c5bf6e86bd4ac042a2d774ffbb119fd8be`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-client-windows-amd64.tar.gz) | `85a23fd2e5766067d266744b4672d7c5d2816e4750569f0ce1bdb85a2834c3f3`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-server-linux-amd64.tar.gz) | `b3299f985084021984b1a5ed823348fa97d52a5b416dbf7b5b0c299988a8fdcf`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-server-linux-arm.tar.gz) | `9cacacdaae444b37413070920f38c192112144cacf1cb4cb17cdff3e0ed9b7ff`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-server-linux-arm64.tar.gz) | `c557bf0495bf68c83c02c78c59ba12524f22105f9fc6fc80849a78a4c6a695e1`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-server-linux-ppc64le.tar.gz) | `c50f172c4824c897218c736d6d17c5699045ff45f3536a6d6fc2b8c4b2d60053`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-server-linux-s390x.tar.gz) | `449289491af6e3aa47cf58472be3cd9f638dfe762a4d0525d7563352cfe8b7fc`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-node-linux-amd64.tar.gz) | `8a64921a4ab5a858be6c7a90b195cec732cc2d67d37c6195e88210044401d05d`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-node-linux-arm.tar.gz) | `de68c2b616a601843eed932ea08ac186acdaa5e75488237227263c747ea009a8`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-node-linux-arm64.tar.gz) | `8b6d61316e99c17d51ffd966c26d2034960947968a5a6840e547a1966a087ad7`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-node-linux-ppc64le.tar.gz) | `471d3a21f9bd8e8a7f03f8d225c4a72d7305f888102556e0ba29e5ec86dc763e`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-node-linux-s390x.tar.gz) | `67b3d7e13e01c55c64762b70f63d14a3bc7910a4a0df296e9f18b4c5271fa19d`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.10/kubernetes-node-windows-amd64.tar.gz) | `d82e22e0ab2321961cc0daa7accd985e2288e0ab0598ee515bc477d64e91f2e5`

## Changelog since v1.9.9

### Other notable changes

* Fix validation for HealthzBindAddress in kube-proxy when --healthz-port is set to 0 ([[ref]]([ref]), a contributor)
* fix smb mount issue ([[ref]]([ref]), a contributor)
* Fixed API server panic during concurrent GET or LIST requests with non-empty `resourceVersion`. ([[ref]]([ref]), a contributor)
* Fix for resourcepool-path configuration in the vsphere.conf file. ([[ref]]([ref]), a contributor)
* fixes a validation error that could prevent updates to StatefulSet objects containing non-normalized resource requests ([[ref]]([ref]), a contributor)
* Fix a scalability issue where high rates of event writes degraded etcd performance. ([[ref]]([ref]), a contributor)
* Properly manage security groups for loadbalancer services on OpenStack. ([[ref]]([ref]), a contributor)
* Cluster Autoscaler version updated to 1.1.3. Release notes: [ref] ([[ref]]([ref]), a contributor)
* fixes spurious "meaningful conflict" error encountered by nodes attempting to update status, which could cause them to be considered unready ([[ref]]([ref]), a contributor)
* The garbage collector now supports CustomResourceDefinitions and APIServices. ([[ref]]([ref]), a contributor)
* Fix a bug that preempting a pod may block forever. ([[ref]]([ref]), a contributor)
* Reload systemd config files before starting kubelet. ([[ref]]([ref]), a contributor)
* fix formatAndMount func issue on Windows ([[ref]]([ref]), a contributor)
* Fixes an issue where Portworx PVCs remain in pending state when created using a StorageClass with empty parameters ([[ref]]([ref]), a contributor)
* On COS, NPD creates a node condition for frequent occurrences of unregister_netdevice ([[ref]]([ref]), a contributor)



# v1.9.9

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.9


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes.tar.gz) | `846b3f42bfe3e176ac44c4e79826a68648d982a1b6ebc2af15c1424f7b8f42f2`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-src.tar.gz) | `6978228a7b85a63ef126e3dfd9356d5516e59f2a4924022bc113590a167d93bb`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-client-darwin-386.tar.gz) | `af053dd90b11c875d41613d00733f53ec0c129afc9ff456c8b5e395cc9c65719`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-client-darwin-amd64.tar.gz) | `63a8add3288be2e1ac8f8a7e9bf14564ed19e2808e50d031a16befdd22e57f66`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-client-linux-386.tar.gz) | `e7ed4413060321ef6170a5d6fc872997d6f14441b3d2ca365e0a1b63a657bcc4`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-client-linux-amd64.tar.gz) | `3bc3b2d864a8fe8aaaa98be9fbeb59f3ad5a175ef3b6033ec7fd99283fcebfa1`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-client-linux-arm.tar.gz) | `9fbfe7ef1bc1e923f3eb6325a481f177ee20ca5fabad249b6b9013d9375ef880`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-client-linux-arm64.tar.gz) | `3e5e85dfae384163bcd90913d4cfe3184fd3ea6742ad61d00d1427f875ab6ee6`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-client-linux-ppc64le.tar.gz) | `9542b37a160fb5e9feb4eb10f2642cfaf98166aed86c6279f71c847e1d3855e4`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-client-linux-s390x.tar.gz) | `5d3fb0d74b8f234452243dfe6643a5fa9eee6b7805367d50e34311d91048e4d4`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-client-windows-386.tar.gz) | `facac737ab5cb3164c5668f4dcd5e82d308fb1006be87d00cfc1fd2c8da8b239`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-client-windows-amd64.tar.gz) | `656731e7b04e4e26d906221933f1d47ff8b00b8426c0ec62dfbae505303e142e`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-server-linux-amd64.tar.gz) | `11167f79e8778da1fd5c3ecd547eec24744f34b708da52d6be2eed832b7e3a7a`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-server-linux-arm.tar.gz) | `0fed178dd970ab7c3f8d255128faa28c3e5ee5407337ec79df97ee13fb76b22e`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-server-linux-arm64.tar.gz) | `92a5e739a27be3cc45edc3560d45ae524af718043a1b5d9694918718f815d222`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-server-linux-ppc64le.tar.gz) | `9e24340fff59ea466d1215e68ffe2f752d0dadaa0dbf1820f58f3a0d7da86e76`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-server-linux-s390x.tar.gz) | `fe4cdfb14dd639e79c83a563b18433051c2fcc6d6695f5d3e1e8479a757b9172`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-node-linux-amd64.tar.gz) | `b98abba759a0035af1cf3c8e89d929748bb638e0e89438790f085b35f1df5a93`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-node-linux-arm.tar.gz) | `bbe91a19a65f1fa17ab7c58e770bc8b079037c408d0a63cbe8b2442f4a1c72e1`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-node-linux-arm64.tar.gz) | `94faf97de649457d8e02f631a4118b868e24199ad01b88b3c2d268e91054205e`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-node-linux-ppc64le.tar.gz) | `973dc2a30c8d1a989b23f1ff0153b95baba2667f890a0baefb39eaf7c952a40c`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-node-linux-s390x.tar.gz) | `1107320849132f7e840a14cf5ec9d909005562b54578fbb69eba4f96d1de6960`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.9/kubernetes-node-windows-amd64.tar.gz) | `618aa00d34e460ffdb963eabae58013a03ec72981fdabf34df7538fcb66a683c`

## Changelog since v1.9.8

### Action Required

* ACTION REQUIRED: Kubernetes JSON deserializer is now case-sensitive to restore compatibility with pre-1.8 servers. If your config files contains fields with wrong case, the config files will be now invalid. ([[ref]]([ref]), a contributor)
* A cluster-autoscaler ClusterRole is added to cover only the functionality required by Cluster Autoscaler and avoid abusing system:cluster-admin role. ([[ref]]([ref]), a contributor)
    * action required: Cloud providers other than GCE might want to update their deployments or sample yaml files to reuse the role created via add-on.

### Other notable changes

* kubelet: fix hangs in updating Node status after network interruptions/changes between the kubelet and API server ([[ref]]([ref]), a contributor)
* fix mount unmount failure for a Windows pod ([[ref]]([ref]), a contributor)
* Fix concurrent map access panic ([[ref]]([ref]), a contributor)
    * Don't watch .mount cgroups to reduce number of inotify watches
    * Fix NVML initialization race condition
    * Fix brtfs disk metrics when using a subdirectory of a subvolume
* Bump version of prometheus-to-sd to 0.2.6 to decrease log noise and include latest security patches. ([[ref]]([ref]), a contributor)
* fixes a memory leak in the kube-controller-manager observed when large numbers of pods with tolerations are created/deleted ([[ref]]([ref]), a contributor)
* Fix kube-controller-manager panic while provisioning Azure security group rules ([[ref]]([ref]), a contributor)
* Fixes issue for readOnly subpath mounts for SELinux systems and when the volume mountPath already existed in the container image. ([[ref]]([ref]), a contributor)
* removed unsafe double RLock in cpumanager ([[ref]]([ref]), a contributor)
* Fix container StartTime in the kubelet's stats/summary endpoint ([[ref]]([ref]), a contributor)
* Fix issue of colliding nodePorts when the cluster has services with externalTrafficPolicy=Local ([[ref]]([ref]), a contributor)
* Fix incorrectly propagated ResourceVersion in ListRequests returning 0 items. ([[ref]]([ref]), a contributor)
* GCE: Fix to make the built-in `kubernetes` service properly point to the master's load balancer address in clusters that use multiple master VMs. ([[ref]]([ref]), a contributor)
* Add a way to pass extra arguments to etcd. ([[ref]]([ref]), a contributor)



# v1.9.8

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.8


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes.tar.gz) | `de31bcccfe99b88f54ff24147be0b6c4fbc4fe46b10f81d0f05294317070e221`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-src.tar.gz) | `d349086847a22ee89dc1fba335741c670650c0b61c1648612f4a40bc0b90255e`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-client-darwin-386.tar.gz) | `de772fcc08bf14d21c96f55aad8812bac36b7ef61957f7dab5ba3ec0321b691f`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-client-darwin-amd64.tar.gz) | `6aff6127b21e14009e3aa181fc1a5932868060a32ba291170cd10a54acc2e6f4`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-client-linux-386.tar.gz) | `1d5429470fd7c8c451075fa1cdbcbf430510a80131ad52b45f51e5e941ffed05`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-client-linux-amd64.tar.gz) | `70b66cc9cd17a184a38d4a8daa5e3410f10390eb7c8745418c004cda457e609c`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-client-linux-arm.tar.gz) | `648cfde6590100621c1eaa2e98d072c03ba19239fbc9809d8f6b859f81d61fc1`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-client-linux-arm64.tar.gz) | `0966e4070d2cad96610d2a533501d1ca116016fe6a76b865d052ea72dec60a19`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-client-linux-ppc64le.tar.gz) | `12d4a5e572d7c8dcccd569c93b0d7eaffd8bbed0f44d78e08c062d90d3dd1eec`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-client-linux-s390x.tar.gz) | `53f619ad8c74cbcc0a3000d007ac98f544f7724a566c0560bd2b3d1ab123b223`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-client-windows-386.tar.gz) | `04bcaaecd9e72b5dcb0019314baeaa1b3915401ae82a73e616b8579fcfb8c5e7`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-client-windows-amd64.tar.gz) | `ec5d0b08daaaa101597a8bc8ff51727556ae16e26c1d71fe96dd07ba4ad63cbf`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-server-linux-amd64.tar.gz) | `13a410ad1de823a807474c29475640cb3160f78c865f74c339f9690107d6f819`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-server-linux-arm.tar.gz) | `42f625c0c6bf370a6213e498c044d8ba62d757e365cd1ec292e4f7532c2360de`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-server-linux-arm64.tar.gz) | `464fe315c21b29417b74f51c5d923787bc046d652089a6e11f3a1fd72ae66f74`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-server-linux-ppc64le.tar.gz) | `e62a7f5e2b5f9502da07b03d2c4b6670d31d320b7811e9dbf0cf7470cc2377c1`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-server-linux-s390x.tar.gz) | `11323b78190600000c92167cbd9ac000f9561545876425a9cf3ba7eab69ab132`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-node-linux-amd64.tar.gz) | `34c699bab128eb5094a3c7ca21e728d9ab7b08fe98ee9156671c7a3228344329`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-node-linux-arm.tar.gz) | `f8bb865a85d2cf2bfa0188cf250471ff6997b2b1e8bd750db39b635355568445`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-node-linux-arm64.tar.gz) | `7be2b47820b82153a7cf39abc146a59595e7156209f29a86fa6a4878ea4840c1`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-node-linux-ppc64le.tar.gz) | `1ee6402840c60b4519b8c785057e35880f78c2449e17695a82174f12144dd4e0`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-node-linux-s390x.tar.gz) | `a023e6357f05ed1314a107c6848b48b3b2cb5b562dd557b64720481288b588d8`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.8/kubernetes-node-windows-amd64.tar.gz) | `a75684e1da14453517ed7deab78453579e148341440a6b4afa5a17c59a72a459`

## Changelog since v1.9.7

### Other notable changes

* Fix a bug in scheduler cache by using Pod UID as the cache key instead of namespace/name ([[ref]]([ref]), a contributor)
* Fix in vSphere Cloud Provider to handle upgrades from kubernetes version less than v1.9.4 to v1.9.4 and above. ([[ref]]([ref]), a contributor)
* Fixes issue where subpath readOnly mounts failed ([[ref]]([ref]), a contributor)
* Fix in vSphere Cloud Provider to report disk is detach when VM is not found. ([[ref]]([ref]), a contributor)
* corrects a race condition in bootstrapping aggregated cluster roles in new HA clusters ([[ref]]([ref]), a contributor)
* Add MAX_PODS_PER_NODE env so that GCE/GKE user can use it to specify the default max pods per node for the cluster. IP_ALIAS_SIZE will be changed accordingly. Must have ip alias enabled. ([[ref]]([ref]), a contributor)
* Fix user visible files creation for windows ([[ref]]([ref]), a contributor)
* Add ipset and udevadm to the hyperkube base image. ([[ref]]([ref]), a contributor)
* Fixes bugs that make apiserver panic when aggregating valid but not well formed OpenAPI spec ([[ref]]([ref]), a contributor)
* Kubernetes version command line parameter in kubeadm has been updated to drop an unnecessary redirection from ci/latest.txt to ci-cross/latest.txt. Users should know exactly where the builds are stored on Google Cloud storage buckets from now on. For example for 1.9 and 1.10, users can specify ci/latest-1.9 and ci/latest-1.10 as the CI build jobs what build images correctly updates those. The CI jobs for master update the ci-cross/latest location, so if you are looking for latest master builds, then the correct parameter to use would be ci-cross/latest. ([[ref]]([ref]), a contributor)
* Fix issue where on re-registration of device plugin, `allocatable` was not getting updated. This issue makes devices invisible to the Kubelet if device plugin restarts. Only work-around, if this fix is not there, is to restart the kubelet and then start device plugin. ([[ref]]([ref]), a contributor)
* GCE: Fix for internal load balancer management resulting in backend services with outdated instance group links. ([[ref]]([ref]), a contributor)
* Bugfix allowing use of IP-aliases with custom-mode network in GCE setup scripts. ([[ref]]([ref]), a contributor)



# v1.9.7

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.7


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes.tar.gz) | `617b534fca9c5b2ced9c8eb3298a41fc55413aa876dcfec09bd15488e488db92`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-src.tar.gz) | `1f10552d4282afe71ebbf046b8c5d0392453f0193fc511c59ee67e3c8f8ab0dd`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-client-darwin-386.tar.gz) | `7c58efd0c8cdcbdedbf461d63d4b5ba9b131f6c7e659f2da1e2b7127e5607f3d`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-client-darwin-amd64.tar.gz) | `17e7ebab62026fbff5453a47fe6d0ac540de72c0596f769dc4d337a0aa7341d6`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-client-linux-386.tar.gz) | `b159500ff36fbc4230d541d0c8e596cc37abfb20ec78cc7b7923e9ef3b184b4e`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-client-linux-amd64.tar.gz) | `55ddbf3aa9f0aff90305845c8c9314520bcc69bbac2d9dedaf10a2356f9fc178`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-client-linux-arm.tar.gz) | `c829f10dbc19b18bd59b4dd88d9e60e565c50138b017a0a41addc8178e81074a`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-client-linux-arm64.tar.gz) | `d3a58780a74a235f8c8eb13a88fc8d62c810ff815f78beb8870f4c302c82d0ac`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-client-linux-ppc64le.tar.gz) | `11803507d1d7b404e6fe63a04025a73aa0b1456e2d81d52f4824faa1a2311853`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-client-linux-s390x.tar.gz) | `f86120b75f324e92ea72a1d341b4b2c65df3a66eb5b035ce347e7bdfefb570b8`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-client-windows-386.tar.gz) | `523b117ac9c0321cfb5bc21fbfc68f83b00d6ec10365ea3eb1bf7dd7b1385bc9`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-client-windows-amd64.tar.gz) | `9390d5066ff21f8b542676cb5d8f0dacae4d1c722d374bdeb09be7fcc11d020e`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-server-linux-amd64.tar.gz) | `8ed839b8b3851f54c00c8fe283ad505cf1d2878d4b2797dcfce9adedf34fab02`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-server-linux-arm.tar.gz) | `0989b9fcb666b18a4c49998f9316fcc79093ee047a6be21d821168d80d341129`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-server-linux-arm64.tar.gz) | `9e64195da3ffe0745109871b2c05d6788d1e1cff2c8956169eae55057952ea88`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-server-linux-ppc64le.tar.gz) | `6809f1d29ea9dfa694efbda37b4ffbe6238cf9cd323c9ab5cfe69c9e18a7e43b`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-server-linux-s390x.tar.gz) | `e6cfdcdfeb3f73421df2c011337bd8b508c991d085e3cb420f87ba1d2aa877e0`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-node-linux-amd64.tar.gz) | `c890c3ceab080829b101e7b33e5d841fc29b6d060b5811859fa39a8d4a63ec36`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-node-linux-arm.tar.gz) | `1dbaabdba6b01410dba5e370c262004ad8b2a0907cb1b7bab260fef84a455b04`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-node-linux-arm64.tar.gz) | `c230fed814125176b9d215b51ccc58541937c09261adb7db702e60fb7ee78450`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-node-linux-ppc64le.tar.gz) | `ddd153bcefbad5286cedfc5768134fbb0048af9f1e70cd90145ba72063291482`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-node-linux-s390x.tar.gz) | `25473510b470ec8e4f01835a4f3db58b9278687e6eb5aa440e948fbf13666fa4`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.7/kubernetes-node-windows-amd64.tar.gz) | `5968c2b75244353ac6736420abc2de3d8c1c458efb4122319302a0b889bb2a8f`

## Changelog since v1.9.6

### Action Required

* ACTION REQUIRED: In-place node upgrades to this release from versions 1.7.14, 1.8.9, and 1.9.4 are not supported if using subpath volumes with PVCs.  Such pods should be drained from the node first. ([[ref]]([ref]), a contributor)

### Other notable changes

* Update kube-dns to Version 1.14.10. Major changes: ([[ref]]([ref]), a contributor)
    * - Fix a bug in DNS resolution for externalName services
    * and PTR records that need to query from upstream nameserver.
* fix the issue that default azure disk fsypte(ext4) does not work on Windows ([[ref]]([ref]), a contributor)
* Ensure expected load balancer is selected for Azure ([[ref]]([ref]), a contributor)
* Fix error message regarding conversion of `v1.ListOptions` to `samplecontroller.k8s.io/v1alpha1`. ([[ref]]([ref]), a contributor)
* Resolves forbidden error when the `daemon-set-controller` cluster role access `controllerrevisions` resources. ([[ref]]([ref]), a contributor)
* fix nsenter GetFileType issue in containerized kubelet ([[ref]]([ref]), a contributor)
* fix incompatible file type checking on Windows ([[ref]]([ref]), a contributor)
* Fix kubelet PVC stale metrics ([[ref]]([ref]), a contributor)
* Fix panic create/update CRD when mutating/validating webhook configured. ([[ref]]([ref]), a contributor)
* Introduced `--http2-max-streams-per-connection` command line flag on api-servers and set default to 1000 for aggregated API servers. ([[ref]]([ref]), a contributor)
* Fix GCE etcd scripts to pass in all required parameters for the etcd migration utility to correctly perform HA upgrades and downgrades ([[ref]]([ref]), a contributor)
* Update kube-dns to Version 1.14.9. Major changes: ([[ref]]([ref]), a contributor)
    * - Fix for kube-dns returns NXDOMAIN when not yet synced with apiserver.
    * - Don't generate empty record for externalName service.
    * - Add validation for upstreamNameserver port.
    * - Update go version to 1.9.3.
* Backport Cloud CIDR allocator fixes to 1.9 ([[ref]]([ref]), a contributor)
* openstack cinder detach problem is fixed if nova is shutdowned ([[ref]]([ref]), a contributor)
* Fixed kube-proxy to work correctly with iptables 1.6.2 and later. ([[ref]]([ref]), a contributor)
* Ensure cloudprovider.InstanceNotFound is reported when the VM is not found on Azure ([[ref]]([ref]), a contributor)
* On AWS kubelet returns an error when started under conditions that do not allow it to work (AWS has not yet tagged the instance). ([[ref]]([ref]), a contributor)
* Fix mounting of UNIX sockets(and other special files) in subpaths ([[ref]]([ref]), a contributor)
* Fixed missing error checking that could cause kubelet to crash in a race condition. ([[ref]]([ref]), a contributor)
* Bump Heapster to v1.5.2 ([[ref]]([ref]), a contributor)
* Fixed a race condition in k8s.io/client-go/tools/cache.SharedInformer that could violate the sequential delivery guarantee and cause panics on shutdown. ([[ref]]([ref]), a contributor)
* [fluentd-gcp addon] Update fluentd and event-exporter images to have the latest base image. ([[ref]]([ref]), a contributor)
* Support new NODE_OS_DISTRIBUTION 'custom' on GCE ([[ref]]([ref]), a contributor)
* Fixes a bug where character devices are not recognized by the kubelet ([[ref]]([ref]), a contributor)
* Fixes storage e2e test failures in GKE regional clusters. ([[ref]]([ref]), a contributor)
* fix the error prone account creation method of blob disk ([[ref]]([ref]), a contributor)
* The webhook admission controller in a custom apiserver now works off-the-shelf. ([[ref]]([ref]), a contributor)
* fix azure file plugin failure issue on Windows after node restart ([[ref]]([ref]), a contributor)
* Fixes the races around devicemanager Allocate() and endpoint deletion. ([[ref]]([ref]), a contributor)



# v1.9.6

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.6


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes.tar.gz) | `254f14a1c0a160c92c974ce471d86f549ca5ba25e22c42b0008a9d07291f931f`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-src.tar.gz) | `67b2cebdb264da1c2b2ef5f41d6252346d58d944a75f51ba890fe3077b4975ee`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-client-darwin-386.tar.gz) | `d0b53a07fc41fa7f460ee7ae6cf227d136729136a4b1b35b20f71e9388496246`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-client-darwin-amd64.tar.gz) | `5f5ae3da3fc9e1bf5466accacf82e60d9708d638b9f8d8346f770e8bbeefa38f`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-client-linux-386.tar.gz) | `9f421d9ec59ad5fd75fc1184d48c9b473646a91e3182ede8c2852a03103f2459`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-client-linux-amd64.tar.gz) | `2b1ab65171bcd43a099d4f7d05d7804c737272270e83f633e1c14ceed9a99133`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-client-linux-arm.tar.gz) | `85b9a0908a9bb82009f89069bce45c30aa61575651151886688f7333291fd09a`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-client-linux-arm64.tar.gz) | `574669991c5fc4771fc2c61eb46b8ecc857b4ccb9a639ae2443442518d571234`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-client-linux-ppc64le.tar.gz) | `f286c3417c31ab2f89c615786def5ce3040216ed1530a3e21de7844e551185f0`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-client-linux-s390x.tar.gz) | `29789d1f5e2d0b9816d21e219d00d5f4619a20504378152ca964b6ee52aa7ae9`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-client-windows-386.tar.gz) | `543bfb8e1c53c76a7939083d4bc3aaa4aec4e62edcbfea291b231bc864f387e9`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-client-windows-amd64.tar.gz) | `bd534611db31a0c5a3c981212308dfa465a09cec7320aaa296761e4633c6d693`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-server-linux-amd64.tar.gz) | `2a65bbbd67084bf89021f9139f60412d32153bed52e41eb625a616bc504fc6a9`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-server-linux-arm.tar.gz) | `ae130e2bb8591e100a977652ea660d85baf4fcad2cd28719389e97ec686a869d`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-server-linux-arm64.tar.gz) | `0914665076bf33e4d9685edfeccb6c08a906f99b0408c443113994048c2017e6`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-server-linux-ppc64le.tar.gz) | `3eb5424b705ca286438a4d9dba15b9837f061cb24f9f86b337c95f0e8986cfbb`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-server-linux-s390x.tar.gz) | `33b92f8bf1bdc286921ccb270624ce9ca4462cce089523de7af686788442e3db`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-node-linux-amd64.tar.gz) | `59fd08906a4bd2e1f5f2c8bd4098928a23add4a6e3ff5006cd28a0099cbc5dcb`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-node-linux-arm.tar.gz) | `4465e4452dc1270f0ac9808d681d58d159f25b73a69a85f1206890378fd76925`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-node-linux-arm64.tar.gz) | `ad80ff26a583d8cfbd576151c9d3b71a6e345dfadb349f0529667aaaac39d562`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-node-linux-ppc64le.tar.gz) | `21c4685a50758737c4466cbc6f221dee534f50ecf542d924558a00a08fc41db3`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-node-linux-s390x.tar.gz) | `d9ccb9bc1acc55a168a48c9ab29ecba335aaabeff484e74823747174019dbc65`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.6/kubernetes-node-windows-amd64.tar.gz) | `a9529c35e258ddf0da7e585bb7106f2635178b07691763dde483c47f579754a9`

## Changelog since v1.9.5

### Other notable changes

* Cluster Autoscaler 1.1.2 - release notes: [ref] ([[ref]]([ref]), a contributor)
* kube-scheduler: restores default leader election behavior. leader-elect command line parameter should "true" ([[ref]]([ref]), a contributor)
* Add support for adding/removing finalizer depending on PVC protection feature gate ([[ref]]([ref]), a contributor)
* Fix bug allowing garbage collector to enter a broken state that could only be fixed by restarting the controller-manager. ([[ref]]([ref]), a contributor)
* CUSTOM_KUBE_DASHBOARD_BANNER environment variable will be used to populate notification banner in Kubernetes Dashboard add-on. ([[ref]]([ref]), a contributor)
* Fix exists status for azure GetLoadBalancer ([[ref]]([ref]), a contributor)



# v1.9.5

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.5


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes.tar.gz) | `72947d7ac9a6f5bfe9f98b3362ce176cfc4d7c35caa1cf974ca2fd6dbc8ad608`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-src.tar.gz) | `a02261fb0e1d70feb95af36d404ad247ee46103b84748a5fec8b906648f68e0f`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-client-darwin-386.tar.gz) | `5ee29f16801e5776e985dd2a02bebe0ba25079ba0a5d331115bc9cd2a5b1225c`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-client-darwin-amd64.tar.gz) | `5309c71bae2f1a8133d5c41522b827c0905fdaf2122690388fa5e15f4898a1c9`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-client-linux-386.tar.gz) | `8e75b94eb78187033583b9bd9e53fbe4f74b242b9a8f03ebc953db6806604ae4`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-client-linux-amd64.tar.gz) | `3248cff16e96610166f8b1c7c2d5b2403fb4fd15bff5af6e935388105ca62bc4`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-client-linux-arm.tar.gz) | `d7836eb1d723db98a3a1d9b4e5fe16f9ee5b3304b680bd78d158ebcea59fdcb3`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-client-linux-arm64.tar.gz) | `5ce9642d2413c87ffe42a90ba4878b0793f0fd5e143e00640c31a92ae1d80ded`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-client-linux-ppc64le.tar.gz) | `6fd223aa94d18abca50a1f7f9607a23fba487770eba4de0f696e9a6bebd565da`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-client-linux-s390x.tar.gz) | `eadc49e8c33461b1290fcf07b49db639478837f3bb7330d50fe2516fcf919e1a`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-client-windows-386.tar.gz) | `cd2a65af308864e1a6128c40e87ddc56ece6d20de7ecc7009f3356a534a0fcfb`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-client-windows-amd64.tar.gz) | `e1f14e4f4028f545a9ab1bb02ff47b0a80afcb4f3a6f15e7b141fe580440e15f`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-server-linux-amd64.tar.gz) | `189e299a990f3dd2be9d2ac6c8315ea43a0ce1ccfc5d9d6b8c3325537a90395f`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-server-linux-arm.tar.gz) | `408187d6a9cd8fa76581cdd64e438804993d39aea4061fd879cb9f30ddebdbda`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-server-linux-arm64.tar.gz) | `5b68c3160c5c5455049684ffd3fcbe2c8037a0e8c992d657ff6f42de9db5d602`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-server-linux-ppc64le.tar.gz) | `224d6566030d7b5e3215a257a625bda51dfa9c02af27bdcb1fbec9c0a57d7749`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-server-linux-s390x.tar.gz) | `46c07056949cea5bc8ce60fb6c2b8cefee1fe7dc7adc705aeb8ef8ad0d703738`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-node-linux-amd64.tar.gz) | `46e5d05356e9ea99877cb1b0ef033cdc5a5e87df5a5c45c5cbc1f54adb278c1d`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-node-linux-arm.tar.gz) | `022044653f19fa662467aea85ce8586d59e5888b8863cf5d95ca3c70424906c9`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-node-linux-arm64.tar.gz) | `89ddd363d6ee207a9e78211dac9a74771d4eaf80668377d880632e8b31fd61d4`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-node-linux-ppc64le.tar.gz) | `77543ec335bab7c69eb0b5a651de7252ecf033120867cd45029f65e07e901027`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-node-linux-s390x.tar.gz) | `02266ccf4c16cf46fe8c218d12ad8c2c4513457f1b64aeb9d1e6ce59fb92c8b9`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.5/kubernetes-node-windows-amd64.tar.gz) | `adc21f94570496c6299d4bf002f1b749d4695f094027aeaf24deb82f9818214d`

## Changelog since v1.9.4

### Other notable changes

* gce: fixes race condition in ServiceController, where nodes weren't updated in the node sync loop, by updating TargetPools in the ensureExternalLoadBalancer call. ([[ref]]([ref]), a contributor)
* fix race condition issue when detaching azure disk ([[ref]]([ref]), a contributor)
* Get parent dir via canonical absolute path when trying to judge mount-point ([[ref]]([ref]), a contributor)
* Set node external IP for azure node when disabling UseInstanceMetadata ([[ref]]([ref]), a contributor)
* Fixes potential deadlock when deleting CustomResourceDefinition for custom resources with finalizers ([[ref]]([ref]), a contributor)
* Unauthorized requests will not match audit policy rules where users or groups are set. ([[ref]]([ref]), a contributor)
* [fluentd-gcp addon] Fixed bug with reporting metrics in event-exporter ([[ref]]([ref]), a contributor)
* Restores the ability of older clients to delete and scale jobs with initContainers ([[ref]]([ref]), a contributor)
* fixed foreground deletion of podtemplates ([[ref]]([ref]), a contributor)
* Bug fix: Clusters with GCE feature 'DiskAlphaAPI' enabled were unable to dynamically provision GCE PD volumes. ([[ref]]([ref]), a contributor)
* Fix a regression that prevented using `subPath` volume mounts with secret, configMap, projected, and downwardAPI volumes ([[ref]]([ref]), a contributor)



# v1.9.4

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.4


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes.tar.gz) | `45b6aa8adbf3cf9fe37ddf063400a984766363b31f4da6204c00d02815616ce4`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-src.tar.gz) | `645819c4e479d80d4f489bb022e3332fcede8fcb8e4265245621547d0b5ac8a7`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-client-darwin-386.tar.gz) | `8a6401958fa52b0a56011a7650ca2ab06d95b6927826cbc4834287e313f7216b`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-client-darwin-amd64.tar.gz) | `7217f3d72ee5a23a06703c262dc051728775615236b87fa53c45969152a92c8d`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-client-linux-386.tar.gz) | `e5bd0c3fe36accd55e11854e4893fdced22261ef70d6ad22f67f8a70efbfee57`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-client-linux-amd64.tar.gz) | `db6ec27f4541ef91f73a3dd173851fea06c17a1eac52b86641d6d639f3dfc2ea`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-client-linux-arm.tar.gz) | `15e385d032165cade02a4969618c13fb8b3e1074c06318581b646bd93cfc7153`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-client-linux-arm64.tar.gz) | `a49b589cb08711714f70cbdf5fc2734a981746b0e29858c60bc83b4ca226a132`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-client-linux-ppc64le.tar.gz) | `3aae4268fdc5a81f0593abf5161c172b0c88c57f61ff6515a7cde1c7b35afc21`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-client-linux-s390x.tar.gz) | `fb28c3940f3ab905caafccf277e2fe8fcdda7627dd8b784f25ca400d0e2383a2`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-client-windows-386.tar.gz) | `243e4dc67fe9a55824c4648ba77589bcb7e34850095056433e5f15238cd3da32`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-client-windows-amd64.tar.gz) | `b4ce826e60550c4a6852f28537565e115392a979f8c91095fdc2b61c13431e9a`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-server-linux-amd64.tar.gz) | `ef7ffabb220df9616d9a483a815c3182d44c868a5bbb9ad1b1297270d3f59fec`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-server-linux-arm.tar.gz) | `bff92c29be844663c087f17c85d527d9cf458ddcdeee0926f74da48d0d980c31`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-server-linux-arm64.tar.gz) | `568c8966ebe05164452e6ae152352dc6d05a56bfb9b5c1860f5a68c15b55c0bd`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-server-linux-ppc64le.tar.gz) | `39a1918ae53022fb38c98a02b945ae6cd5607a3a71011b19395fbc759739a453`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-server-linux-s390x.tar.gz) | `2ea1af6654d5b3178fd4738c7fe5d019e0b4ea5fab746ebe2daa559d661844c7`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-node-linux-amd64.tar.gz) | `a8224a7bf2b1b9aeab80946cfcf0f68549b3972f41850d857487c912318780c8`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-node-linux-arm.tar.gz) | `503ae9d552e94f0fd4fe44787f38c3fc67c47f84f8d3567cc043375962d295a3`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-node-linux-arm64.tar.gz) | `e6578a7929858ab4b411a0ff6ea2c2d0c78dfc94ea4e23210d1db92fee3a930f`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-node-linux-ppc64le.tar.gz) | `c1269cb6a78fc5bb57b47ed24458e4bd17cad6c849b5951c919d39ff72bcb0da`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-node-linux-s390x.tar.gz) | `06f2027b133e3617806b327c7a7248c75025146efc31ba2cabe9480ba3dc7fed`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.4/kubernetes-node-windows-amd64.tar.gz) | `2304b297bd9aec7e4285c697db75a523ff9dbb2c00e3baccf90375d4fdab5b91`

## Changelog since v1.9.3

### Other notable changes

* Fixes CVE-2017-1002101 - See https://issue.k8s.io/60813 for details ([[ref]]([ref]), a contributor)
* Fixes a case when Deployment with recreate strategy could get stuck on old failed Pod. ([[ref]]([ref]), a contributor)
* Build using go1.9.3. ([[ref]]([ref]), a contributor)
* fix device name change issue for azure disk ([[ref]]([ref]), a contributor)
* Changes secret, configMap, downwardAPI and projected volumes to mount read-only, instead of allowing applications to write data and then reverting it automatically. Until version 1.11, setting the feature gate ReadOnlyAPIDataVolumes=false will preserve the old behavior. ([[ref]]([ref]), a contributor)
* Add automatic etcd 3.2->3.1 and 3.1->3.0 minor version rollback support to gcr.io/google_container/etcd images. For HA clusters, all members must be stopped before performing a rollback. ([[ref]]([ref]), a contributor)
* Fix the bug where kubelet in the standalone mode would wait for the update from the apiserver source. ([[ref]]([ref]), a contributor)
* fix the create azure file pvc failure if there is no storage account in current resource group ([[ref]]([ref]), a contributor)
* Increase allowed lag for ssh key sync loop in tunneler to allow for one failure ([[ref]]([ref]), a contributor)
* Fixing a bug in OpenStack cloud provider, where dual stack deployments (IPv4 and IPv6) did not work well when using kubenet as the network plugin. ([[ref]]([ref]), a contributor)
* Bugfix: vSphere Cloud Provider (VCP) does not need any special service account anymore. ([[ref]]([ref]), a contributor)
* vSphere Cloud Provider supports VMs provisioned on vSphere v1.6.5 ([[ref]]([ref]), a contributor)
* Allow node IPAM controller to configure IPAMFromCluster mode to use IP aliases instead of routes in GCP. ([[ref]]([ref]), a contributor)
* Fixed an issue where Portworx volume driver wasn't passing namespace and annotations to the Portworx Create API. ([[ref]]([ref]), a contributor)
* Use a more reliable way to get total physical memory on windows nodes ([[ref]]([ref]), a contributor)
* Fix race causing apiserver crashes during etcd healthchecking ([[ref]]([ref]), a contributor)
* return error if New-SmbGlobalMapping failed when mounting azure file on Windows ([[ref]]([ref]), a contributor)
* Ensure Azure public IP removed after service deleted ([[ref]]([ref]), a contributor)
* Map correct vmset name for Azure internal load balancers ([[ref]]([ref]), a contributor)
* Node's providerID is following Azure resource ID format now when useInstanceMetadata is enabled ([[ref]]([ref]), a contributor)



# v1.9.3

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.3


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes.tar.gz) | `b495325eacd1354514b20ef1f0b99c6a41277842fc93b6cf5c9cb6e8657c266f`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-src.tar.gz) | `f99a016dc616be37e7fe161ff435335a2442ebcede622486e7a9cf0bacedb625`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-client-darwin-386.tar.gz) | `084dd17c182acbc1ee248ea9f9fc720224be6245f13d9904cd7ca44205eb38ed`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-client-darwin-amd64.tar.gz) | `c6ae13f8da18322ca3651b289c8e48475839e6f4c741ae12342cd69bde467773`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-client-linux-386.tar.gz) | `231d9255c11d38b88c6b7febe43d1ea9564c6b36b34cb905450c7beb7c46e051`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-client-linux-amd64.tar.gz) | `2f509c05f0c4e1c1ac9e98879a1924f24546905349457904344d79dc639217be`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-client-linux-arm64.tar.gz) | `d8fe5dc1bc80d5dfb60e811c0bfcd392b2761f76400fc4c48b17d4d4cd0aabf1`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-client-linux-arm.tar.gz) | `7c084e01a97379256746ada2b980e36e727acc23aaa614d98e4e0a144faad37e`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-client-linux-ppc64le.tar.gz) | `669629d372ebe169140238f106c6d97b53a1895f4ac8393147fbddddf83eeb47`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-client-linux-s390x.tar.gz) | `1627933c04ba9a155ac63c0a9a90ada32badd618c2e2919d3044cd5039963cc4`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-client-windows-386.tar.gz) | `68de0d599a5e09195479602390343a017296b3aa774b4a783455581e1065cc8d`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-client-windows-amd64.tar.gz) | `e8872561f33258a8509e90aa955c5b57d6b5d9a657864bf5002e21285a8f4792`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-server-linux-amd64.tar.gz) | `09ab78a1b091ce8affb39d5218ba780eb36bc8026d557ed6d5efcd5a51b7927a`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-server-linux-arm64.tar.gz) | `f3e38a8ffae0b5f2ac0c776a0b4586630e8b258f2802237ebda4d612f6d41d9e`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-server-linux-arm.tar.gz) | `eeba15fc5db374e6e1b66b846988422e751752d930e4c2c89f5a92de5f466010`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-server-linux-ppc64le.tar.gz) | `ce05d9cf268b213e9a57dcbb5f9d570c62e72a15f8af9e692f4a26a8f40d8df1`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-server-linux-s390x.tar.gz) | `1ca63330add758e7638357eba79753d1af610ea5de8b082aa740ef4852abd51a`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-node-linux-amd64.tar.gz) | `c40f983c11f93752a40180cb719ddd473cbf07f43a3af5d2b575411c85b76f88`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-node-linux-arm64.tar.gz) | `7a0c5c313d14d88bd11010d416c0614e7dc2362e78e1ffb65ee098bfe944b881`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-node-linux-arm.tar.gz) | `7a3e288cb04e3fe5f2537645bd74a68d7b471c15c6eb51eb9d5e1ac6edfc7e9f`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-node-linux-ppc64le.tar.gz) | `401f763112d20cf2c613d065beecd47387bb11d82a49fd2222a2ac38a4e06c20`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-node-linux-s390x.tar.gz) | `9a6d921e1cef37dcbaac61be13a70410cd03bc26335b7730cce6d9d3c8506b22`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.3/kubernetes-node-windows-amd64.tar.gz) | `0db90e50c23ef16e9bfa5a990647bd4299a809166a2a37764e880b1910feee49`

## Changelog since v1.9.2

### Action Required

* Bug fix: webhooks now do not skip cluster-scoped resources ([[ref]]([ref]), a contributor)
    * Action required: Before upgrading your Kubernetes clusters, double check if you had configured webhooks for cluster-scoped objects (e.g., nodes, persistentVolume), these webhooks will start to take effect. Delete/modify the configs if that's not desirable.

### Other notable changes

* CustomResourceDefinitions: OpenAPI v3 validation schemas containing `$ref`references are no longer permitted (valid references could not be constructed previously because property ids were not permitted either). Before upgrading, ensure CRD definitions do not include those `$ref` fields. ([[ref]]([ref]), a contributor)
* Ensure IP is set for Azure internal load balancer. ([[ref]]([ref]), a contributor)
* Configurable etcd quota backend bytes in GCE ([[ref]]([ref]), a contributor)
* Updates Calico version to v2.6.7 (Fixed a bug where Felix would crash when parsing a NetworkPolicy with a named port. See [ref]) ([[ref]]([ref]), a contributor)
* Cluster Autoscaler 1.1.1 (details: [ref]) ([[ref]]([ref]), a contributor)
* cloudprovider/openstack: fix bug the tries to use octavia client to query flip ([[ref]]([ref]), a contributor)
* Fixed a bug which caused the apiserver reboot failure in the presence of malfunctioning webhooks. ([[ref]]([ref]), a contributor)
* Configurable etcd compaction frequency in GCE ([[ref]]([ref]), a contributor)
* Prevent kubelet from getting wedged if initialization of modules returns an error. ([[ref]]([ref]), a contributor)
* [GCE] Apiserver uses `InternalIP` as the most preferred kubelet address type by default. ([[ref]]([ref]), a contributor)
* Expose Metrics Server metrics via /metric endpoint. ([[ref]]([ref]), a contributor)
* Get windows kernel version directly from registry ([[ref]]([ref]), a contributor)
* Fixes a bug where kubelet crashes trying to free memory under memory pressure ([[ref]]([ref]), a contributor)
* Updated priority of mirror pod according to PriorityClassName. ([[ref]]([ref]), a contributor)
* Access to externally managed IP addresses via the kube-apiserver service proxy subresource is no longer allowed by default. This can be re-enabled via the `ServiceProxyAllowExternalIPs` feature gate, but will be disallowed completely in 1.11 ([[ref]]([ref]), a contributor)
* Detach and clear bad disk URI ([[ref]]([ref]), a contributor)
* Add apiserver metric for number of requests dropped because of inflight limit. ([[ref]]([ref]), a contributor)
* Add apiserver metric for current inflight-request usage. ([[ref]]([ref]), a contributor)
* kube-apiserver is changed to use SSH tunnels for webhook iff the webhook is not directly routable from apiserver's network environment. ([[ref]]([ref]), a contributor)
* Update Calico version to v2.6.6 ([[ref]]([ref]), a contributor)
* Fix garbage collection and resource quota when the controller-manager uses --leader-elect=false ([[ref]]([ref]), a contributor)
* kube-apiserver: fixes loading of `--admission-control-config-file` containing AdmissionConfiguration apiserver.k8s.io/v1alpha1 config object ([[ref]]([ref]), a contributor)
* Fix a bug affecting nested data volumes such as secret, configmap, etc. ([[ref]]([ref]), a contributor)
* Reduce Metrics Server memory requirement ([[ref]]([ref]), a contributor)
* GCP: allow a master to not include a metadata concealment firewall rule (if it's not running the metadata proxy). ([[ref]]([ref]), a contributor)
* Bump GCE metadata proxy to v0.1.9 to pick up security fixes. ([[ref]]([ref]), a contributor)
* Fixes an issue where the resourceVersion of an object in a DELETE watch event was not the resourceVersion of the delete itself, but of the last update to the object. This could disrupt the ability of clients clients to re-establish watches properly. ([[ref]]([ref]), a contributor)
* Fixed encryption key and encryption provider rotation ([[ref]]([ref]), a contributor)
* Correctly handle transient connection reset errors on GET requests from client library. ([[ref]]([ref]), a contributor)
* Avoid controller-manager to crash when enabling IP alias for K8s cluster. ([[ref]]([ref]), a contributor)



# v1.9.2

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.2


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes.tar.gz) | `7a922d49b1194cb1b59b22cecb4eb1197f7c37250d4326410dc71aa5dc5ec8a2`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-src.tar.gz) | `9f128809cdd442d71a13f7c61c7a0e03e832cf0c068a86184c1bcc9acdb78872`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-client-darwin-386.tar.gz) | `37d2dd1b1762f1040699584736bbc1a2392e94779a19061d477786bcce3d3f01`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-client-darwin-amd64.tar.gz) | `42adc9762b30bfd3648323f9a8f350efeedec08a901997073f6d4244f7a16f78`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-client-linux-386.tar.gz) | `5dde6c6388353376aaa0bd731b0366d9d2d11baee3746662b008e09d9618d55f`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-client-linux-amd64.tar.gz) | `c45cf9e9d27b9d1bfc6d26f86856271fec6f8e7007f014597d27668f72f8c349`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-client-linux-arm64.tar.gz) | `05c3810b00adcdbf7bc67671847f11e287da72f308cc704e5679e83564236fee`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-client-linux-arm.tar.gz) | `a9421d4627eb9eaa1e46cfd4276943e25b5b80e52db6945f173a2a45782ce42d`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-client-linux-ppc64le.tar.gz) | `adc345ab050e09a3069a47e862c0ce88630a586905b33f6e5fd339005ceffbbf`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-client-linux-s390x.tar.gz) | `fdff4b462e67569a4a1110b696d8af2c563e0a19e50a58a7b1a4346942b07993`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-client-windows-386.tar.gz) | `1a82e8e4213153993a6e86e74120f62f95645952b223ed8586316358dd22a225`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-client-windows-amd64.tar.gz) | `a8648d4d3e0f85597bd57de87459a040ceab4c073d647027a70b0fba8862eab3`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-server-linux-amd64.tar.gz) | `2218fe0b939273b57ce00c7d5f3f7d2c34ebde5ae500ba2646eea6ba26c7c63d`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-server-linux-arm64.tar.gz) | `3b4bc6cf91c3eaf37ef2b361dd77e838f0a8ca2b8cbb4dd42793c1fea5186b69`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-server-linux-arm.tar.gz) | `73e77da0ddc951f791b5f7b73420ba0dbb141b3637cc48b4e916a41249e40ce3`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-server-linux-ppc64le.tar.gz) | `860ba4ac773e4aff69dde781cac7ac1fb1824f2158155dfa49c50dd3acf0ab82`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-server-linux-s390x.tar.gz) | `19e0fd7863e217b4cb67f91b56ceb5939ae677f523681bdf8ccac174f36f576d`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-node-linux-amd64.tar.gz) | `f86b7038dc89d79b277c5fba499f391c25f5aba8f5caa3119c05065f9917b6f9`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-node-linux-arm64.tar.gz) | `87f40c37a3e359a9350a3bcbe0e27ad6e7dfa0d8ee5f6d2ecf061813423ffa73`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-node-linux-arm.tar.gz) | `b73d879a03e7eba5543af0b56085ebb4919d401f6a06d4803517ddf606e8240e`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-node-linux-ppc64le.tar.gz) | `26331e5d84d98fc3a94d2d55fd411159b2a79b6083758cea1dac36a0a4a44336`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-node-linux-s390x.tar.gz) | `cbf52f3942965bb659d1f0f624e09ff01b2ee9f6e6217b3876c41600e1d4c711`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.2/kubernetes-node-windows-amd64.tar.gz) | `70d59046a7c949d4fd4850ee57b1cd44dddfb041c548a21354ee30d7bfb1003d`

## Changelog since v1.9.1

### Other notable changes

* Fixes authentication problem faced during various vSphere operations. ([[ref]]([ref]), a contributor)
* The getSubnetIDForLB() should return subnet id rather than net id. ([[ref]]([ref]), a contributor)
* Add cache for VM get operation in azure cloud provider ([[ref]]([ref]), a contributor)
* Update kube-dns to Version 1.14.8 that includes only small changes to how Prometheus metrics are collected. ([[ref]]([ref]), a contributor)
* Fixes a possible deadlock preventing quota from being recalculated ([[ref]]([ref]), a contributor)
* Fixes a bug in Heapster deployment for google sink. ([[ref]]([ref]), a contributor)
* GCE: Allows existing internal load balancers to continue using an outdated subnetwork  ([[ref]]([ref]), a contributor)
* Update etcd version to 3.1.11 ([[ref]]([ref]), a contributor)
* fix device name change issue for azure disk: add remount logic ([[ref]]([ref]), a contributor)
* calico-node addon tolerates all NoExecute and NoSchedule taints by default. ([[ref]]([ref]), a contributor)
* Allow kubernetes components to react to SIGTERM signal and shutdown gracefully. ([[ref]]([ref]), a contributor)
* Fixes controller manager crash in certain vSphere cloud provider environment. ([[ref]]([ref]), a contributor)
* fix azure disk not available issue when device name changed ([[ref]]([ref]), a contributor)
* GCE: support passing kube-scheduler policy config via SCHEDULER_POLICY_CONFIG ([[ref]]([ref]), a contributor)



# v1.9.1

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.1


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes.tar.gz) | `0eece0e6c1f68535ea71b58b87e239019bb57fdd61118f3d7defa6bbf4fad5ee`
[kubernetes-src.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-src.tar.gz) | `625ebb79412bd12feccf12e8b6a15d9c71ea681b571f34deaa59fe6c9ba55935`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-client-darwin-386.tar.gz) | `909556ed9b8445703d0124f2d8c1901b00afaba63a9123a4296be8663c3a2b2d`
[kubernetes-client-darwin-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-client-darwin-amd64.tar.gz) | `71e191d99d3ac1426e23e087b8d0875e793e5615d3aa7ac1e175b250f9707c48`
[kubernetes-client-linux-386.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-client-linux-386.tar.gz) | `1c4e60c0c056a3300c7fcc9faccd1b1ea2b337e1360c20c5b1c25fdc47923cf0`
[kubernetes-client-linux-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-client-linux-amd64.tar.gz) | `fe8fe40148df404b33069931ea30937699758ed4611ef6baddb4c21b7b19db5e`
[kubernetes-client-linux-arm64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-client-linux-arm64.tar.gz) | `921f5711b97f0b4de69784d9c79f95e80f75a550f28fc1f26597aa0ef6faa471`
[kubernetes-client-linux-arm.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-client-linux-arm.tar.gz) | `77b010cadef98dc832a2f560afe15e57a675ed9fbc59ffad5e19878510997874`
[kubernetes-client-linux-ppc64le.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-client-linux-ppc64le.tar.gz) | `02aa71ddcbe8b711814af7287aac79de5d99c1c143c0d3af5e14b1ff195b8bdc`
[kubernetes-client-linux-s390x.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-client-linux-s390x.tar.gz) | `7e315024267306a620045d003785ecc8d7f2e763a6108ae806d5d384aa7552cc`
[kubernetes-client-windows-386.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-client-windows-386.tar.gz) | `99b2a81b7876498e119db4cb34c434b3790bc41cd882384037c1c1b18cba9f99`
[kubernetes-client-windows-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-client-windows-amd64.tar.gz) | `d89d303cbbf9e57e5a540277158e4d83ad18ca7402b5b54665f1378bb4528599`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-server-linux-amd64.tar.gz) | `5acf2527461419ba883ac352f7c36c3fa0b86a618dbede187054ad90fa233b0e`
[kubernetes-server-linux-arm64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-server-linux-arm64.tar.gz) | `e1f61b4dc6e0c9986e95ec25f876f9a89966215ee8cc7f4a3539ec391b217587`
[kubernetes-server-linux-arm.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-server-linux-arm.tar.gz) | `441c45e16e63e9bdf99887a896a99b3a376af778cb778cc1d0e6afc505237200`
[kubernetes-server-linux-ppc64le.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-server-linux-ppc64le.tar.gz) | `c0175f02180d9c88028ee5ad4e3ea04af8a6741a97f4900b02615f7f83c4d1c5`
[kubernetes-server-linux-s390x.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-server-linux-s390x.tar.gz) | `2178150d31197ad7f59d44ffea37d682c2675b3a4ea2fc3fa1eaa0e768b993f7`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-node-linux-amd64.tar.gz) | `b8ff0ae693ecca4d55669c66786d6c585f8c77b41a270d65f8175eba8729663a`
[kubernetes-node-linux-arm64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-node-linux-arm64.tar.gz) | `f0f63baaace463dc663c98cbc9a41e52233d1ef33410571ce3f3e78bd485787e`
[kubernetes-node-linux-arm.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-node-linux-arm.tar.gz) | `554bdd11deaf390de85830c7c888dfd4d75d9de8ac147799df12993f27bde905`
[kubernetes-node-linux-ppc64le.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-node-linux-ppc64le.tar.gz) | `913af8ca8b258930e76fd3368acc83608e36e7e270638fa01a6e3be4f682d8bd`
[kubernetes-node-linux-s390x.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-node-linux-s390x.tar.gz) | `8192c1c80563230d727fab71514105571afa52cde8520b3d90af58e6daf0e19c`
[kubernetes-node-windows-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release/release/v1.9.1/kubernetes-node-windows-amd64.tar.gz) | `4408e6d741c6008044584c0d7235e608c596e836d51346ee773589d9b4589fdc`

## Changelog since v1.9.0

### Other notable changes

* Compare correct file names for volume detach operation ([[ref]]([ref]), a contributor)
* Fixed a garbage collection race condition where objects with ownerRefs pointing to cluster-scoped objects could be deleted incorrectly. ([[ref]]([ref]), a contributor)
* Free up CPU and memory requested but unused by Metrics Server Pod Nanny. ([[ref]]([ref]), a contributor)
* Configurable liveness probe initial delays for etcd and kube-apiserver in GCE ([[ref]]([ref]), a contributor)
* Fixed garbage collection hang ([[ref]]([ref]), a contributor)
* GCE: Fixes ILB creation on automatic networks with manually created subnetworks. ([[ref]]([ref]), a contributor)
* Check for known manifests during preflight instead of only checking for non-empty manifests directory. ([[ref]]([ref]), a contributor)
* enable flexvolume on Windows node ([[ref]]([ref]), a contributor)
* change default azure file/dir mode to 0755 ([[ref]]([ref]), a contributor)
* fix incorrect error info when creating an azure file PVC failed ([[ref]]([ref]), a contributor)
* Retry 'connection refused' errors when setting up clusters on GCE. ([[ref]]([ref]), a contributor)
* Fixes issue creating docker secrets with kubectl 1.9 for accessing docker private registries. ([[ref]]([ref]), a contributor)
* Fixes a bug where if an error was returned that was not an `autorest.DetailedError` we would return `"not found", nil` which caused nodes to go to `NotReady` state. ([[ref]]([ref]), a contributor)
* Fix Heapster configuration and Metrics Server configuration to enable overriding default resource requirements. ([[ref]]([ref]), a contributor)



# v1.9.0

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.0


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes.tar.gz) | `d8a52a97382a418b69d46a8b3946bd95c404e03a2d50489d16b36517c9dbc7f4`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-src.tar.gz) | `95d35ad7d274e5ed207674983c3e8ec28d8190c17e635ee922e2af8349fb031b`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-client-darwin-386.tar.gz) | `2646aa4badf9281b42b921c1e9e2ed235e1305d331423f252a3380396e0c383f`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-client-darwin-amd64.tar.gz) | `e76e69cf58399c10908afce8bb8d1f12cb8811de7b24e657e5f9fc80e7b9b6fb`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-client-linux-386.tar.gz) | `bcd5ca428eb78fdaadbcf9ff78d9cbcbf70585a2d2582342a4460e55f3bbad13`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-client-linux-amd64.tar.gz) | `ba96c8e71dba68b1b3abcad769392fb4df53e402cb65ef25cd176346ee2c39e8`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-client-linux-arm64.tar.gz) | `80ceae744fbbfc7759c3d95999075f98e5d86d80e53ea83d16fa8e849da4073d`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-client-linux-arm.tar.gz) | `86b271e2518230f3502708cbe8f188a3a68b913c812247b8cc6fbb4c9f35f6c8`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-client-linux-ppc64le.tar.gz) | `8b7506ab64ceb2ff470120432d7a6a93adf14e14e612b3c53b3c238d334b55e2`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-client-linux-s390x.tar.gz) | `c066aa75a99c141410f9b9a78d230aff4a14dee472fe2b17729e902739798831`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-client-windows-386.tar.gz) | `a315535d6a64842a7c2efbf2bb876c0b73db7efd4c848812af07956c2446f526`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-client-windows-amd64.tar.gz) | `5d2ba1f008253da1a784c8bb5266d026fb6fdac5d22133b51e86d348dbaff49b`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-server-linux-amd64.tar.gz) | `a8d7be19e3b662681dc50dc0085ca12045979530a27d0200cf986ada3eff4d32`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-server-linux-arm64.tar.gz) | `8ef6ad23c60a50b4255ff41db044b2f5922e2a4b0332303065d9e66688a0b026`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-server-linux-arm.tar.gz) | `7cb99cf65553c9637ee6f55821ea3f778873a9912917ebbd6203e06d5effb055`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-server-linux-ppc64le.tar.gz) | `529b0f45a0fc688aa624aa2b850f28807ce2be3ac1660189f20cd3ae864ac064`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-server-linux-s390x.tar.gz) | `692f0c198da712f15ff93a4634c67f9105e3ec603240b50b51a84480ed63e987`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-node-linux-amd64.tar.gz) | `7ff3f526d1c4ec23516a65ecec3b947fd8f52d8c0605473b1a87159399dfeab1`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-node-linux-arm64.tar.gz) | `fada290471467c341734a3cfff63cd0f867aad95623b67096029d76c459bde06`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-node-linux-arm.tar.gz) | `ded3640bef5f9701f7f622de4ed162cd2e5a968e80a6a56b843ba84a0b146fac`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-node-linux-ppc64le.tar.gz) | `a83ebe3b360d33c2190bffd5bf0e2c68268ca2c85e3b5295c1a71ddb517a4f90`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-node-linux-s390x.tar.gz) | `1210efdf35ec5e0b2e96ff7e456e340684ff12dbea36aa255ac592ca7195e168`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.0/kubernetes-node-windows-amd64.tar.gz) | `9961ad142abc7e769bbe962aeb30a014065fae83291a2d65bc2da91f04fbf185`

## 1.9 Release Notes

## WARNING: etcd backup strongly recommended

Before updating to 1.9, you are strongly recommended to back up your etcd data. Consult the installation procedure you are using (kargo, kops, kube-up, kube-aws, kubeadm etc) for specific advice.

Some upgrade methods might upgrade etcd from 3.0 to 3.1 automatically when you upgrade from Kubernetes 1.8, unless you specify otherwise. Because [etcd does not support downgrading](https://coreos.com/etcd/docs/latest/upgrades/upgrade_3_1.html), you'll need to either remain on etcd 3.1 or restore from a backup if you want to downgrade back to Kubernetes 1.8.

## Introduction to 1.9.0

Kubernetes version 1.9 includes new features and enhancements, as well as fixes to identified issues. The release notes contain a brief overview of the important changes introduced in this release. The content is organized by Special Interest Group ([SIG](https://github.com/kubernetes/community/blob/master/sig-list.md)).

For initial installations, see the [Setup topics](https://kubernetes.io/docs/setup/pick-right-solution/) in the Kubernetes documentation.

To upgrade to this release from a previous version, first take any actions required [Before Upgrading](https://code.example.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.9.md#before-upgrading).

For more information about this release and for the latest documentation, see the [Kubernetes documentation](https://kubernetes.io/docs/home/).

## Major themes

Kubernetes is developed by community members whose work is organized into
[Special Interest Groups](https://github.com/kubernetes/community/blob/master/sig-list.md), which provide the themes that guide their work. For the 1.9 release, these themes included:

### API Machinery

Extensibility. SIG API Machinery added a new class of admission control webhooks (mutating), and brought the admission control webhooks to beta.

### Apps

The core workloads API, which is composed of the DaemonSet, Deployment, ReplicaSet, and StatefulSet kinds, has been promoted to GA stability in the apps/v1 group version. As such, the apps/v1beta2 group version is deprecated, and all new code should use the kinds in the apps/v1 group version.

### Auth

SIG Auth focused on extension-related authorization improvements. Permissions can now be added to the built-in RBAC admin/edit/view roles using [cluster role aggregation](https://kubernetes.io/docs/admin/authorization/rbac/#aggregated-clusterroles). [Webhook authorizers](https://kubernetes.io/docs/admin/authorization/webhook/) can now deny requests and short-circuit checking subsequent authorizers. Performance and usability of the beta [PodSecurityPolicy](https://kubernetes.io/docs/concepts/policy/pod-security-policy/) feature was also improved.

### AWS

In v1.9 SIG AWS has improved stability of EBS support across the board. If a Volume is “stuck” in the attaching state to a node for too long a unschedulable taint will be applied to the node, so a Kubernetes admin can [take manual steps to correct the error](http://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-attaching-volume.html). Users are encouraged to ensure they are monitoring for the taint, and should consider automatically terminating instances in this state.

In addition, support for NVMe disks has been added to Kubernetes, and a service of type LoadBalancer can now be backed with an NLB instead of an ELB (alpha).

### Azure

SIG Azure worked on improvements in the cloud provider, including significant work on the Azure Load Balancer implementation.

### Cluster Lifecycle

SIG Cluster Lifecycle has been focusing on improving kubeadm in order to bring it to GA in a future release, as well as developing the [Cluster API](https://github.com/kubernetes/kube-deploy/tree/master/cluster-api). For kubeadm, most new features, such as support for CoreDNS, IPv6 and Dynamic Kubelet Configuration, have gone in as alpha features. We expect to graduate these features to beta and beyond in the next release. The initial Cluster API spec and GCE sample implementation were developed from scratch during this cycle, and we look forward to stabilizing them into something production-grade during 2018.

### Instrumentation

In v1.9 we focused on improving stability of the components owned by the SIG, including Heapster, Custom Metrics API adapters for Prometheus, and Stackdriver.

### Network

In v1.9 SIG Network has implemented alpha support for IPv6, and alpha support for CoreDNS as a drop-in replacement for kube-dns. Additionally, SIG Network has begun the deprecation process for the extensions/v1beta1 NetworkPolicy API in favor of the networking.k8s.io/v1 equivalent.

### Node

SIG Node iterated on the ability to support more workloads with better performance and improved reliability.  Alpha features were improved around hardware accelerator support, device plugins enablement, and cpu pinning policies to enable us to graduate these features to beta in a future release.  In addition, a number of reliability and performance enhancements were made across the node to help operators in production.

### OpenStack

In this cycle, SIG OpenStack focused on configuration simplification through smarter defaults and the use of auto-detection wherever feasible (Block Storage API versions, Security Groups) as well as updating API support, including:

*   Block Storage (Cinder) V3 is now supported.
*   Load Balancer (Octavia) V2 is now supported, in addition to Neutron LBaaS V2.
*   Neutron LBaas V1 support has been removed.

This work enables Kubernetes to take full advantage of the relevant services as exposed by OpenStack clouds. Refer to the [Cloud Providers](https://kubernetes.io/docs/concepts/cluster-administration/cloud-providers/#openstack) documentation for more information.

### Storage

[SIG Storage](https://github.com/kubernetes/community/tree/master/sig-storage) is responsible for storage and volume plugin components.

For the 1.9 release, SIG Storage made Kubernetes more pluggable and modular by introducing an alpha implementation of the Container Storage Interface (CSI). CSI will make installing new volume plugins as easy as deploying a pod, and enable third-party storage providers to develop their plugins without the need to add code to the core Kubernetes codebase.

The SIG also focused on adding functionality to the Kubernetes volume subsystem, such as alpha support for exposing volumes as block devices inside containers, extending the alpha volume-resizing support to more volume plugins, and topology-aware volume scheduling.

### Windows

We are advancing support for Windows Server and Windows Server Containers to beta along with continued feature and functional advancements on both the Kubernetes and Windows platforms. This opens the door for many Windows-specific applications and workloads to run on Kubernetes, significantly expanding the implementation scenarios and the enterprise reach of Kubernetes.

## Before Upgrading

Consider the following changes, limitations, and guidelines before you upgrade:

### **API Machinery**

*   The admission API, which is used when the API server calls admission control webhooks, is moved from `admission.v1alpha1` to `admission.v1beta1`. You must **delete any existing webhooks before you upgrade** your cluster, and update them to use the latest API. This change is not backward compatible.
*   The admission webhook configurations API, part of the admissionregistration API, is now at v1beta1. Delete any existing webhook configurations before you upgrade, and update your configuration files to use the latest API. For this and the previous change, see also [the documentation](https://kubernetes.io/docs/admin/extensible-admission-controllers/#external-admission-webhooks).
*   A new `ValidatingAdmissionWebhook` is added (replacing `GenericAdmissionWebhook`) and is available in the generic API server. You must update your API server configuration file to pass the webhook to the `--admission-control` flag. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))  ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The deprecated options `--portal-net` and `--service-node-ports` for the API server are removed. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Auth**

*   PodSecurityPolicy: A compatibility issue with the allowPrivilegeEscalation field that caused policies to start denying pods they previously allowed was fixed. If you defined PodSecurityPolicy objects using a 1.8.0 client or server and set allowPrivilegeEscalation to false, these objects must be reapplied after you upgrade. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   KMS: Alpha integration with GCP KMS was removed in favor of a future out-of-process extension point. Discontinue use of the GCP KMS integration and ensure [data has been decrypted](https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/#decrypting-all-data) (or reencrypted with a different provider) before upgrading ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **CLI**

*   Swagger 1.2 validation is removed for kubectl. The options `--use-openapi` and `--schema-cache-dir` are also removed because they are no longer needed. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Cluster Lifecycle**

*   You must either specify the `--discovery-token-ca-cert-hash` flag to `kubeadm join`, or opt out of the CA pinning feature using `--discovery-token-unsafe-skip-ca-verification`.
*   The default `auto-detect` behavior of the kubelet's `--cloud-provider` flag is removed.
    *   You can manually set `--cloud-provider=auto-detect`, but be aware that this behavior will be removed completely in a future version.
    *   Best practice for version 1.9 and future versions is to explicitly set a cloud-provider. See [the documentation](https://kubernetes.io/docs/getting-started-guides/scratch/#cloud-providers)
*   The kubeadm `--skip-preflight-checks` flag is now deprecated and will be removed in a future release.
*   If you are using the cloud provider API to determine the external host address of the apiserver, set `--external-hostname` explicitly instead. The cloud provider detection has been deprecated and will be removed in the future ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Multicluster**

*   Development of Kubernetes Federation has moved to [github.com/kubernetes/federation](https://github.com/kubernetes/federation). This move out of tree also means that Federation will begin releasing separately from Kubernetes. Impact:
    *   Federation-specific behavior will no longer be included in kubectl
    *   kubefed will no longer be released as part of Kubernetes
    *   The Federation servers will no longer be included in the hyperkube binary and image. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Node**

*   The kubelet `--network-plugin-dir` flag is removed. This flag was deprecated in version 1.7, and is replaced with `--cni-bin-dir`. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   kubelet's `--cloud-provider` flag no longer defaults to "auto-detect". If you want cloud-provider support in kubelet, you must set a specific cloud-provider explicitly. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Network**

*   NetworkPolicy objects are now stored in etcd in v1 format. After you upgrade to version 1.9, make sure that all NetworkPolicy objects are migrated to v1. ([[ref]]([ref]), a contributor)
*   The API group/version for the kube-proxy configuration has changed from `componentconfig/v1alpha1` to `kubeproxy.config.k8s.io/v1alpha1`. If you are using a config file for kube-proxy instead of the command line flags, you must change its apiVersion to `kubeproxy.config.k8s.io/v1alpha1`. ([[ref]]([ref]), a contributor)
*   The "ServiceNodeExclusion" feature gate must now be enabled for the `alpha.service-controller.kubernetes.io/exclude-balancer` annotation on nodes to be honored. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Scheduling**

*   Taint key `unreachable` is now in GA.
*   Taint key `notReady` is changed to `not-ready`, and is also now in GA.
*   These changes are automatically updated for taints. Tolerations for these taints must be updated manually. Specifically, you must:
    *   Change `node.alpha.kubernetes.io/notReady` to `node.kubernetes.io/not-ready`
    *   Change `node.alpha.kubernetes.io/unreachable` to  `node.kubernetes.io/unreachable`
*   The `node.kubernetes.io/memory-pressure` taint now respects the configured whitelist.  To use it, you must add it to the whitelist.([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Refactor kube-scheduler configuration ([[ref]]([ref]))
    *   The kube-scheduler command now supports a --config flag which is the location of a file containing a serialized scheduler configuration. Most other kube-scheduler flags are now deprecated. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Opaque integer resources (OIR), which were (deprecated in v1.8.), have been removed. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Storage**

*   [alpha] The LocalPersistentVolumes alpha feature now also requires the VolumeScheduling alpha feature.  This is a breaking change, and the following changes are required:
    *   The VolumeScheduling feature gate must also be enabled on kube-scheduler and kube-controller-manager components.
    *   The NoVolumeNodeConflict predicate has been removed.  For non-default schedulers, update your scheduler policy.
    *   The CheckVolumeBinding predicate must be enabled in non-default schedulers. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **OpenStack**

*   Remove the LbaasV1 of OpenStack cloud provider, currently only support LbaasV2. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

## Known Issues

This section contains a list of known issues reported in Kubernetes 1.9 release. The content is populated from the [v1.9.x known issues and FAQ accumulator] [[ref]]([ref]).

*   If you are adding Windows Server Virtual Machines as nodes to your Kubernetes environment, there is a compatibility issue with certain virtualization products. Specifically the Windows version of the kubelet.exe calls `GetPhysicallyInstalledSystemMemory` to get the physical memory installed on Windows machines and reports it as part of node metrics to heapster. This API call fails for VMware and VirtualBox virtualization environments. This issue is not present in bare metal Windows deployments, in Hyper-V, or on some of the popular public cloud providers.

*   If you run `kubectl get po` while the API server in unreachable, a misleading error is returned: `the server doesn't have a resource type "po"`. To work around this issue, specify the full resource name in the command instead of the abbreviation: `kubectl get pods`. This issue will be fixed in a future release.

  For more information, see [[ref]]([ref]).

*   Mutating and validating webhook configurations are continuously polled by the API server (once per second). This issue will be fixed in a future release.

  For more information, see [[ref]]([ref]).

*   Audit logging is slow because writes to the log are performed synchronously with requests to the log. This issue will be fixed in a future release.

  For more information, see [[ref]]([ref]).

*   Custom Resource Definitions (CRDs) are not properly deleted under certain conditions. This issue will be fixed in a future release.

  For more information, see [[ref]]([ref]).

*   API server times out after performing a rolling update of the etcd cluster. This issue will be fixed in a future release.

  For more information, see [[ref]]([ref])

*   If a namespaced resource is owned by a cluster scoped resource, and the namespaced dependent is processed before the cluster scoped owner has ever been observed by the garbage collector, the dependent will be erroneously deleted.

  For more information, see [[ref]]([ref])

## Deprecations

This section provides an overview of deprecated API versions, options, flags, and arguments. Deprecated means that we intend to remove the capability from a future release. After removal, the capability will no longer work. The sections are organized by SIGs.

### **API Machinery**

*   The kube-apiserver `--etcd-quorum-read` flag is deprecated and the ability to switch off quorum read will be removed in a future release. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The `/ui` redirect in kube-apiserver is deprecated and will be removed in Kubernetes 1.10. ([[ref]]([ref]), a contributor)
*   `etcd2` as a backend is deprecated and support will be removed in Kubernetes 1.13 or 1.14.

### **Auth**

*   Default controller-manager options for `--cluster-signing-cert-file` and `--cluster-signing-key-file` are deprecated and will be removed in a future release. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   RBAC objects are now stored in etcd in v1 format. After upgrading to 1.9, ensure all RBAC objects (Roles, RoleBindings, ClusterRoles, ClusterRoleBindings) are at v1. v1alpha1 support is deprecated and will be removed in a future release. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Cluster Lifecycle**

*   kube-apiserver: `--ssh-user` and `--ssh-keyfile` are now deprecated and will be removed in a future release. Users of SSH tunnel functionality in Google Container Engine for the Master -> Cluster communication should plan alternate methods for bridging master and node networks. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The kubeadm `--skip-preflight-checks` flag is now deprecated and will be removed in a future release.
*   If you are using the cloud provider API to determine the external host address of the apiserver, set `--external-hostname` explicitly instead. The cloud provider detection has been deprecated and will be removed in the future ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Network**

*   The NetworkPolicy extensions/v1beta1 API is now deprecated and will be removed in a future release. This functionality has been migrated to a dedicated v1 API - networking.k8s.io/v1. v1beta1 Network Policies can be upgraded to the v1 API with the [cluster/update-storage-objects.sh script](https://github.com/danwinship/kubernetes/blob/master/cluster/update-storage-objects.sh). Documentation can be found [here](https://kubernetes.io/docs/concepts/services-networking/network-policies/). ([[ref]]([ref]), a contributor)

### **Storage**

*   The `volume.beta.kubernetes.io/storage-class` annotation is deprecated. It will be removed in a future release. For the StorageClass API object, use v1, and in place of the annotation use `v1.PersistentVolumeClaim.Spec.StorageClassName` and `v1.PersistentVolume.Spec.StorageClassName` instead. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Scheduling**

*   The kube-scheduler command now supports a `--config` flag, which is the location of a file containing a serialized scheduler configuration. Most other kube-scheduler flags are now deprecated. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Node**

*   The kubelet's `--enable-custom-metrics` flag is now deprecated. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

## Notable Changes

### **Workloads API (apps/v1)**

As announced with the release of version 1.8, the Kubernetes Workloads API is at v1 in version 1.9. This API consists of the DaemonSet, Deployment, ReplicaSet and StatefulSet kinds.

### **API Machinery**

#### **Admission Control**

*   Admission webhooks are now in beta, and include the following:
    *   Mutation support for admission webhooks. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   Webhook admission now takes a config file that describes how to authenticate to webhook servers ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   The dynamic admission webhook now supports a URL in addition to a service reference, to accommodate out-of-cluster webhooks. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   Added `namespaceSelector` to `externalAdmissionWebhook` configuration to allow applying webhooks only to objects in the namespaces that have matching labels. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Metrics are added for monitoring admission plugins, including the new dynamic (webhook-based) ones. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The PodSecurityPolicy annotation kubernetes.io/psp on pods is set only once on create. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **API & API server**

*   Fixed a bug related to discovery information for scale subresources in the apps API group ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed a bug that prevented client-go metrics from being registered in Prometheus. This bug affected multiple components. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **Audit**

*   Fixed a bug so that `kube-apiserver` now waits for open connections to finish before exiting. This fix provides graceful shutdown and ensures that the audit backend no longer drops events on shutdown. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Webhooks now always retry sending if a connection reset error is returned. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **Custom Resources**

*   Validation of resources defined by a Custom Resource Definition (CRD) is now in beta ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   An example CRD controller has been added, at [github.com/kubernetes/sample-controller](https://github.com/kubernetes/sample-controller). ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Custom resources served by CustomResourceDefinition objects now support field selectors for `metadata.name` and `metadata.namespace`. Also fixed an issue with watching a single object; earlier versions could watch only a collection, and so a watch on an instance would fail.  ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **Other**

*   `kube-apiserver` now runs with the default value for `service-cluster-ip-range` ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Add `--etcd-compaction-interval` to apiserver for controlling request of compaction to etcd3 from apiserver. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The httpstream/spdy calls now support CIDR notation for NO_PROXY ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Code generation for CRD and User API server types is improved with the addition of two new scripts to k8s.io/code-generator: `generate-groups.sh` and `generate-internal-groups.sh`. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   [beta] Flag `--chunk-size={SIZE}` is added to `kubectl get` to customize the number of results returned in large lists of resources. This reduces the perceived latency of managing large clusters because the server returns the first set of results to the client much more quickly. Pass 0 to disable this feature.([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   [beta] API chunking via the limit and continue request parameters is promoted to beta in this release. Client libraries using the Informer or ListWatch types will automatically opt in to chunking. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The `--etcd-quorum-read` flag now defaults to true to ensure correct operation with HA etcd clusters. This flag is deprecated and the flag will be removed in future versions, as well as the ability to turn off this functionality. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Add events.k8s.io api group with v1beta1 API containing redesigned event type. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed a bug where API discovery failures were crashing the kube controller manager via the garbage collector. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   `conversion-gen` is now usable in a context without a vendored k8s.io/kubernetes. The Kubernetes core API is removed from `default extra-peer-dirs`. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed a bug where the `client-gen` tag for code-generator required a newline between a comment block and a statement.  tag shortcomings when newline is omitted ([[ref]]([ref])) ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The Apiserver proxy now rewrites the URL when a service returns an absolute path with the request's host. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The gRPC library is updated to pick up data race fix ([[ref]]([ref])) ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed server name verification of aggregated API servers and webhook admission endpoints ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Apps**

*   The `kubernetes.io/created-by` annotation is no longer added to controller-created objects. Use the `metadata.ownerReferences` item with controller set to `true` to determine which controller, if any, owns an object. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   StatefulSet controller now creates a label for each Pod in a StatefulSet. The label is `statefulset.kubernetes.io/pod-name`, where `pod-name` = the name of the Pod. This allows users to create a Service per Pod to expose a connection to individual Pods. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   DaemonSet status includes a new field named `conditions`, making it consistent with other workloads controllers. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   StatefulSet status now supports conditions, making it consistent with other core controllers in v1 ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The default garbage collection policy for Deployment, DaemonSet, StatefulSet, and ReplicaSet has changed from OrphanDependents to DeleteDependents when the deletion is requested through an `apps/v1` endpoint.  ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   Clients using older endpoints will be unaffected. This change is only at the REST API level and is independent of the default behavior of particular clients (e.g. this does not affect the default for the kubectl `--cascade` flag).
    *   If you upgrade your client-go libs and use the `AppsV1()` interface, please note that the default garbage collection behavior is changed.

### **Auth**

#### **Audit**

*   RequestReceivedTimestamp and StageTimestamp are added to audit events ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Advanced audit policy now supports a policy wide omitStage ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **RBAC**

*   New permissions have been added to default RBAC roles ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor)):
    *   The default admin and edit roles now include read/write permissions
    *   The view role includes read permissions on poddisruptionbudget.policy resources.
*   RBAC rules can now match the same subresource on any resource using the form `*/(subresource)`. For example, `*/scale` matches requests to `replicationcontroller/scale`. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The RBAC bootstrapping policy now allows authenticated users to create selfsubjectrulesreviews. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   RBAC ClusterRoles can now select other roles to aggregate. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed an issue with RBAC reconciliation that caused duplicated subjects in some bootstrapped RoleBinding objects on each restart of the API server. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **Other**

*   Pod Security Policy can now manage access to specific FlexVolume drivers ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Audit policy files without apiVersion and kind are treated as invalid. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed a bug that where forbidden errors were encountered when accessing ReplicaSet and DaemonSets objects via the apps API group. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Improved PodSecurityPolicy admission latency. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   kube-apiserver: `--oidc-username-prefix` and `--oidc-group-prefix` flags are now correctly enabled. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   If multiple PodSecurityPolicy objects allow a submitted pod, priority is given to policies that do not require default values for any fields in the pod spec. If default values are required, the first policy ordered by name that allows the pod is used. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   A new controller automatically cleans up Certificate Signing Requests that are Approved and Issued, or Denied. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   PodSecurityPolicies have been added for all in-tree cluster addons ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **GCE**

*   Added support for PodSecurityPolicy on GCE: `ENABLE_POD_SECURITY_POLICY=true` enables the admission controller, and installs policies for default addons. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Autoscaling**

*   HorizontalPodAutoscaler objects now properly functions on scalable resources in any API group. Fixed by adding a polymorphic scale client. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed a set of minor issues with Cluster Autoscaler 1.0.1 ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   HPA tolerance is now configurable by setting the `horizontal-pod-autoscaler-tolerance` flag. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed a bug that allowed the horizontal pod autoscaler to allocate more `desiredReplica` objects than `maxReplica` objects in certain instances. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **AWS**

*   Nodes can now use instance types (such as C5) that use NVMe. ([[ref]]([ref]), a contributor)
*   Nodes are now unreachable if volumes are stuck in the attaching state. Implemented by applying a taint to the node. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Volumes are now checked for available state before attempting to attach or delete a volume in EBS. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed a bug where error log messages were breaking into two lines. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed a bug so that volumes are now detached from stopped nodes. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   You can now override the health check parameters for AWS ELBs by specifying annotations on the corresponding service. The new annotations are: `healthy-threshold`, `unhealthy-threshold`, `timeout`, `interval`. The prefix for all annotations is  `service.beta.kubernetes.io/aws-load-balancer-healthcheck-`. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed a bug so that AWS ECR credentials are now supported in the China region. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added Amazon NLB support ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Additional annotations are now properly set or updated  for AWS load balancers ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   AWS SDK is updated to version 1.12.7 ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Azure**

*   Fixed several issues with properly provisioning Azure disk storage ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   A new service annotation `service.beta.kubernetes.io/azure-dns-label-name` now sets the Azure DNS label for a public IP address. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Support for GetMountRefs function added; warning messages no longer displayed. ([[ref]]([ref]), [[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed an issue where an Azure PersistentVolume object would crash because the value of `volumeSource.ReadOnly` was set to nil. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed an issue with Azure disk mount failures on CoreOS and some other distros ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   GRS, RAGRS storage account types are now supported for Azure disks. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Azure NSG rules are now restricted so that external access is allowed only to the load balancer IP. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Azure NSG rules can be consolidated to reduce the likelihood of hitting Azure resource limits (available only in regions where the Augmented Security Groups preview is available).  ([[ref]]([ref]), a contributor)
*   The Azure SDK is upgraded to v11.1.1. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   You can now create Windows mount paths  ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed a controller manager crash issue on a manually created k8s cluster. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Azure-based clusters now support unlimited mount points. ([[ref]]([ref])) ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Load balancer reconciliation now considers NSG rules based not only on Name, but also on Protocol, SourcePortRange, DestinationPortRange, SourceAddressPrefix, DestinationAddressPrefix, Access, and Direction. This change makes it possible to update NSG rules under more conditions.  ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Custom mountOptions for the azurefile StorageClass object are now respected. Specifically, `dir_mode` and `file_mode` can now be customized. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Azure Load Balancer Auto Mode: Services can be annotated to allow auto selection of available load balancers and to provide specific availability sets that host the load balancers (for example, `service.beta.kubernetes.io/azure-load-balancer-mode=auto|as1,as2...`)

### **CLI**

#### **Kubectl**

*   `kubectl cp` can now copy a remote file into a local directory. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   `kubectl cp` now honors destination names for directories. A complete directory is now copied; in previous versions only the file contents were copied. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   You can now use `kubectl get` with a fieldSelector. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Secret data containing Docker registry auth objects is now generated using the config.json format ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   `kubectl apply` now calculates the diff between the current and new configurations based on the OpenAPI spec. If the OpenAPI spec is not available, it falls back to baked-in types. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   `kubectl explain` now explains `apiservices` and `customresourcedefinition`. (Updated to use OpenAPI instead of Swagger 1.2.) ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   `kubectl get` now uses OpenAPI schema extensions by default to select columns for custom types. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   kubectl `top node` now sorts by name and `top pod` sorts by namespace. Fixed a bug where results were inconsistently sorted. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added --dry-run option to kubectl drain. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Kubectl now outputs <none> for columns specified by -o custom-columns but not found in object, rather than "xxx is not found" ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   `kubectl create pdb` no longer sets the min-available field by default. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The canonical pronunciation of kubectl is "cube control".
*   Added --raw to kubectl create to POST using the normal transport. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added kubectl `create priorityclass` subcommand ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed an issue where `kubectl set` commands occasionally encountered conversion errors for ReplicaSet and DaemonSet objects ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Cluster Lifecycle**

#### **API Server**

*   [alpha] Added an `--endpoint-reconciler-type` command-line argument to select the endpoint reconciler to use. The default is to use the 'master-count' reconciler which is the default for 1.9 and in use prior to 1.9. The 'lease' reconciler stores endpoints within the storage api for better cleanup of deleted (or removed) API servers. The 'none' reconciler is a no-op reconciler, which can be used in self-hosted environments.   ([[ref]]([ref]), a contributor)

#### **Cloud Provider Integration**

*   Added `cloud-controller-manager` to `hyperkube`. This is useful as a number of deployment tools run all of the kubernetes components from the `hyperkube `image/binary. It also makes testing easier as a single binary/image can be built and pushed quickly.  ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added the concurrent service sync flag to the Cloud Controller Manager to allow changing the number of workers. (`--concurrent-service-syncs`) ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   kubelet's --cloud-provider flag no longer defaults to "auto-detect". If you want cloud-provider support in kubelet, you must set a specific cloud-provider explicitly. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **Kubeadm**

*   kubeadm health checks can now be skipped with `--ignore-preflight-errors`; the `--skip-preflight-checks` flag is now deprecated and will be removed in a future release. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor)) ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   You now have the option to use CoreDNS instead of KubeDNS. To install CoreDNS instead of kube-dns, set CLUSTER_DNS_CORE_DNS to 'true'. This support is experimental. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor)) ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added --print-join-command flag for kubeadm token create. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added a new --etcd-upgrade keyword to kubeadm upgrade apply. When this keyword is specified, etcd's static pod gets upgraded to the etcd version officially recommended for a target kubernetes release. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Kubeadm now supports Kubelet Dynamic Configuration on an alpha level. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added support for adding a Windows node ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **Juju**

*   Added support for SAN entries in the master node certificate. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Add extra-args configs for scheduler and controller-manager to kubernetes-master charm ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Add support for RBAC ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed iptables FORWARD policy for Docker 1.13 in kubernetes-worker charm ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Upgrading the kubernetes-master units now results in staged upgrades just like the kubernetes-worker nodes. Use the upgrade action in order to continue the upgrade process on each unit such as juju run-action kubernetes-master/0 upgrade ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added extra_sans config option to kubeapi-load-balancer charm. This allows the user to specify extra SAN entries on the certificate generated for the load balancer. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added extra-args configs to kubernetes-worker charm ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **Other**

*   Base images have been bumped to Debian Stretch (9) ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Upgraded to go1.9. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Add-on manager now supports HA masters. ([[ref]]([ref]),[ [ref]](https://code.example.com/contributor),[ a contributor](https://code.example.com/contributor))
*   Hyperkube can now run from a non-standard path. ([[ref]]([ref]))

#### **GCP**

*   The service account made available on your nodes is now configurable. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   GCE nodes with NVIDIA GPUs attached now expose nvidia.com/gpu as a resource instead of alpha.kubernetes.io/nvidia-gpu. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Docker's live-restore on COS/ubuntu can now be disabled ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Metadata concealment is now controlled by the ENABLE_METADATA_CONCEALMENT env var. See cluster/gce/config-default.sh for more info. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Masquerading rules are now added by default to GCE/GKE ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed master startup issues with concurrent iptables invocations. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed issue deleting internal load balancers when the firewall resource may not exist. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Instrumentation**

#### **Audit**

*   Adjust batching audit webhook default parameters: increase queue size, batch size, and initial backoff. Add throttling to the batching audit webhook. Default rate limit is 10 QPS. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   These parameters are also now configurable. ([[ref]]([ref]), a contributor)

#### **Other**

*   Fix a typo in prometheus-to-sd configuration, that drops some stackdriver metrics. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   [fluentd-elasticsearch addon] Elasticsearch and Kibana are updated to version 5.6.4 ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   fluentd now supports CRI log format. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Bring all prom-to-sd container to the same image version ([[ref]]([ref]))
    *   Reduce log noise produced by prometheus-to-sd, by bumping it to version 0.2.2. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   [fluentd-elasticsearch addon] Elasticsearch service name can be overridden via env variable ELASTICSEARCH_SERVICE_NAME ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Multicluster**

#### **Federation**

*   Kubefed init now supports --imagePullSecrets and --imagePullPolicy, making it possible to use private registries. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Updated cluster printer to enable --show-labels ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Kubefed init now supports --nodeSelector, enabling you to determine on what node the controller will be installed. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Network**

#### **IPv6**

*   [alpha] IPv6 support has been added. Notable IPv6 support details include:
    *   Support for IPv6-only Kubernetes cluster deployments. **<span style="text-decoration:underline;">Note:</span>** This feature does not provide dual-stack support.
    *   Support for IPv6 Kubernetes control and data planes.
    *   Support for Kubernetes IPv6 cluster deployments using kubeadm.
    *   Support for the iptables kube-proxy backend using ip6tables.
    *   Relies on CNI 0.6.0 binaries for IPv6 pod networking.
    *   Adds IPv6 support for kube-dns using SRV records.
    *   Caveats
        *   Only the CNI bridge and local-ipam plugins have been tested for the alpha release, although other CNI plugins do support IPv6.
        *   HostPorts are not supported.
*   An IPv6 network mask for pod or cluster cidr network must be /66 or longer. For example: 2001:db1::/66, 2001:dead:beef::/76, 2001:cafe::/118 are supported. 2001:db1::/64 is not supported
*   For details, see [the complete list of merged pull requests for IPv6 support]([ref]).

#### **IPVS**

*   You can now use the --cleanup-ipvs flag to tell kube-proxy whether to flush all existing ipvs rules in on startup ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Graduate kube-proxy IPVS mode to beta. ([[ref]]([ref]), a contributor)

#### **Kube-Proxy**

*   Added iptables rules to allow Pod traffic even when default iptables policy is to reject. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   You can once again use 0 values for conntrack min, max, max per core, tcp close wait timeout, and tcp established timeout; this functionality was broken in 1.8. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **CoreDNS**

*   You now have the option to use CoreDNS instead of KubeDNS. To install CoreDNS instead of kube-dns, set CLUSTER_DNS_CORE_DNS to 'true'. This support is experimental. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor)) ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **Other**

*   Pod addresses will now be removed from the list of endpoints when the pod is in graceful termination. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   You can now use a new supported service annotation for AWS clusters, `service.beta.kubernetes.io/aws-load-balancer-ssl-negotiation-policy`, which lets you specify which [predefined AWS SSL policy](http://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-security-policy-table.html) you would like to use. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Termination grace period for the calico/node add-on DaemonSet has been eliminated, reducing downtime during a rolling upgrade or deletion. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed bad conversion in host port chain name generating func which led to some unreachable host ports. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed IPVS availability check ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The output for kubectl describe networkpolicy * has been enhanced to be more useful. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Kernel modules are now loaded automatically inside a kube-proxy pod ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Improve resilience by annotating kube-dns addon with podAntiAffinity to prefer scheduling on different nodes. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   [alpha] Added DNSConfig field to PodSpec. "None" mode for DNSPolicy is now supported. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   You can now add "options" to the host's /etc/resolv.conf (or --resolv-conf), and they will be copied into pod's resolv.conf when dnsPolicy is Default. Being able to customize options is important because it is common to leverage options to fine-tune the behavior of DNS client. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed a bug so that the service controller no longer retries if doNotRetry service update fails. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added --no-negcache flag to kube-dns to prevent caching of NXDOMAIN responses. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Node**

#### **Pod API**

*   A single value in metadata.annotations/metadata.labels can now be passed into the containers via the Downward API. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Pods will no longer briefly transition to a "Pending" state during the deletion process. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added pod-level local ephemeral storage metric to the Summary API. Pod-level ephemeral storage reports the total filesystem usage for the containers and emptyDir volumes in the measured Pod. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **Hardware Accelerators**

*   Kubelet now exposes metrics for NVIDIA GPUs attached to the containers. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The device plugin Alpha API no longer supports returning artifacts per device as part of AllocateResponse. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fix to ignore extended resources that are not registered with kubelet during container resource allocation. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))


#### **Container Runtime**
*   [alpha] [cri-tools](https://github.com/kubernetes-incubator/cri-tools): CLI and validation tools for CRI is now v1.0.0-alpha.0. This release mainly focuses on UX improvements. [a contributor]
    *   Make crictl command more user friendly and add more subcommands.
    *   Integrate with CRI verbose option to provide extra debug information.
    *   Update CRI to kubernetes v1.9.
    *   Bug fixes in validation test suites.
*   [beta] [cri-containerd](https://github.com/kubernetes-incubator/cri-containerd): CRI implementation for containerd is now v1.0.0-beta.0, [a contributor]
    *   This release supports Kubernetes 1.9+ and containerd v1.0.0+.
    *   Pass all Kubernetes 1.9 e2e test, node e2e test and CRI validation tests.
    *   [Kube-up.sh integration](https://github.com/kubernetes-incubator/cri-containerd/blob/master/docs/kube-up.md).
    *   [Full crictl integration including CRI verbose option.](https://github.com/kubernetes-incubator/cri-containerd/blob/master/docs/crictl.md)
    *   Integration with cadvisor to provide better summary api support.
*   [stable] [cri-o](https://github.com/kubernetes-incubator/cri-o): CRI implementation for OCI-based runtimes is now v1.9. [a contributor]
    *   Pass all the Kubernetes 1.9 end-to-end test suites and now gating PRs as well
    *   Pass all the CRI validation tests
    *   Release has been focused on bug fixes, stability and performance with runc and Clear Containers
    *   Minikube integration
*   [stable] [frakti](https://github.com/kubernetes/frakti): CRI implementation for hypervisor-based runtimes is now v1.9. [a contributor]
    *   Added ARM64 release. Upgraded to CNI 0.6.0, added block device as Pod volume mode. Fixed CNI plugin compatibility.
    *   Passed all CRI validation conformance tests and node end-to-end conformance tests.
*   [alpha] [rktlet](https://github.com/kubernetes-incubator/rktlet): CRI implementation for the rkt runtime is now v0.1.0. [a contributor]
    *   This is the first release of rktlet and it implements support for the CRI including fetching images, running pods, CNI networking, logging and exec.
This release passes 129/145 Kubernetes e2e conformance tests.
*   Container Runtime Interface API change. [a contributor]
    *   A new field is added to CRI container log format to support splitting a long log line into multiple lines. ([[ref]]([ref]), a contributor)
    *   CRI now supports debugging via a verbose option for status functions. ([[ref]]([ref]), a contributor)
    *   Kubelet can now provide full summary api support for the CRI container runtime, with the exception of container log stats. ([[ref]]([ref]), a contributor)
    *   CRI now uses the correct localhost seccomp path when provided with input in the format of localhost//profileRoot/profileName. ([[ref]]([ref]), a contributor)


#### **Kubelet**

*   The EvictionHard, EvictionSoft, EvictionSoftGracePeriod, EvictionMinimumReclaim, SystemReserved, and KubeReserved fields in the KubeletConfiguration object (`kubeletconfig/v1alpha1`) are now of type map[string]string, which facilitates writing JSON and YAML files. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Relative paths in the Kubelet's local config files (`--init-config-dir`) will now be resolved relative to the location of the containing files. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   It is now possible to set multiple manifest URL headers with the kubelet's `--manifest-url-header` flag. Multiple headers for the same key will be added in the order provided. The ManifestURLHeader field in KubeletConfiguration object (kubeletconfig/v1alpha1) is now a map[string][]string, which facilitates writing JSON and YAML files. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The Kubelet's feature gates are now specified as a map when provided via a JSON or YAML KubeletConfiguration, rather than as a string of key-value pairs, making them less awkward for users. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

##### **Other**

*   Fixed a performance issue ([[ref]]([ref])) identified in large-scale clusters when deleting thousands of pods simultaneously across hundreds of nodes, by actively removing containers of deleted pods, rather than waiting for periodic garbage collection and batching resulting pod API deletion requests. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Problems deleting local static pods have been resolved. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   CRI now only calls UpdateContainerResources when cpuset is set. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Containerd monitoring is now supported. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   deviceplugin has been extended to more gracefully handle the full device plugin lifecycle, including: ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   Kubelet now uses an explicit cm.GetDevicePluginResourceCapacity() function that makes it possible to more accurately determine what resources are inactive and return a more accurate view of available resources.
    *   Extends the device plugin checkpoint data to record registered resources so that we can finish resource removing devices even upon kubelet restarts.
    *   Passes sourcesReady from kubelet to the device plugin to avoid removing inactive pods during the grace period of kubelet restart.
    *   Extends the gpu_device_plugin e2e_node test to verify that scheduled pods can continue to run even after a device plugin deletion and kubelet restart.
*   The NodeController no longer supports kubelet 1.2. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Kubelet now provides more specific events via FailedSync when unable to sync a pod. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   You can now disable AppArmor by setting the AppArmor profile to unconfined. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   ImageGCManage now consumes ImageFS stats from StatsProvider rather than cadvisor. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Hyperkube now supports the support --experimental-dockershim kubelet flag. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Kubelet no longer removes default labels from Node API objects on startup ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The overlay2 container disk metrics for Docker and CRI-O now work properly. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Removed docker dependency during kubelet start up. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Added Windows support to the system verification check. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Kubelet no longer removes unregistered extended resource capacities from node status; cluster admins will have to manually remove extended resources exposed via device plugins when they the remove plugins themselves. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The stats summary network value now takes into account multiple network interfaces, and not just eth0. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Base images have been bumped to Debian Stretch (9). ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **OpenStack**

*   OpenStack Cinder support has been improved:
    *   Cinder version detection now works properly. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   The OpenStack cloud provider now supports Cinder v3 API. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Load balancing is now more flexible:
    *   The OpenStack LBaaS v2 Provider is now [configurable](https://kubernetes.io/docs/concepts/cluster-administration/cloud-providers/#openstack). ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   OpenStack Octavia v2 is now supported as a load balancer provider in addition to the existing support for the Neutron LBaaS V2 implementation. Neutron LBaaS V1 support has been removed. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   OpenStack security group support has been beefed up  ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor)):
    *   Kubernetes will now automatically determine the security group for the node
    *   Nodes can now belong to multiple security groups

### **Scheduling**

#### **Hardware Accelerators**

*   Add ExtendedResourceToleration admission controller. This facilitates creation of dedicated nodes with extended resources. If operators want to create dedicated nodes with extended resources (such as GPUs, FPGAs, and so on), they are expected to taint the node with extended resource name as the key. This admission controller, if enabled, automatically adds tolerations for such taints to pods requesting extended resources, so users don't have to manually add these tolerations. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

#### **Other**

*   Scheduler cache ignores updates to an assumed pod if updates are limited to pod annotations.  ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Issues with namespace deletion have been resolved. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor)) ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Pod preemption has been improved.
    *   Now takes PodDisruptionBudget into account. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   Nominated pods are taken into account during scheduling to avoid starvation of higher priority pods. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Fixed 'Schedulercache is corrupted' error in kube-scheduler ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The kube-scheduler command now supports a --config flag which is the location of a file containing a serialized scheduler configuration. Most other kube-scheduler flags are now deprecated. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   A new scheduling queue helps schedule the highest priority pending pod first. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   A Pod can now listen to the same port on multiple IP addresses.  ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Object count quotas supported on all standard resources using count/<resource>.<group> syntax ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Apply algorithm in scheduler by feature gates. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   A new priority function ResourceLimitsPriorityMap (disabled by default and behind alpha feature gate and not part of the scheduler's default priority functions list) that assigns a lowest possible score of 1 to a node that satisfies one or both of input pod's cpu and memory limits, mainly to break ties between nodes with same scores. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Kubelet evictions now take pod priority into account ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   PodTolerationRestriction admisson plugin: if namespace level tolerations are empty, now they override cluster level tolerations. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

### **Storage**

*   [stable] `PersistentVolume` and `PersistentVolumeClaim` objects must now have a capacity greater than zero.
*   [stable] Mutation of `PersistentVolumeSource` after creation is no longer allowed
*   [alpha] Deletion of `PersistentVolumeClaim` objects that are in use by a pod no longer permitted (if alpha feature is enabled).
*   [alpha] Container Storage Interface
    *   New CSIVolumeSource enables Kubernetes to use external CSI drivers to provision, attach, and mount volumes.
*   [alpha] Raw block volumes
    *   Support for surfacing volumes as raw block devices added to Kubernetes storage system.
    *   Only Fibre Channel volume plugin supports exposes this functionality, in this release.
*   [alpha] Volume resizing
    *   Added file system resizing for the following volume plugins: GCE PD, Ceph RBD, AWS EBS, OpenStack Cinder
*   [alpha] Topology Aware Volume Scheduling
    *   Improved volume scheduling for Local PersistentVolumes, by allowing the scheduler to make PersistentVolume binding decisions while respecting the Pod's scheduling requirements.
    *   Dynamic provisioning is not supported with this feature yet.
*   [alpha] Containerized mount utilities
    *   Allow mount utilities, used to mount volumes, to run inside a container instead of on the host.
*   Bug Fixes
    *   ScaleIO volume plugin is no longer dependent on the drv_cfg binary, so a Kubernetes cluster can easily run a containerized kubelet. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   AWS EBS Volumes are detached from stopped AWS nodes. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   AWS EBS volumes are detached if attached to a different node than expected. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   PV Recycle now works in environments that use architectures other than x86. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   Pod Security Policy can now manage access to specific FlexVolume drivers.([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   To prevent unauthorized access to CHAP Secrets, you can now set the secretNamespace storage class parameters for the following volume types:
        *   ScaleIO; StoragePool and ProtectionDomain attributes no longer default to the value default.  ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
        *   RBD Persistent Volume Sources ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
        *   iSCSI Persistent Volume Sources ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   In GCE multizonal clusters, `PersistentVolume` objects will no longer be dynamically provisioned in zones without nodes. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   Multi Attach PVC errors and events are now more useful and less noisy. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   The compute-rw scope has been removed from GCE nodes ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   Updated vSphere cloud provider to support k8s cluster spread across multiple vCenters ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   vSphere: Fix disk is not getting detached when PV is provisioned on clustered datastore. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   If a non-absolute mountPath is passed to the kubelet, it must now be prefixed with the appropriate root path. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))

## External Dependencies

*   The supported etcd server version is **3.1.10**, as compared to 3.0.17 in v1.8 ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The validated docker versions are the same as for v1.8: **1.11.2 to 1.13.1 and 17.03.x**
*   The Go version was upgraded from go1.8.3 to **go1.9.2** ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   The minimum supported go version bumps to 1.9.1. ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
    *   Kubernetes has been upgraded to go1.9.2 ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   CNI was upgraded to **v0.6.0** ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   The dashboard add-on has been updated to [v1.8.0]([ref]). ([[ref]]([ref]), a contributor)
*   Heapster has been updated to [v1.5.0]([ref]). ([[ref]]([ref]), a contributor)
*   Cluster Autoscaler has been updated to [v1.1.0]([ref]). ([[ref]]([ref]), a contributor)
*   Update kube-dns 1.14.7 ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
*   Update influxdb to v1.3.3 and grafana to v4.4.3 ([[ref]]([ref]),[ a contributor](https://code.example.com/contributor))
- [v1.9.0-beta.2](#v190-beta2)
- [v1.9.0-beta.1](#v190-beta1)
- [v1.9.0-alpha.3](#v190-alpha3)
- [v1.9.0-alpha.2](#v190-alpha2)
- [v1.9.0-alpha.1](#v190-alpha1)



# v1.9.0-beta.2

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.0-beta.2


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes.tar.gz) | `e5c88addf6aca01635f283021a72e05be99daf3e87fd3cda92477d0ed63c2d11`
[kubernetes-src.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-src.tar.gz) | `2419a0ef3681460b64eefc083d07377786b308f6cc62d0618a5c74dfb4729b03`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-client-darwin-386.tar.gz) | `68d971576c3e9a16fb736f06c07ce53b8371fc67c2f37fb60e9f3a366cd37a80`
[kubernetes-client-darwin-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-client-darwin-amd64.tar.gz) | `36251b7b6043adb79706ac115181aa7ecf365ced9198a4c192f1fbc2817d030c`
[kubernetes-client-linux-386.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-client-linux-386.tar.gz) | `585a3dd6a3440988bce3f83ea14fb9a0a18011bc62e28959301861faa06d6da9`
[kubernetes-client-linux-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-client-linux-amd64.tar.gz) | `169769d6030d8c1d9d9bc01408b62ea3275d4632a7de85392fc95a48feeba522`
[kubernetes-client-linux-arm64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-client-linux-arm64.tar.gz) | `7841c2af49be9ae04cda305165b172021c0e72d809c2271d05061330c220256b`
[kubernetes-client-linux-arm.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-client-linux-arm.tar.gz) | `9ab32843cec68b036de83f54a68c2273a913be5180dc20b5cf1e084b314a9a2d`
[kubernetes-client-linux-ppc64le.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-client-linux-ppc64le.tar.gz) | `5a2bb39b78ef381382f9b8aac17d5dbcbef08a80ad3518ff2cf6c65bd7a6d07d`
[kubernetes-client-linux-s390x.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-client-linux-s390x.tar.gz) | `ddf4b3780f5879b9fb9115353cc26234cfc3a6db63a3cd39122340189a4bf0ca`
[kubernetes-client-windows-386.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-client-windows-386.tar.gz) | `5960a0a50c92a788e90eca9d85a1d12ff1d41264816b55b3a1a28ffd3f6acf93`
[kubernetes-client-windows-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-client-windows-amd64.tar.gz) | `d85778ace9bf25f5d3626aef3a9419a2c4aaa3847d5e0c2bf34d4dd8ae6b5205`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-server-linux-amd64.tar.gz) | `43e16b3d79c2805d712fd61ed6fd110d9db09a60d39584ef78c24821eb32b77a`
[kubernetes-server-linux-arm64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-server-linux-arm64.tar.gz) | `8580e454e6c467a30687ff5c85248919b3c0d2d0114e28cb3bf64d2e8998ff00`
[kubernetes-server-linux-arm.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-server-linux-arm.tar.gz) | `d2e767be85ebf7c6c537c8e796e8fe0ce8a3f2ca526984490646acd30bf5e6fc`
[kubernetes-server-linux-ppc64le.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-server-linux-ppc64le.tar.gz) | `81dd9072e805c181b4db2dfd00fe2bdb43c00da9e07b50285bce703bfd0d75ba`
[kubernetes-server-linux-s390x.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-server-linux-s390x.tar.gz) | `f432c816c755d05e62cb5d5e8ac08dcb60d0df6d5121e1adaf42a32de65d6174`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-node-linux-amd64.tar.gz) | `2bf2268735ca4ecbdca1a692b25329d6d9d4805963cbe0cfcbb92fc725c42481`
[kubernetes-node-linux-arm64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-node-linux-arm64.tar.gz) | `3bb4a695fd2e4fca1c77283c1ad6c2914d12b33d9c5f64ac9c630a42d5e30ab2`
[kubernetes-node-linux-arm.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-node-linux-arm.tar.gz) | `331c1efadf99dcb634c8da301349e3be63d27a5c5f06cc124b59fcc8b8a91cb0`
[kubernetes-node-linux-ppc64le.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-node-linux-ppc64le.tar.gz) | `ab036fdb64ed4702d7dbbadddf77af90de35f73aa13854bb5accf82acc95c7e6`
[kubernetes-node-linux-s390x.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-node-linux-s390x.tar.gz) | `8257af566f98325549de320d2167c1f56fd137b6225c70f6c1e34507ba124a1f`
[kubernetes-node-windows-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-beta.2/kubernetes-node-windows-amd64.tar.gz) | `4146fcb5bb6bf3e04641b27e4aa8501649178716fa16bd9bcb7f1fe3449db7f2`

## Changelog since v1.9.0-beta.1

### Other notable changes

* Add pvc as part of equivalence hash ([[ref]]([ref]), a contributor)
* Fix port number and default Stackdriver Metadata Agent in daemon set configuration. ([[ref]]([ref]), a contributor)
* Declare ipvs proxier beta ([[ref]]([ref]), a contributor)
* Enable admissionregistration.k8s.io/v1beta1 by default in kube-apiserver. ([[ref]]([ref]), a contributor)
* Support autoprobing floating-network-id for openstack cloud provider ([[ref]]([ref]), a contributor)
* Audit webhook batching parameters are now configurable via command-line flags in the apiserver. ([[ref]]([ref]), a contributor)
* Update kubectl to the stable version ([[ref]]([ref]), a contributor)
* [scheduler] Fix issue new pod with affinity stuck at `creating` because node had been deleted but its pod still exists. ([[ref]]([ref]), a contributor)
* Updated Dashboard add-on to version 1.8.0: The Dashboard add-on now deploys with https enabled. The Dashboard can be accessed via kubectl proxy at http://localhost:8001/api/v1/namespaces/kube-system/services/https:kubernetes-dashboard:/proxy/. The /ui redirect is deprecated and will be removed in 1.10. ([[ref]]([ref]), a contributor)
* AWS: Detect EBS volumes mounted via NVME and mount them ([[ref]]([ref]), a contributor)
* fix CreateVolume func: use search mode instead ([[ref]]([ref]), a contributor)
* kubelet: fix bug where `runAsUser: MustRunAsNonRoot` strategy didn't reject a pod with a non-numeric `USER`. ([[ref]]([ref]), a contributor)
* kube-proxy addon tolerates all NoExecute and NoSchedule taints by default. ([[ref]]([ref]), a contributor)
* Do not do file system resize on read-only mounts ([[ref]]([ref]), a contributor)
* Mark v1beta1 NetworkPolicy types as deprecated ([[ref]]([ref]), a contributor)
* Fix problem with /bin/bash ending up linked to dash  ([[ref]]([ref]), a contributor)
* Modifying etcd recovery steps for the case of failed upgrade ([[ref]]([ref]), a contributor)



# v1.9.0-beta.1

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.0-beta.1


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes.tar.gz) | `ffdcf0f7cd972340bc666395d759fc18573a32775d38ed3f4fd99d4369e856e4`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-src.tar.gz) | `09bee9a955987d53c7a65d2f1a3129854ca3a34f9fb38218f0c58f5bd603494a`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-client-darwin-386.tar.gz) | `9d54db976ca7a12e9208e5595b552b094e0cc532b49ba6e919d776e52e56f4a8`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-client-darwin-amd64.tar.gz) | `0a22af2c6c84ff8b3022c0ecebf4ba3021048fceddf7375c87c13a83488ffe2c`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-client-linux-386.tar.gz) | `84bb638c8e61d7a7b415d49d76d166f3924052338c454d1ae57ae36eb37445c6`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-client-linux-amd64.tar.gz) | `08b56240288d17f147485e79c5f6594391c5b46e26450d64e7510f65db1f9a79`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-client-linux-arm64.tar.gz) | `7206573b131a8915d3bc14aa660fb44890ed79fdbd498bc8f9951c221aa12ea5`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-client-linux-arm.tar.gz) | `7ad21796b0e0a9d247beb41d6b3a3d0aaa822b85adae4c90533ba0ef94c05b2e`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-client-linux-ppc64le.tar.gz) | `2076328ca0958a96c8f551b91a393aa2d6fc24bef92991a1a4d9fc8df52519a7`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-client-linux-s390x.tar.gz) | `17ac0aba9a4e2003cb3d06bd631032b760d1a2d521c60a25dc26687aadb5ba14`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-client-windows-386.tar.gz) | `3a2bebd4adb6e1bf2b30a8cedb7ec212fc43c4b02e26a0a60c3429e478a86073`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-client-windows-amd64.tar.gz) | `fcc852e97f0e64d1025344aefd042ceff05227bfded80142bfa99927de1a5f0e`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-server-linux-amd64.tar.gz) | `7ed2a789b86f258f1739cb165276150512a171a715da9372aeff000e946548fd`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-server-linux-arm64.tar.gz) | `e4e04a33698ac665a3e61fd8d60d4010fec6b0e3b0627dee9a965c2c2a510e3a`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-server-linux-arm.tar.gz) | `befce41457fc15c8fadf37ee5bf80b83405279c60665cfb9ecfc9f61fcd549c7`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-server-linux-ppc64le.tar.gz) | `e59e4fb84d6b890e9c6cb216ebb20546212e6c14feb077d9d0761c88e2685f4c`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-server-linux-s390x.tar.gz) | `0aa47d01907ea78b9a1a8001536d5091fca93409b81bac6eb3e90a4dff6c3faa`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-node-linux-amd64.tar.gz) | `107bfaf72b8b6d3b5c163e61ed169c89288958750636c16bc3d781cf94bf5f4c`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-node-linux-arm64.tar.gz) | `6bc58e913a2467548664ece743617a1e595f6223100a1bad27e9a90bdf2e2927`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-node-linux-arm.tar.gz) | `d4ff8f37d7c95f7ca3aca30fa3c191f2cc5e48f0159ac6a5395ec09092574baa`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-node-linux-ppc64le.tar.gz) | `a88d65343ccb515c4eaab11352e69afee4a19c7fa345b08aaffa854b225cf305`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-node-linux-s390x.tar.gz) | `16d6a67d18273460cab4c293a5b130d4827f41ee4bf5b79b07c60ef517f580cd`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.0-beta.1/kubernetes-node-windows-amd64.tar.gz) | `f086659462b6dcdd78abdf13bed339dd67c1111931bae962044aa4ae2396921d`

## Changelog since v1.9.0-alpha.3

### Action Required

* Adds alpha support for volume scheduling, which allows the scheduler to make PersistentVolume binding decisions while respecting the Pod's scheduling requirements.  Dynamic provisioning is not supported with this feature yet. ([[ref]]([ref]), a contributor)
    * Action required for existing users of the LocalPersistentVolumes alpha feature:
        * The VolumeScheduling feature gate also has to be enabled on kube-scheduler and kube-controller-manager.
        * The NoVolumeNodeConflict predicate has been removed.  For non-default schedulers, update your scheduler policy.
        * The CheckVolumeBinding predicate has to be enabled in non-default schedulers.
* Action required: ([[ref]]([ref]), a contributor)
    * The `admission/v1alpha1` API has graduated to `v1beta1`. Please delete your existing webhooks before upgrading the cluster, and update your admission webhooks to use the latest API, because the API has backwards incompatible changes.
    * The webhook registration related part of the `admissionregistration` API has graduated to `v1beta1`. Please delete your existing configurations before upgrading the cluster, and update your configuration file to use the latest API.
* [action required] kubeadm join: Error out if CA pinning isn't used or opted out of ([[ref]]([ref]), a contributor)
        * kubeadm now requires the user to specify either the `--discovery-token-ca-cert-hash` flag or the `--discovery-token-unsafe-skip-ca-verification` flag.

### Other notable changes

* A new priority function `ResourceLimitsPriorityMap` (disabled by default and behind alpha feature gate and not part of the scheduler's default priority functions list) that assigns a lowest possible score of 1 to a node that satisfies one or both of input pod's cpu and memory limits, mainly to break ties between nodes with same scores. ([[ref]]([ref]), a contributor)
* AWS: Fix detaching volume from stopped nodes. ([[ref]]([ref]), a contributor)
* Fix stats summary network value when multiple network interfaces are available. ([[ref]]([ref]), a contributor)
* Fix a typo in prometheus-to-sd configuration, that drops some stackdriver metrics. ([[ref]]([ref]), a contributor)
* Fixes server name verification of aggregated API servers and webhook admission endpoints ([[ref]]([ref]), a contributor)
* OpenStack cloud provider supports Cinder v3 API. ([[ref]]([ref]), a contributor)
* kube-up: Add optional addon CoreDNS.  ([[ref]]([ref]), a contributor)
    * Install CoreDNS instead of kube-dns by setting CLUSTER_DNS_CORE_DNS value to 'true'.
* kubeadm health checks can also be skipped with `--ignore-checks-errors` ([[ref]]([ref]), a contributor)
* Adds kubeadm support for using ComponentConfig for the kube-proxy ([[ref]]([ref]), a contributor)
* Pod Security Policy can now manage access to specific FlexVolume drivers ([[ref]]([ref]), a contributor)
* PVC Finalizing Controller is introduced in order to prevent deletion of a PVC that is being used by a pod. ([[ref]]([ref]), a contributor)
* Kubelet can provide full summary api support except container log stats for CRI container runtime now. ([[ref]]([ref]), a contributor)
* Add support for resizing EBS disks ([[ref]]([ref]), a contributor)
* Add PodDisruptionBudget support during pod preemption ([[ref]]([ref]), a contributor)
* Fix CRI localhost seccomp path in format localhost//profileRoot/profileName. ([[ref]]([ref]), a contributor)
* kubeadm: Add CoreDNS support for kubeadm "upgrade" and "alpha phases addons". ([[ref]]([ref]), a contributor)
* The default garbage collection policy for Deployment, DaemonSet, StatefulSet, and ReplicaSet has changed from OrphanDependents to DeleteDependents when the deletion is requested through an `apps/v1` endpoint. Clients using older endpoints will be unaffected. This change is only at the REST API level and is independent of the default behavior of particular clients (e.g. this does not affect the default for the kubectl `--cascade` flag). ([[ref]]([ref]), a contributor)
    * If you upgrade your client-go libs and use the `AppsV1()` interface, please note that the default garbage collection behavior is changed.
* Add resize support for ceph RBD ([[ref]]([ref]), a contributor)
* Expose single annotation/label via downward API ([[ref]]([ref]), a contributor)
* kubeadm: added `--print-join-command` flag for `kubeadm token create`. ([[ref]]([ref]), a contributor)
* Implement kubelet side file system resizing. Also implement GCE PD resizing ([[ref]]([ref]), a contributor)
* Improved PodSecurityPolicy admission latency, but validation errors are no longer limited to only errors from authorized policies. ([[ref]]([ref]), a contributor)
* Add containerd monitoring support ([[ref]]([ref]), a contributor)
* Add pod-level CPU and memory stats from pod cgroup information ([[ref]]([ref]), a contributor)
* kubectl apply use openapi to calculate diff be default. It will fall back to use baked-in types when openapi is not available. ([[ref]]([ref]), a contributor)
* It is now possible to override the healthcheck parameters for AWS ELBs via annotations on the corresponding service. The new annotations are `healthy-threshold`, `unhealthy-threshold`, `timeout`, `interval` (all prefixed with `service.beta.kubernetes.io/aws-load-balancer-healthcheck-`) ([[ref]]([ref]), a contributor)
* Adding etcd version display to kubeadm upgrade plan subcommand ([[ref]]([ref]), a contributor)
* [fluentd-gcp addon] Fixes fluentd deployment on GCP when custom resources are set. ([[ref]]([ref]), a contributor)
* [fluentd-elasticsearch addon] Elasticsearch and Kibana are updated to version 5.6.4 ([[ref]]([ref]), a contributor)
* install ipset in debian-iptables docker image ([[ref]]([ref]), a contributor)
* Add cleanup-ipvs flag for kube-proxy  ([[ref]]([ref]), a contributor)
* Remove opaque integer resources (OIR) support (deprecated in v1.8.) ([[ref]]([ref]), a contributor)
* Implement volume resize for cinder ([[ref]]([ref]), a contributor)
* Block volumes Support: FC plugin update ([[ref]]([ref]), a contributor)
* kube-apiserver: fixed --oidc-username-prefix and --oidc-group-prefix flags which previously weren't correctly enabled ([[ref]]([ref]), a contributor)
* New kubeadm flag `--ignore-preflight-errors` that enables to decrease severity of each individual error to warning. ([[ref]]([ref]), a contributor)
    * Old flag `--skip-preflight-checks` is marked as deprecated and acts as `--ignore-preflight-errors=all`
* Block volumes Support: CRI, volumemanager and operationexecutor changes ([[ref]]([ref]), a contributor)
* StatefulSet controller will create a label for each Pod in a StatefulSet. The label is named statefulset.kubernetes.io/pod-name and it is equal to the name of the Pod. This allows users to create a Service per Pod to expose a connection to individual Pods. ([[ref]]([ref]), a contributor)
* Initial basic bootstrap-checkpoint support ([[ref]]([ref]), a contributor)
* Add DNSConfig field to PodSpec and support "None" mode for DNSPolicy (Alpha). ([[ref]]([ref]), a contributor)
* Add pod-level local ephemeral storage metric in Summary API. Pod-level ephemeral storage reports the total filesystem usage for the containers and emptyDir volumes in the measured Pod. ([[ref]]([ref]), a contributor)
* Kubernetes update Azure nsg rules based on not just difference in Name, but also in Protocol, SourcePortRange, DestinationPortRange, SourceAddressPrefix, DestinationAddressPrefix, Access, and Direction. ([[ref]]([ref]), a contributor)
* Add support to take nominated pods into account during scheduling to avoid starvation of higher priority pods. ([[ref]]([ref]), a contributor)
* Add Amazon NLB support - Fixes [[ref]]([ref]) ([[ref]]([ref]), a contributor)
* Extends deviceplugin to gracefully handle full device plugin lifecycle. ([[ref]]([ref]), a contributor)
* A new field is added to CRI container log format to support splitting a long log line into multiple lines. ([[ref]]([ref]), a contributor)
* [advanced audit]add a policy wide omitStage ([[ref]]([ref]), a contributor)
* Fix a bug in GCE multizonal clusters where PersistentVolumes were sometimes created in zones without nodes. ([[ref]]([ref]), a contributor)
* With this change ([[ref]]([ref]), a contributor)
    *  - User should be able to create k8s cluster which spans across multiple ESXi clusters, datacenters or even vCenters.
    *  - vSphere cloud provider (VCP) uses OS hostname and not vSphere Inventory VM Name.
    *    That means, now  VCP can handle cases where user changes VM inventory name.
    * - VCP can handle cases where VM migrates to other ESXi cluster or datacenter or vCenter.
    * The only requirement is the shared storage. VCP needs shared storage on all Node VMs.
* The RBAC bootstrapping policy now allows authenticated users to create selfsubjectrulesreviews. ([[ref]]([ref]), a contributor)
* Defaulting of controller-manager options for --cluster-signing-cert-file and --cluster-signing-key-file is deprecated and will be removed in a later release. ([[ref]]([ref]), a contributor)
* Add ExtendedResourceToleration admission controller. This facilitates creation of dedicated nodes with extended resources. If operators want to create dedicated nodes with extended resources (like GPUs, FPGAs etc.), they are expected to taint the node with extended resource name as the key. This admission controller, if enabled, automatically adds tolerations for such taints to pods requesting extended resources, so users don't have to manually add these tolerations.  ([[ref]]([ref]), a contributor)
* Move unreachable taint key out of alpha.  ([[ref]]([ref]), a contributor)
    * Please note the existing pods with the alpha toleration should be updated by user himself to tolerate the GA taint.
* add GRS, RAGRS storage account type support for azure disk ([[ref]]([ref]), a contributor)
* Upgrading the kubernetes-master units now results in staged upgrades just like the kubernetes-worker nodes. Use the upgrade action in order to continue the upgrade process on each unit such as `juju run-action kubernetes-master/0 upgrade` ([[ref]]([ref]), a contributor)
* Using ipset doing SNAT and packet filtering in IPVS kube-proxy ([[ref]]([ref]), a contributor)
* Add a new scheduling queue that helps schedule the highest priority pending pod first. ([[ref]]([ref]), a contributor)
* Adds to **kubeadm upgrade apply**, a new **--etcd-upgrade** keyword. When this keyword is specified, etcd's static pod gets upgraded to the etcd version officially recommended for a target kubernetes release. ([[ref]]([ref]), a contributor)
* Adding vishh as an reviewer/approver for hack directory ([[ref]]([ref]), a contributor)
* The `GenericAdmissionWebhook` is renamed as `ValidatingAdmissionWebhook`. Please update you apiserver configuration file to use the new name to pass to the apiserver's `--admission-control` flag. ([[ref]]([ref]), a contributor)
* iSCSI Persistent Volume Sources can now reference CHAP Secrets in namespaces other than the namespace of the bound Persistent Volume Claim ([[ref]]([ref]), a contributor)
* Bugfix: master startup script on GCP no longer fails randomly due to concurrent iptables invocations. ([[ref]]([ref]), a contributor)
* fix azure disk storage account init issue ([[ref]]([ref]), a contributor)
* Allow code-generator tags in the 2nd closest comment block and directly above a statement. ([[ref]]([ref]), a contributor)
* Ensure additional resource tags are set/updated AWS load balancers ([[ref]]([ref]), a contributor)
* `kubectl get` will now use OpenAPI schema extensions by default to select columns for custom types. ([[ref]]([ref]), a contributor)
* AWS: Apply taint to a node if volumes being attached to it are stuck in attaching state ([[ref]]([ref]), a contributor)
* Kubeadm now supports for Kubelet Dynamic Configuration. ([[ref]]([ref]), a contributor)
* Added mutation supports to admission webhooks. ([[ref]]([ref]), a contributor)
* Upgrade to go1.9.2 ([[ref]]([ref]), a contributor)
* If a non-absolute mountPath is passed to the kubelet, prefix it with the appropriate root path. ([[ref]]([ref]), a contributor)
* action-required: please update your admission webhook to use the latest [Admission API](https://github.com/kubernetes/api/tree/master/admission). ([[ref]]([ref]), a contributor)
    * `admission/v1alpha1#AdmissionReview` now contains `AdmissionRequest` and `AdmissionResponse`. `AdmissionResponse` includes a `Patch` field to allow mutating webhooks to send json patch to the apiserver.
* support mount options in azure file ([[ref]]([ref]), a contributor)
* Support AWS ECR credentials in China ([[ref]]([ref]), a contributor)
* The EvictionHard, EvictionSoft, EvictionSoftGracePeriod, EvictionMinimumReclaim, SystemReserved, and KubeReserved fields in the KubeletConfiguration object (kubeletconfig/v1alpha1) are now of type map[string]string, which facilitates writing JSON and YAML files. ([[ref]]([ref]), a contributor)
* Added service annotation for AWS ELB SSL policy ([[ref]]([ref]), a contributor)
* Implement correction mechanism for dangling volumes attached for deleted pods ([[ref]]([ref]), a contributor)
* Promote validation for custom resources defined through CRD to beta ([[ref]]([ref]), a contributor)
* Octavia v2 now supported as a LB provider ([[ref]]([ref]), a contributor)
* Kubelet now exposes metrics for NVIDIA GPUs attached to the containers. ([[ref]]([ref]), a contributor)
* Addon manager supports HA masters. ([[ref]]([ref]), a contributor)
* Fix kubeadm reset crictl command ([[ref]]([ref]), a contributor)
* Fix code-generators to produce correct code when GroupName, PackageName and/or GoName differ. ([[ref]]([ref]), a contributor)
* Fixes bad conversion in host port chain name generating func which leads to some unreachable host ports. ([[ref]]([ref]), a contributor)
* Relative paths in the Kubelet's local config files (--init-config-dir) will be resolved relative to the location of the containing files. ([[ref]]([ref]), a contributor)
* kubeadm: Fix a bug on some OSes where the kubelet tried to mount a volume path that is non-existent and on a read-only filesystem  ([[ref]]([ref]), a contributor)
* add hostIP and protocol to the original hostport predicates procedure in scheduler. ([[ref]]([ref]), a contributor)



# v1.9.0-alpha.3

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.0-alpha.3


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes.tar.gz) | `dce2a70ca51fb4f8979645330f36c346b9c02be0501708380ae50956485a53a4`
[kubernetes-src.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-src.tar.gz) | `4a8c8eaf32c83968e18f75888ae0d432210262090893cad0a105eebab82b0302`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-client-darwin-386.tar.gz) | `354d6c8d65e4248c3393a3789e9394b8c31c63da4c42f3da60c7b8bc4713ad51`
[kubernetes-client-darwin-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-client-darwin-amd64.tar.gz) | `98c53e4108276535218f4c89c58974121cc28308cecf5bca676f68fa083a62c5`
[kubernetes-client-linux-386.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-client-linux-386.tar.gz) | `c0dc219073dcae6fb654f33ca6d83faf5f37a2dcba3cc86b32ea5f9e18054faa`
[kubernetes-client-linux-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-client-linux-amd64.tar.gz) | `df68fc512d173d1914f7863303cc0a4335439eb76000fa5a6134d5c454f4ef31`
[kubernetes-client-linux-arm64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-client-linux-arm64.tar.gz) | `edbf086c5446a7b48bbf5ac0e65dacf472e7e2eb7ac434ffb4835b0c643363a4`
[kubernetes-client-linux-arm.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-client-linux-arm.tar.gz) | `138b02e0e96e9e30772e814d2650b40594e9f190442c9b31af5dcf4bd3c29fb2`
[kubernetes-client-linux-ppc64le.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-client-linux-ppc64le.tar.gz) | `8edb568048f64052e9ab3e2f0d9d9fee3a5c90667d00669d815c07cc1986eb03`
[kubernetes-client-linux-s390x.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-client-linux-s390x.tar.gz) | `9f0f0464041e85221cb65ab5908f7295d7237acdb6a39abff062e40be0a53b4c`
[kubernetes-client-windows-386.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-client-windows-386.tar.gz) | `a9d4b6014c2856b0602b7124dad41f2f932cccea7f48ba57583352f0fbf2710f`
[kubernetes-client-windows-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-client-windows-amd64.tar.gz) | `16827a05b0538ab8ef6e47b173dc5ad1c4398070324b0d2fc0510ad1efe66567`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-server-linux-amd64.tar.gz) | `e2aad29fff3cc3a98c642d8bc021a6caa42b4143696ca9d42a1ae3f7e803e777`
[kubernetes-server-linux-arm64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-server-linux-arm64.tar.gz) | `a7e2370d29086dadcb59fc4c3f6e88610ef72ff168577cc1854b4e9c221cad8a`
[kubernetes-server-linux-arm.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-server-linux-arm.tar.gz) | `b8da04e06946b221b2ac4f6ebc8e0900cf8e750f0ca5d2e213984644048d1903`
[kubernetes-server-linux-ppc64le.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-server-linux-ppc64le.tar.gz) | `539db8044dcacc154fff92029d7c18ac9a68de426477cabcd52e01053e8de6e6`
[kubernetes-server-linux-s390x.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-server-linux-s390x.tar.gz) | `d793be99d39f1f7b55d381f656b059e4cd78418a6c6bcc77c2c026db82e98769`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-node-linux-amd64.tar.gz) | `22dae55dd97026eae31562fde6d8459f1594b050313ef294e009144aa8c27a8e`
[kubernetes-node-linux-arm64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-node-linux-arm64.tar.gz) | `8d9bd9307cd5463b2e13717c862e171e20a1ba29a91d86fa3918a460006c823b`
[kubernetes-node-linux-arm.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-node-linux-arm.tar.gz) | `c696f882b4a95b13c8cf3c2e05695decb81407359911fba169a308165b06be55`
[kubernetes-node-linux-ppc64le.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-node-linux-ppc64le.tar.gz) | `611a0e04b1014263e66be91ef108a4a56291cae1438da562b157d04dfe84fd1a`
[kubernetes-node-linux-s390x.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-node-linux-s390x.tar.gz) | `61b619e3af7fcb836072c4b855978d7d76d6256aa99b9378488f063494518a0e`
[kubernetes-node-windows-amd64.tar.gz](https://storage.googleapis.com/kubernetes-release-dashpole/release/v1.9.0-alpha.3/kubernetes-node-windows-amd64.tar.gz) | `c274258e4379f0b50b2023f659bc982a82783c3de3ae07ef2759159300175a8a`

## Changelog since v1.9.0-alpha.2

### Action Required

* action required: The `storage.k8s.io/v1beta1` API  and `volume.beta.kubernetes.io/storage-class` annotation are deprecated. They will be removed in a future release. Please use v1 API and field `v1.PersistentVolumeClaim.Spec.StorageClassName`/`v1.PersistentVolume.Spec.StorageClassName` instead. ([[ref]]([ref]), a contributor)
* action required: Deprecated flags `--portal-net` and `service-node-ports` of kube-apiserver are removed. ([[ref]]([ref]), a contributor)
* The `node.kubernetes.io/memory-pressure` taint now respects the configured whitelist.  If you need to use it, you'll have to add it to the whitelist. ([[ref]]([ref]), a contributor)

### Other notable changes

* hyperkube: add cloud-controller-manager ([[ref]]([ref]), a contributor)
* Metrics have been added for monitoring admission plugins, including the new dynamic (webhook-based) ones. ([[ref]]([ref]), a contributor)
* Addon manager supports HA masters. ([[ref]]([ref]), a contributor)
* - Add PodSecurityPolicies for cluster addons ([[ref]]([ref]), a contributor)
    * - Remove SSL cert HostPath volumes from heapster addons
* Add iptables rules to allow Pod traffic even when default iptables policy is to reject. ([[ref]]([ref]), a contributor)
* Validate positive capacity for PVs and PVCs. ([[ref]]([ref]), a contributor)
* Kubelet supports running mount utilities and final mount in a container instead running them on the host. ([[ref]]([ref]), a contributor)
* The PodSecurityPolicy annotation `kubernetes.io/psp` on pods is only set once on create. ([[ref]]([ref]), a contributor)
* The apiserver sends external versioned object to the admission webhooks now. Please update the webhooks to expect admissionReview.spec.object.raw to be serialized external versions of objects.  ([[ref]]([ref]), a contributor)
* RBAC ClusterRoles can now select other roles to aggregate ([[ref]]([ref]), a contributor)
* GCE nodes with NVIDIA GPUs attached now expose `nvidia.com/gpu` as a resource instead of `alpha.kubernetes.io/nvidia-gpu`. ([[ref]]([ref]), a contributor)
* Remove docker dependency during kubelet start up  ([[ref]]([ref]), a contributor)
* Fix session affinity issue with external load balancer traffic when ExternalTrafficPolicy=Local. ([[ref]]([ref]), a contributor)
* Add the concurrent service sync flag to the Cloud Controller Manager to allow changing the number of workers. (`--concurrent-service-syncs`) ([[ref]]([ref]), a contributor)
* move IsMissingVersion comments ([[ref]]([ref]), a contributor)
* The dynamic admission webhook now supports a URL in addition to a service reference, to accommodate out-of-cluster webhooks. ([[ref]]([ref]), a contributor)
* Correct wording of kubeadm upgrade response for missing ConfigMap. ([[ref]]([ref]), a contributor)
* add create priorityclass sub command ([[ref]]([ref]), a contributor)
* Added namespaceSelector to externalAdmissionWebhook configuration to allow applying webhooks only to objects in the namespaces that have matching labels. ([[ref]]([ref]), a contributor)
* Base images bumped to Debian Stretch (9) ([[ref]]([ref]), a contributor)
* [fluentd-elasticsearch addon] Elasticsearch service name can be overridden via env variable ELASTICSEARCH_SERVICE_NAME ([[ref]]([ref]), a contributor)
* Increase waiting time (120s) for docker startup in health-monitor.sh ([[ref]]([ref]), a contributor)
* not calculate new priority when user update other spec of a pod ([[ref]]([ref]), a contributor)
* kubectl create pdb will no longer set the min-available field by default.  ([[ref]]([ref]), a contributor)
* StatefulSet status now has support for conditions, making it consistent with other core controllers in v1  ([[ref]]([ref]), a contributor)
* kubeadm: use the CRI for preflights checks ([[ref]]([ref]), a contributor)
* kubeadm now produces error during preflight checks if swap is enabled. Users, who can setup kubelet to run in unsupported environment with enabled swap, will be able to skip that preflight check. ([[ref]]([ref]), a contributor)
* - kubeadm will produce error if kubelet too new for control plane ([[ref]]([ref]), a contributor)
* validate if default and defaultRequest match when creating LimitRange for GPU and hugepages. ([[ref]]([ref]), a contributor)
* Add extra-args configs to kubernetes-worker charm ([[ref]]([ref]), a contributor)
* Restored kube-proxy's support for 0 values for conntrack min, max, max per core, tcp close wait timeout, and tcp established timeout. ([[ref]]([ref]), a contributor)
* Audit policy files without apiVersion and kind are treated as invalid. ([[ref]]([ref]), a contributor)
* ReplicationController now shares its underlying controller implementation with ReplicaSet to reduce the maintenance burden going forward. However, they are still separate resources and there should be no externally visible effects from this change. ([[ref]]([ref]), a contributor)
* Add limitrange/resourcequota/downward_api  e2e tests for local ephemeral storage ([[ref]]([ref]), a contributor)
* Support copying "options" in resolv.conf into pod sandbox when dnsPolicy is Default ([[ref]]([ref]), a contributor)
* Fix support for configmap resource lock type in CCM ([[ref]]([ref]), a contributor)
* The minimum supported go version bumps to 1.9.1. ([[ref]]([ref]), a contributor)
* GCE: provide an option to disable docker's live-restore on COS/ubuntu ([[ref]]([ref]), a contributor)
* Azure NSG rules for services exposed via external load balancer  ([[ref]]([ref]), a contributor)
    * now limit the destination IP address to the relevant front end load
    * balancer IP.
* DaemonSet status now has a new field named "conditions", making it consistent with other workloads controllers. ([[ref]]([ref]), a contributor)
* kubeadm: Add an experimental mode to deploy CoreDNS instead of KubeDNS ([[ref]]([ref]), a contributor)
* Allow HPA to read custom metrics. ([[ref]]([ref]), a contributor)
* Fixed 'Schedulercache is corrupted' error in kube-scheduler ([[ref]]([ref]), a contributor)
* API discovery failures no longer crash the kube controller manager via the garbage collector. ([[ref]]([ref]), a contributor)
* The kube-scheduler command now supports a `--config` flag which is the location of a file containing a serialized scheduler configuration. Most other kube-scheduler flags are now deprecated. ([[ref]]([ref]), a contributor)
* add field selector for kubectl get ([[ref]]([ref]), a contributor)
* Removes Priority Admission Controller from kubeadm since it's alpha.  ([[ref]]([ref]), a contributor)
* Add support for the webhook authorizer to make a Deny decision that short-circuits the union authorizer and immediately returns Deny.  ([[ref]]([ref]), a contributor)
* kubeadm init: fix a bug that prevented the --token-ttl flag and tokenTTL configuration value from working as expected for infinite (0) values. ([[ref]]([ref]), a contributor)
* Add CRI log parsing library at pkg/kubelet/apis/cri/logs ([[ref]]([ref]), a contributor)
* Add extra-args configs for scheduler and controller-manager to kubernetes-master charm ([[ref]]([ref]), a contributor)
* Add masquerading rules by default to GCE/GKE ([[ref]]([ref]), a contributor)
* Upgraded Azure SDK to v11.1.1. ([[ref]]([ref]), a contributor)
* Disable the termination grace period for the calico/node add-on DaemonSet to reduce downtime during a rolling upgrade or deletion. ([[ref]]([ref]), a contributor)
* Google KMS integration was removed from in-tree in favor of a out-of-process extension point that will be used for all KMS providers. ([[ref]]([ref]), a contributor)
* kubeadm: reset: use crictl to reset containers ([[ref]]([ref]), a contributor)
* Check for available volume before attach/delete operation in EBS ([[ref]]([ref]), a contributor)
* DaemonSet, Deployment, ReplicaSet, and StatefulSet have been promoted to GA and are available in the apps/v1 group version. ([[ref]]([ref]), a contributor)
* In conversion-gen removed Kubernetes core API from default extra-peer-dirs. ([[ref]]([ref]), a contributor)
* Fix IPVS availability check ([[ref]]([ref]), a contributor)
* ScaleIO driver completely removes dependency on drv_cfg binary so a Kubernetes cluster can easily run a containerized kubelet. ([[ref]]([ref]), a contributor)
* Avoid unnecessary spam in kube-controller-manager log if --cluster-cidr is not specified and --allocate-node-cidrs is false. ([[ref]]([ref]), a contributor)
* It is now possible to set multiple manifest url headers via the Kubelet's --manifest-url-header flag. Multiple headers for the same key will be added in the order provided. The ManifestURLHeader field in KubeletConfiguration object (kubeletconfig/v1alpha1) is now a map[string][]string, which facilitates writing JSON and YAML files. ([[ref]]([ref]), a contributor)
* Add support for PodSecurityPolicy on GCE: `ENABLE_POD_SECURITY_POLICY=true` enables the admission controller, and installs policies for default addons. ([[ref]]([ref]), a contributor)
* In PodTolerationRestriction admisson plugin, if namespace level tolerations are empty, now they override cluster level tolerations.  ([[ref]]([ref]), a contributor)
* - Fix handling of IPv6 URLs in NO_PROXY. ([[ref]]([ref]), a contributor)
* Added extra_sans config option to kubeapi-load-balancer charm. This allows the user to specify extra SAN entries on the certificate generated for the load balancer. ([[ref]]([ref]), a contributor)
* set leveled logging (v=4) for 'updating container' message ([[ref]]([ref]), a contributor)
* Fix a bug where pod address is not removed from endpoints object while pod is in graceful termination. ([[ref]]([ref]), a contributor)
* kubeadm: Add support for adding a Windows node ([[ref]]([ref]), a contributor)



# v1.9.0-alpha.2

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.0-alpha.2


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes.tar.gz) | `9d548271e8475171114b3b68323ab3c0e024cf54e25debe4702ffafe3f1d0952`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-src.tar.gz) | `99901fa7f996ddf75ecab7fcd1d33a3faca38e9d1398daa2ae30c9b3ac6a71ce`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-client-darwin-386.tar.gz) | `5a5e1ce20db98d7f7f0c88957440ab6c7d4b4a4dfefcb31dcd1d6546e9db01d6`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-client-darwin-amd64.tar.gz) | `094481f8f650321f39ba79cd6348de5052db2bb3820f55a74cf5ce33d5c98701`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-client-linux-386.tar.gz) | `9a7d8e682a35772ba24bd3fa7a06fb153067b9387daa4db285e15dda75de757d`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-client-linux-amd64.tar.gz) | `3bb742ffed1a6a51cac01c16614873fea2864c2a4432057a15db90a9d7e40aed`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-client-linux-arm64.tar.gz) | `928936f06161e8a6f40196381d3e0dc215ca7e7dbc5f7fe6ebccd8d8268b8177`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-client-linux-arm.tar.gz) | `0a0fa24107f490db0ad57f33638b1aa9ba2baccb5f250caa75405d6612a3e10a`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-client-linux-ppc64le.tar.gz) | `a92f790d1a480318ea206d84d24d2c1d7e43c3683e60f22e7735b63ee73ccbb4`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-client-linux-s390x.tar.gz) | `1bfb7f056ad91fcbc50657fb9760310a0920c15a5770eaa74cf1a17b1725a232`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-client-windows-386.tar.gz) | `d1b0abbc9cd0376fa0d56096e42094db8a40485082b301723d05c8e78d8f4717`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-client-windows-amd64.tar.gz) | `69799ea8741caadac8949a120a455e08aba4d2babba6b63fba2ee9aaeb10c84b`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-server-linux-amd64.tar.gz) | `f3d9f67e94176aa65cffcc6557a7a251ec2384a3f89a81d3daedd8f8dd4c51a7`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-server-linux-arm64.tar.gz) | `3747b7e26d8bfba59c53b3f20d547e7e90cbb9356e513183ac27f901d7317630`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-server-linux-arm.tar.gz) | `397b7a49adf90735ceea54720dbf012c8566b34dadde911599bceefb507bc29a`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-server-linux-ppc64le.tar.gz) | `56f76ebb0788c4e23fc3ede36b52eb34b50b456bb5ff0cf7d78c383c04837565`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-server-linux-s390x.tar.gz) | `83d961657a50513db82bf421854c567206ccd34240eb8a017167cb98bdb6d38f`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-node-linux-amd64.tar.gz) | `1bb0f5ac920e27b4e51260a80fbfaa013ed7d446d58cd1f9d5f73af4d9517edf`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-node-linux-arm64.tar.gz) | `47635b9097fc6e3d9b1f1f2c3bd1558d144b1a26d1bf03cfc2e97a3c6db4c439`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-node-linux-arm.tar.gz) | `212117f1d027c79d50e7c7388951da40b440943748691ba82a3f9f6af75b3ed0`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-node-linux-ppc64le.tar.gz) | `f2b1d086d07bf2f807dbf02e1f0cd7f6528e57c55be9dadfcecde73e73980068`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-node-linux-s390x.tar.gz) | `ba6803a5c065b06cf43d1db674319008f15d4bc45900299d0b90105002af245e`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.2/kubernetes-node-windows-amd64.tar.gz) | `6d928e3bdba87db3b9198e02f84696f7345b4b78d07ff4ea048d47691c67b212`

## Changelog since v1.8.0

### Action Required

* PodSecurityPolicy: Fixes a compatibility issue that caused policies that previously allowed privileged pods to start forbidding them, due to an incorrect default value for `allowPrivilegeEscalation`. PodSecurityPolicy objects defined using a 1.8.0 client or server that intended to set `allowPrivilegeEscalation` to `false` must be reapplied after upgrading to 1.8.1. ([[ref]]([ref]), a contributor)
* RBAC objects are now stored in etcd in v1 format. After completing an upgrade to 1.9, RBAC objects (Roles, RoleBindings, ClusterRoles, ClusterRoleBindings) should be migrated to ensure all persisted objects are written in `v1` format, prior to `v1alpha1` support being removed in a future release. ([[ref]]([ref]), a contributor)

### Other notable changes

* Log error of failed healthz check ([[ref]]([ref]), a contributor)
* fix azure file mount limit issue on windows due to using drive letter ([[ref]]([ref]), a contributor)
* Update AWS SDK to 1.12.7 ([[ref]]([ref]), a contributor)
* The `kubernetes.io/created-by` annotation is no longer added to controller-created objects. Use the  `metadata.ownerReferences` item that has `controller` set to `true` to determine which controller, if any, owns an object. ([[ref]]([ref]), a contributor)
* Fix overlay2 container disk metrics for Docker and CRI-O ([[ref]]([ref]), a contributor)
* Fix iptables FORWARD policy for Docker 1.13 in kubernetes-worker charm ([[ref]]([ref]), a contributor)
* Fix `kubeadm upgrade plan` for offline operation: ignore errors when trying to fetch latest versions from dl.k8s.io ([[ref]]([ref]), a contributor)
* fluentd now supports CRI log format. ([[ref]]([ref]), a contributor)
* Validate that PersistentVolumeSource is not changed during PV Update ([[ref]]([ref]), a contributor)
* If you are using the cloud provider API to determine the external host address of the apiserver, set --external-hostname explicitly instead. The cloud provider detection has been deprecated and will be removed in the future ([[ref]]([ref]), a contributor)
* Fixes discovery information for scale subresources in the apps API group ([[ref]]([ref]), a contributor)
* Optimize Repeated registration of AlgorithmProvider when ApplyFeatureGates ([[ref]]([ref]), a contributor)
* `kubectl get` will by default fetch large lists of resources in chunks of up to 500 items rather than requesting all resources up front from the server. This reduces the perceived latency of managing large clusters since the server returns the first set of results to the client much more quickly.  A new flag `--chunk-size=SIZE` may be used to alter the number of items or disable this feature when `0` is passed.  This is a beta feature. ([[ref]]([ref]), a contributor)
* Add a new feature gate for enabling an alpha annotation which, if present, excludes the annotated node from being added to a service load balancers. ([[ref]]([ref]), a contributor)
* Implement graceful shutdown of the kube-apiserver by waiting for open connections to finish before exiting. Moreover, the audit backend will stop dropping events on shutdown. ([[ref]]([ref]), a contributor)
* fix warning messages due to GetMountRefs func not implemented in windows ([[ref]]([ref]), a contributor)
* Object count quotas supported on all standard resources using `count/<resource>.<group>` syntax ([[ref]]([ref]), a contributor)
* Add openssh-client back into the hyperkube image. This allows the gitRepo volume plugin to work properly. ([[ref]]([ref]), a contributor)
* Bump version of all prometheus-to-sd images to v0.2.2. ([[ref]]([ref]), a contributor)
* [fluentd-gcp addon] Fluentd now runs in its own network, not in the host one. ([[ref]]([ref]), a contributor)
* fix azure storage account num exhausting issue ([[ref]]([ref]), a contributor)
* Add Windows support to the system verification check ([[ref]]([ref]), a contributor)
* allow windows mount path ([[ref]]([ref]), a contributor)
* Development of Kubernetes Federation has moved to github.com/kubernetes/federation.  This move out of tree also means that Federation will begin releasing separately from Kubernetes.  The impact of this is Federation-specific behavior will no longer be included in kubectl, kubefed will no longer be released as part of Kubernetes, and the Federation servers will no longer be included in the hyperkube binary and image. ([[ref]]([ref]), a contributor)
* Metadata concealment on GCE is now controlled by the `ENABLE_METADATA_CONCEALMENT` env var.  See cluster/gce/config-default.sh for more info. ([[ref]]([ref]), a contributor)
* Fixed a bug which is causes kube-apiserver to not run without specifying service-cluster-ip-range ([[ref]]([ref]), a contributor)
* the generic admission webhook is now available in the generic apiserver ([[ref]]([ref]), a contributor)
* ScaleIO persistent volumes now support referencing a secret in a namespace other than the bound persistent volume claim's namespace; this is controlled during provisioning with the `secretNamespace` storage class parameter; StoragePool and ProtectionDomain attributes no longer defaults to the value `default` ([[ref]]([ref]), a contributor)
* Feature gates now check minimum versions ([[ref]]([ref]), a contributor)
* fix azure pv crash due to volumeSource.ReadOnly value nil ([[ref]]([ref]), a contributor)
* Fix an issue where pods were briefly transitioned to a "Pending" state during the deletion process. ([[ref]]([ref]), a contributor)
* move getMaxVols function to predicates.go and add some NewVolumeCountPredicate funcs ([[ref]]([ref]), a contributor)
* Remove the LbaasV1 of OpenStack cloud provider, currently only support LbaasV2. ([[ref]]([ref]), a contributor)
* generic webhook admission now takes a config file which describes how to authenticate to webhook servers ([[ref]]([ref]), a contributor)
* The NodeController will not support kubelet 1.2. ([[ref]]([ref]), a contributor)
* - fluentd-gcp runs with a dedicated fluentd-gcp service account ([[ref]]([ref]), a contributor)
    * - Stop mounting the host certificates into fluentd's prometheus-to-sd container
* fix azure disk mount failure on coreos and some other distros ([[ref]]([ref]), a contributor)
* Allow GCE users to configure the service account made available on their nodes ([[ref]]([ref]), a contributor)
* Load kernel modules automatically inside a kube-proxy pod ([[ref]]([ref]), a contributor)
* kube-apiserver: `--ssh-user` and `--ssh-keyfile` are now deprecated and will be removed in a future release. Users of SSH tunnel functionality used in Google Container Engine for the Master -> Cluster communication should plan to transition to alternate methods for bridging master and node networks. ([[ref]]([ref]), a contributor)
* Fix hyperkube kubelet --experimental-dockershim ([[ref]]([ref]), a contributor)
* Fix clustered datastore name to be absolute. ([[ref]]([ref]), a contributor)
* Fix for service controller so that it won't retry on doNotRetry service update failure. ([[ref]]([ref]), a contributor)
* Add support for RBAC support to Kubernetes via Juju ([[ref]]([ref]), a contributor)
* RBD Persistent Volume Sources can now reference User's Secret in namespaces other than the namespace of the bound Persistent Volume Claim ([[ref]]([ref]), a contributor)
* Apiserver proxy rewrites URL when service returns absolute path with request's host. ([[ref]]([ref]), a contributor)
* Logging cleanups ([[ref]]([ref]), a contributor)
        * Updates kube-dns to use client-go 3
        * Updates containers to use alpine as the base image on all platforms
        * Adds support for IPv6
* add `--raw` to `kubectl create` to POST using the normal transport ([[ref]]([ref]), a contributor)
* Remove the --network-plugin-dir flag. ([[ref]]([ref]), a contributor)
* Introduces a polymorphic scale client, allowing HorizontalPodAutoscalers to properly function on scalable resources in any API group. ([[ref]]([ref]), a contributor)
* Add PodDisruptionBudget to scheduler cache. ([[ref]]([ref]), a contributor)
* - API machinery's httpstream/spdy calls now support CIDR notation for NO_PROXY ([[ref]]([ref]), a contributor)
* Added option lb-provider to OpenStack cloud provider config ([[ref]]([ref]), a contributor)
* Allow for configuring etcd hostname in the manifest ([[ref]]([ref]), a contributor)
* - kubeadm  will warn users if access to IP ranges for Pods or Services will be done via HTTP proxy. ([[ref]]([ref]), a contributor)
* Resolves forbidden error when accessing replicasets and daemonsets via the apps API group ([[ref]]([ref]), a contributor)
* Cluster Autoscaler 1.0.1 ([[ref]]([ref]), a contributor)
* secret data containing Docker registry auth objects is now generated using the config.json format ([[ref]]([ref]), a contributor)
* Added support for SAN entries in the master node certificate via juju kubernetes-master config. ([[ref]]([ref]), a contributor)
* support imagePullSecrets and imagePullPolicy in kubefed init ([[ref]]([ref]), a contributor)
* update gRPC to v1.6.0 to pick up data race fix [ref]  ([[ref]]([ref]), a contributor)
* admission webhook registrations without a specific failure policy default to failing closed. ([[ref]]([ref]), a contributor)
* Device plugin Alpha API no longer supports returning artifacts per device as part of AllocateResponse. ([[ref]]([ref]), a contributor)
* admission webhook registration now allows URL paths ([[ref]]([ref]), a contributor)
* The Kubelet's --enable-custom-metrics flag is now marked deprecated. ([[ref]]([ref]), a contributor)
* Use multi-arch busybox image for e2e ([[ref]]([ref]), a contributor)
* sample-controller: add example CRD controller ([[ref]]([ref]), a contributor)
* RBAC PolicyRules now allow resource=`*/<subresource>` to cover `any-resource/<subresource>`.   For example, `*/scale` covers `replicationcontroller/scale`. ([[ref]]([ref]), a contributor)
* Upgrade to go1.9 ([[ref]]([ref]), a contributor)
* Webhook always retries connection reset error. ([[ref]]([ref]), a contributor)
* fix PV Recycle failed on non-amd64 platform ([[ref]]([ref]), a contributor)
* Verbose option is added to each status function in CRI. Container runtime could return extra information in status response for debugging. ([[ref]]([ref]), a contributor)
* Fixed log fallback termination messages when using docker with journald log driver ([[ref]]([ref]), a contributor)
* falls back to parse Docker runtime version as generic if not semver ([[ref]]([ref]), a contributor)
* kubelet: prevent removal of default labels from Node API objects on startup ([[ref]]([ref]), a contributor)
* Change scheduler to skip pod with updates only on pod annotations ([[ref]]([ref]), a contributor)
* PodSecurityPolicy: when multiple policies allow a submitted pod, priority is given to ones which do not require any fields in the pod spec to be defaulted. If the pod must be defaulted, the first policy (ordered by name) that allows the pod is used. ([[ref]]([ref]), a contributor)
* Control HPA tolerance through the `horizontal-pod-autoscaler-tolerance` flag. ([[ref]]([ref]), a contributor)
* bump CNI to v0.6.0 ([[ref]]([ref]), a contributor)
* Improve resilience by annotating kube-dns addon with podAntiAffinity to prefer scheduling on different nodes. ([[ref]]([ref]), a contributor)
* Azure cloudprovider: Fix controller manager crash issue on a manually created k8s cluster. ([[ref]]([ref]), a contributor)
* Enable Priority admission control in kubeadm.  ([[ref]]([ref]), a contributor)
* Add --no-negcache flag to kube-dns to prevent caching of NXDOMAIN responses. ([[ref]]([ref]), a contributor)
* kubelet provides more specific events when unable to sync pod ([[ref]]([ref]), a contributor)
* Kubelet evictions take pod priority into account ([[ref]]([ref]), a contributor)
* Adds a new controller which automatically cleans up Certificate Signing Requests that are ([[ref]]([ref]), a contributor)
    * Approved and Issued, or Denied.
* Optimize random string generator to avoid multiple locks & use bit-masking ([[ref]]([ref]), a contributor)
* update cluster printer to enable --show-labels ([[ref]]([ref]), a contributor)
* add RequestReceivedTimestamp and StageTimestamp to audit event ([[ref]]([ref]), a contributor)
* Deprecation: The flag `etcd-quorum-read ` of kube-apiserver is deprecated and the ability to switch off quorum read will be removed in a future release. ([[ref]]([ref]), a contributor)
* Use separate client for leader election in scheduler to avoid starving leader election by regular scheduler operations. ([[ref]]([ref]), a contributor)
* Support autoprobing node-security-group for openstack cloud provider, Support multiple Security Groups for cluster's nodes. ([[ref]]([ref]), a contributor)
* fix a bug where disk pressure could trigger prematurely when using overlay2 ([[ref]]([ref]), a contributor)
* "kubectl cp" updated to honor destination names  ([[ref]]([ref]), a contributor)
* kubeadm: Strip bootstrap tokens from the `kubeadm-config` ConfigMap ([[ref]]([ref]), a contributor)
* Skip podpreset test if the alpha feature settings/v1alpha1 is disabled ([[ref]]([ref]), a contributor)
* Log when node is successfully initialized by Cloud Controller Manager ([[ref]]([ref]), a contributor)
* apiserver: --etcd-quorum-read now defaults to true, to ensure correct operation with HA etcd clusters ([[ref]]([ref]), a contributor)
* The Kubelet's feature gates are now specified as a map when provided via a JSON or YAML KubeletConfiguration, rather than as a string of key-value pairs. ([[ref]]([ref]), a contributor)
* Address a bug which allowed the horizontal pod autoscaler to allocate `desiredReplicas` > `maxReplicas` in certain instances. ([[ref]]([ref]), a contributor)
* Horizontal pod autoscaler uses REST clients through the kube-aggregator instead of the legacy client through the API server proxy. ([[ref]]([ref]), a contributor)
* Fix to prevent downward api change break on older versions ([[ref]]([ref]), a contributor)
* API chunking via the `limit` and `continue` request parameters is promoted to beta in this release.  Client libraries using the Informer or ListWatch types will automatically opt in to chunking. ([[ref]]([ref]), a contributor)
* GCE: Bump GLBC version to [0.9.7]([ref]). ([[ref]]([ref]), a contributor)
* kubelet's `--cloud-provider` flag no longer defaults to "auto-detect".  If you want cloud-provider support in kubelet, you must set a specific cloud-provider explicitly. ([[ref]]([ref]), a contributor)
* Ignore extended resources that are not registered with kubelet during container resource allocation. ([[ref]]([ref]), a contributor)
* kubectl top pod and node should sort by namespace / name so that results don't jump around. ([[ref]]([ref]), a contributor)
* Added --dry-run option to `kubectl drain` ([[ref]]([ref]), a contributor)
* Fix a bug that prevents client-go metrics from being registered in prometheus in multiple components. ([[ref]]([ref]), a contributor)
* Adjust batching audit webhook default parameters: increase queue size, batch size, and initial backoff. Add throttling to the batching audit webhook. Default rate limit is 10 QPS. ([[ref]]([ref]), a contributor)
* Added integration test for TaintNodeByCondition. ([[ref]]([ref]), a contributor)
* Add API version apps/v1, and bump DaemonSet to apps/v1 ([[ref]]([ref]), a contributor)
* Change `kubeadm create token` to default to the group that almost everyone will want to use.  The group is system:bootstrappers:kubeadm:default-node-token and is the group that kubeadm sets up, via an RBAC binding, for auto-approval (system:certificates.k8s.io:certificatesigningrequests:nodeclient). ([[ref]]([ref]), a contributor)
* Using OpenStack service catalog to do version detection ([[ref]]([ref]), a contributor)
* Fix metrics API group name in audit configuration ([[ref]]([ref]), a contributor)
* GCE: Fixes ILB sync on legacy networks and auto networks with unique subnet names ([[ref]]([ref]), a contributor)
* outputs `<none>` for columns specified by `-o custom-columns` but not found in object ([[ref]]([ref]), a contributor)
* Metrics were added to network plugin to report latency of CNI operations ([[ref]]([ref]), a contributor)
* GCE: Fix issue deleting internal load balancers when the firewall resource may not exist. ([[ref]]([ref]), a contributor)
* Custom resources served through CustomResourceDefinition now support field selectors for `metadata.name` and `metadata.namespace`. ([[ref]]([ref]), a contributor)
* Add generate-groups.sh and generate-internal-groups.sh to k8s.io/code-generator to easily run generators against CRD or User API Server types. ([[ref]]([ref]), a contributor)
* kubelet `--cert-dir` now defaults to `/var/lib/kubelet/pki`, in order to ensure bootstrapped and rotated certificates persist beyond a reboot. resolves an issue in kubeadm with false-positive `/var/lib/kubelet is not empty` message during pre-flight checks ([[ref]]([ref]), a contributor)
* Fix multi-attach error spam in logs and events ([[ref]]([ref]), a contributor)
* Use `not-ready` to replace `notReady` in node condition taint keys. ([[ref]]([ref]), a contributor)
* Support completion for --clusterrole of kubectl create clusterrolebinding ([[ref]]([ref]), a contributor)
* Don't remove extended resource capacities that are not registered with kubelet from node status. ([[ref]]([ref]), a contributor)
* Kubectl: Remove swagger 1.2 validation. Also removes options `--use-openapi` and `--schema-cache-dir` as these are no longer needed. ([[ref]]([ref]), a contributor)
* `kubectl explain` now uses openapi rather than swagger 1.2. ([[ref]]([ref]), a contributor)
* Fixes a performance issue ([[ref]]([ref])) identified in large-scale clusters when deleting thousands of pods simultaneously across hundreds of nodes, by actively removing containers of deleted pods, rather than waiting for periodic garbage collection and batching resulting pod API deletion requests. ([[ref]]([ref]), a contributor)
* Improve explanation of ReplicaSet ([[ref]]([ref]), a contributor)
* avoid newline "
" in the error to break log msg to 2 lines ([[ref]]([ref]), a contributor)
* don't recreate a mirror pod for static pod when node gets deleted ([[ref]]([ref]), a contributor)
* Fix permissions for Metrics Server. ([[ref]]([ref]), a contributor)
* default fail-swap-on to false for kubelet on kubernetes-worker charm ([[ref]]([ref]), a contributor)
* Add --etcd-compaction-interval to apiserver for controlling request of compaction to etcd3 from apiserver. ([[ref]]([ref]), a contributor)
* Apply algorithm in scheduler by feature gates. ([[ref]]([ref]), a contributor)
* etcd: update version to 3.1.10 ([[ref]]([ref]), a contributor)
* support nodeSelector in kubefed init ([[ref]]([ref]), a contributor)
* Upgrade fluentd-elasticsearch addon to Elasticsearch/Kibana 5.6.2 ([[ref]]([ref]), a contributor)
* enable to specific unconfined AppArmor profile ([[ref]]([ref]), a contributor)
* Update Influxdb image to latest version. ([[ref]]([ref]), a contributor)
    * Update Grafana image to latest version.
    * Change influxdb-grafana-controller resource to Deployment.
* Only do UpdateContainerResources when cpuset is set  ([[ref]]([ref]), a contributor)
* Fixes an issue with RBAC reconciliation that could cause duplicated subjects in some bootstrapped rolebindings on each restart of the API server. ([[ref]]([ref]), a contributor)
* gce: remove compute-rw, see what breaks ([[ref]]([ref]), a contributor)
* Fix the bug that query Kubelet's stats summary with CRI stats enabled results in error. ([[ref]]([ref]), a contributor)
* kubeadm allows the kubelets in the cluster to automatically renew their client certificates ([[ref]]([ref]), a contributor)
* Fixes an issue with `kubectl set` commands encountering conversion errors for ReplicaSet and DaemonSet objects ([[ref]]([ref]), a contributor)
* RBAC: The default `admin` and `edit` roles now include read/write permissions and the `view` role includes read permissions on `poddisruptionbudget.policy` resources. ([[ref]]([ref]), a contributor)
* Change ImageGCManage to consume ImageFS stats from StatsProvider ([[ref]]([ref]), a contributor)
* BugFix: Exited containers are not Garbage Collected by the kubelet while the pod is running ([[ref]]([ref]), a contributor)
* - Improved generation of deb and rpm packages in bazel build ([[ref]]([ref]), a contributor)
* Add a label which prevents a node from being added to a cloud load balancer ([[ref]]([ref]), a contributor)
* Fixes an issue pulling pod specs referencing unqualified images from docker.io on centos/fedora/rhel ([[ref]]([ref]), a contributor)
* Update kube-dns to 1.14.5 ([[ref]]([ref]), a contributor)
* - kubeadm init can now deploy exact build from CI area by specifying ID with "ci/" prefix. Example: "ci/v1.9.0-alpha.1.123+01234567889" ([[ref]]([ref]), a contributor)
    * - kubeadm upgrade apply supports all standard ways of specifying version via labels. Examples: stable-1.8, latest-1.8, ci/latest-1.9 and similar.
* - kubeadm 1.9 will detect and fail init or join pre-flight checks if kubelet is lower than 1.8.0-alpha ([[ref]]([ref]), a contributor)
* s390x ingress controller support ([[ref]]([ref]), a contributor)
* CRI: Add stdout/stderr fields to Exec and Attach requests. ([[ref]]([ref]), a contributor)
* Cluster Autoscaler 1.0.0 ([[ref]]([ref]), a contributor)
* Remove the --docker-exec-handler flag. Only native exec handler is supported. ([[ref]]([ref]), a contributor)
* The Rackspace cloud provider has been removed after a long deprecation period. It was deprecated because it duplicates a lot of the OpenStack logic and can no longer be maintained. Please use the OpenStack cloud provider instead. ([[ref]]([ref]), a contributor)
* Fixes an initializer bug where update requests which had an empty pending initializers list were erroneously rejected. ([[ref]]([ref]), a contributor)
* BulkVerifyVolumes() implementation for vSphere ([[ref]]([ref]), a contributor)
* added --list option to the `kubectl label` command ([[ref]]([ref]), a contributor)
* Removing `--prom-push-gateway` flag from e2e tests ([[ref]]([ref]), a contributor)
* If a container does not create a file at the `terminationMessagePath`, no message should be output about being unable to find the file. ([[ref]]([ref]), a contributor)
* Support German cloud for azure disk mount feature ([[ref]]([ref]), a contributor)
* Add s390x to juju kubernetes ([[ref]]([ref]), a contributor)
* Fix kubernetes charms not restarting services properly after host reboot on LXD ([[ref]]([ref]), a contributor)
* Add monitoring of Windows Server containers metrics in the kubelet via the stats/summary endpoint. ([[ref]]([ref]), a contributor)
* Restores redirect behavior for proxy subresources ([[ref]]([ref]), a contributor)
* A new service annotation has been added for services of type LoadBalancer on Azure,  ([[ref]]([ref]), a contributor)
    * to specify the subnet on which the service's front end IP should be provisioned. The
    * annotation is service.beta.kubernetes.io/azure-load-balancer-internal-subnet and its
    * value is the subnet name (not the subnet ARM ID).  If omitted, the default is the
    * master subnet.  It is ignored if the service is not on Azure, if the type is not
    * LoadBalancer, or if the load balancer is not internal.
* Adds a command-line argument to kube-apiserver called ([[ref]]([ref]), a contributor)
    * --alpha-endpoint-reconciler-type=(master-count, lease, none) (default
    * "master-count"). The original reconciler is 'master-count'. The 'lease'
    * reconciler uses the storageapi and a TTL to keep alive an endpoint within the
    * `kube-apiserver-endpoint` storage namespace. The 'none' reconciler is a noop
    * reconciler that does not do anything. This is useful for self-hosted
    * environments.
* Improved Italian translation for kubectl ([[ref]]([ref]), a contributor)
* Add a metric to the kubelet to monitor remaining lifetime of the certificate that ([[ref]]([ref]), a contributor)
    * authenticates the kubelet to the API server.
* change AddEventHandlerWithResyncPeriod to AddEventHandler in factory.go ([[ref]]([ref]), a contributor)
* Validate that cronjob names are 52 characters or less ([[ref]]([ref]), a contributor)
* add readme file of ipvs ([[ref]]([ref]), a contributor)



# v1.9.0-alpha.1

[Documentation](https://docs.k8s.io) & [Examples](https://releases.k8s.io/release-1.9/examples)

## Downloads for v1.9.0-alpha.1


filename | sha256 hash
-------- | -----------
[kubernetes.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes.tar.gz) | `e2dc3eebf79368c783b64f5b6642a287cc2fd777547d99f240a35cce1f620ffc`
[kubernetes-src.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-src.tar.gz) | `ca8659187047f2d38a7c0ee313189c19ec35646c6ebaa8f59f2f098eca33dca0`

### Client Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-client-darwin-386.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-client-darwin-386.tar.gz) | `51e0df7e6611ff4a9b3759b05e65c80555317bff03282ef39a9b53b27cdeff42`
[kubernetes-client-darwin-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-client-darwin-amd64.tar.gz) | `c6c57cc92cc456a644c0965a6aa2bd260125807b450d69376e0edb6c98aaf4d7`
[kubernetes-client-linux-386.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-client-linux-386.tar.gz) | `399c8cb448d76accb71edcb00bee474f172d416c8c4f5253994e4e2d71e0dece`
[kubernetes-client-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-client-linux-amd64.tar.gz) | `fde75d7267592b34609299a93ee7e54b26a948e6f9a1f64ced666c0aae4455aa`
[kubernetes-client-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-client-linux-arm64.tar.gz) | `b38810cf87735efb0af027b7c77e4e8c8f5821f235cf33ae9eee346e6d1a0b84`
[kubernetes-client-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-client-linux-arm.tar.gz) | `a36427c2f2b81d42702a12392070f7dd3635b651bb04ae925d0bdf3ec50f83aa`
[kubernetes-client-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-client-linux-ppc64le.tar.gz) | `9dee0f636eef09bfec557a50e4f8f4b69e0588bbd0b77f6da50cc155e1679880`
[kubernetes-client-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-client-linux-s390x.tar.gz) | `4a6246d5de5c3957ed41b8943fa03e74fb646595346f7c72beaf7b030fe6872e`
[kubernetes-client-windows-386.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-client-windows-386.tar.gz) | `1ee384f4bb02e614c86bf84cdfdc42faffa659aaba4a1c759ec26f03eb438149`
[kubernetes-client-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-client-windows-amd64.tar.gz) | `e70d8935abefea0307780e899238bb10ec27c8f0d77702cf25de230b6abf7fb4`

### Server Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-server-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-server-linux-amd64.tar.gz) | `7fff06370c4f37e1fe789cc160fce0c93535991f63d7fe7d001378f17027d9d8`
[kubernetes-server-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-server-linux-arm64.tar.gz) | `65cd60512ea0bf508aa65f8d22a6f3094db394f00b3cd6bd63fe02b795514ab2`
[kubernetes-server-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-server-linux-arm.tar.gz) | `0ecb341a047f1a9dface197f11f05f15853570cfb474c82538c7d61b40bd53ae`
[kubernetes-server-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-server-linux-ppc64le.tar.gz) | `cea9eed4c24e7f29994ecc12674bff69d108692d3c9be3e8bd939b3c4f281892`
[kubernetes-server-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-server-linux-s390x.tar.gz) | `4d50799e5989de6d9ec316d2051497a3617b635e89fa44e01e64fed544d96e07`

### Node Binaries

filename | sha256 hash
-------- | -----------
[kubernetes-node-linux-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-node-linux-amd64.tar.gz) | `e956b9c1e5b47f800953ad0f82fae23774a2f43079dc02d98a90d5bfdca0bad6`
[kubernetes-node-linux-arm64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-node-linux-arm64.tar.gz) | `ede6a85db555dd84e8d7180bdd58712933c38567ab6c97a80d0845be2974d968`
[kubernetes-node-linux-arm.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-node-linux-arm.tar.gz) | `4ac6a1784fa1e20be8a4e7fa0ff8b4defc725e6c058ff97068bf7bfa6a11c77d`
[kubernetes-node-linux-ppc64le.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-node-linux-ppc64le.tar.gz) | `0d9c8c7e0892d7b678f3b4b7736087da91cb40c5f169e4302e9f4637c516207a`
[kubernetes-node-linux-s390x.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-node-linux-s390x.tar.gz) | `2fdde192a84410c784e5d1e813985e9a19ce62e3d9bb2215481cbce9286329da`
[kubernetes-node-windows-amd64.tar.gz](https://dl.k8s.io/v1.9.0-alpha.1/kubernetes-node-windows-amd64.tar.gz) | `543110cc69b57471f3824d96cbd16b003ac2cddaa19ca4bdefced0af61fd24f2`

## Changelog since v1.8.0-alpha.3

### Action Required

* New GCE or GKE clusters created with `cluster/kube-up.sh` will not enable the legacy ABAC authorizer by default. If you would like to enable the legacy ABAC authorizer, export ENABLE_LEGACY_ABAC=true before running `cluster/kube-up.sh`. ([[ref]]([ref]), a contributor)
* The OwnerReferencesPermissionEnforcement admission plugin now requires `update` permission on the `finalizers` subresource of the referenced owner in order to set `blockOwnerDeletion` on an owner reference. ([[ref]]([ref]), a contributor)
* The deprecated alpha and beta initContainer annotations are no longer supported. Init containers must be specified using the initContainers field in the pod spec. ([[ref]]([ref]), a contributor)
* Action required: validation rule on metadata.initializers.pending[x].name is tightened. The initializer name needs to contain at least three segments separated by dots. If you create objects with pending initializers, (i.e., not relying on apiserver adding pending initializers according to initializerconfiguration), you need to update the initializer name in existing objects and in configuration files to comply to the new validation rule. ([[ref]]([ref]), a contributor)
* Audit policy supports matching subresources and resource names, but the top level resource no longer matches the subresouce. For example "pods" no longer matches requests to the logs subresource of pods. Use "pods/logs" to match subresources. ([[ref]]([ref]), a contributor)
* Protobuf serialization does not distinguish between `[]` and `null`. ([[ref]]([ref]), a contributor)
    * API fields previously capable of storing and returning either `[]` and `null` via JSON API requests (for example, the Endpoints `subsets` field) can now store only `null` when created using the protobuf content-type or stored in etcd using protobuf serialization (the default in 1.6+). JSON API clients should tolerate `null` values for such fields, and treat `null` and `[]` as equivalent in meaning unless specifically documented otherwise for a particular field.

### Other notable changes

* PersistentVolumeLabel admission controller is now deprecated. ([[ref]]([ref]), a contributor)
* Mark the LBaaS v1 of OpenStack cloud provider deprecated. ([[ref]]([ref]), a contributor)
* Mark image as deliberately optional in v1 Container struct.  Many objects in the Kubernetes API inherit the container struct and only Pods require the field to be set. ([[ref]]([ref]), a contributor)
* [fluentd-gcp addon] Update Stackdriver plugin to version 0.6.7 ([[ref]]([ref]), a contributor)
* Remove duplicate proto errors in kubelet. ([[ref]]([ref]), a contributor)
* [fluentd-gcp addon] Remove audit logs from the fluentd configuration ([[ref]]([ref]), a contributor)
* Set defaults for successfulJobsHistoryLimit (3) and failedJobsHistoryLimit (1) in batch/v1beta1.CronJobs ([[ref]]([ref]), a contributor)
* Fix: update system spec to support Docker 17.03 ([[ref]]([ref]), a contributor)
* Fix panic in ControllerManager on GCE when it has a problem with creating external loadbalancer healthcheck ([[ref]]([ref]), a contributor)
* PSP: add support for using `*` as a value in `allowedCapabilities` to allow to request any capabilities ([[ref]]([ref]), a contributor)
* [fluentd-gcp addon] By default ingest apiserver audit logs written to file in JSON format. ([[ref]]([ref]), a contributor)
* The autoscaling/v2beta1 API group is now enabled by default. ([[ref]]([ref]), a contributor)
* Add CLUSTER_SIGNING_DURATION environment variable to cluster ([[ref]]([ref]), a contributor)
    * configuration scripts to allow configuration of signing duration of
    * certificates issued via the Certificate Signing Request API.
* Introduce policy to allow the HPA to consume the metrics.k8s.io and custom.metrics.k8s.io API groups. ([[ref]]([ref]), a contributor)
* kubelet to master communication when doing node status updates now has a timeout to prevent indefinite hangs ([[ref]]([ref]), a contributor)
* Introduced Metrics Server in version v0.2.0. For more details see [ref] ([[ref]]([ref]), a contributor)
* Adds ROTATE_CERTIFICATES environment variable to kube-up.sh script for GCE ([[ref]]([ref]), a contributor)
    * clusters. When that var is set to true, the command line flag enabling kubelet
    * client certificate rotation will be added to the kubelet command line.
* Make sure that resources being updated are handled correctly by Quota system ([[ref]]([ref]), a contributor)
* WATCHLIST calls are now reported as WATCH verbs in prometheus for the apiserver_request_* series.  A new "scope" label is added to all apiserver_request_* values that is either 'cluster', 'resource', or 'namespace' depending on which level the query is performed at. ([[ref]]([ref]), a contributor)
* Fixed the webhook admission plugin so that it works even if the apiserver and the nodes are in two networks (e.g., in GKE). ([[ref]]([ref]), a contributor)
    * Fixed the webhook admission plugin so that webhook author could use the DNS name of the service as the CommonName when generating the server cert for the webhook.
    * Action required:
    * Anyone who generated server cert for admission webhooks need to regenerate the cert. Previously, when generating server cert for the admission webhook, the CN value doesn't matter. Now you must set it to the DNS name of the webhook service, i.e., `<service.Name>.<service.Namespace>.svc`.
* Ignore pods marked for deletion that exceed their grace period in ResourceQuota ([[ref]]([ref]), a contributor)
* custom resources that use unconventional pluralization now work properly with kubectl and garbage collection ([[ref]]([ref]), a contributor)
* [fluentd-gcp addon] Fluentd will trim lines exceeding 100KB instead of dropping them. ([[ref]]([ref]), a contributor)
* dockershim: check the error when syncing the checkpoint. ([[ref]]([ref]), a contributor)
* By default, clusters on GCE no longer send RequestReceived audit event, if advanced audit is configured. ([[ref]]([ref]), a contributor)
* [BugFix] Soft Eviction timer works correctly ([[ref]]([ref]), a contributor)
* Azuredisk mount on windows node ([[ref]]([ref]), a contributor)
* [fluentd-gcp addon] Bug with event-exporter leaking memory on metrics in clusters with CA is fixed. ([[ref]]([ref]), a contributor)
* kubeadm: Enable kubelet client certificate rotation ([[ref]]([ref]), a contributor)
* Scheduler predicate developer should respect equivalence class cache ([[ref]]([ref]), a contributor)
* The `kube-cloud-controller-manager` flag `--service-account-private-key-file` was non-functional and is now deprecated. ([[ref]]([ref]), a contributor)
    * The `kube-cloud-controller-manager` flag `--use-service-account-credentials` is now honored consistently, regardless of whether `--service-account-private-key-file` was specified.
* Fix credentials providers for docker sandbox image. ([[ref]]([ref]), a contributor)
* Fixed an issue looking up cronjobs when they existed in more than one API version ([[ref]]([ref]), a contributor)
* Add priority-based preemption to the scheduler. ([[ref]]([ref]), a contributor)
* Add CLUSTER_SIGNING_DURATION environment variable to cluster configuration scripts ([[ref]]([ref]), a contributor)
    * to allow configuration of signing duration of certificates issued via the Certificate
    * Signing Request API.
* Adding German translation for kubectl ([[ref]]([ref]), a contributor)
* The ScaleIO volume plugin can now read the SDC GUID value as node label scaleio.sdcGuid; if binary drv_cfg is not installed, the plugin will still work properly; if node label not found, it defaults to drv_cfg if installed. ([[ref]]([ref]), a contributor)
* A policy with 0 rules should return an error ([[ref]]([ref]), a contributor)
* Log a warning when --audit-policy-file not passed to apiserver ([[ref]]([ref]), a contributor)
* Fixes an issue with upgrade requests made via pod/service/node proxy subresources sending a non-absolute HTTP request-uri to backends ([[ref]]([ref]), a contributor)
* kubeadm: add `kubeadm phase addons` command ([[ref]]([ref]), a contributor)
* Fix for Nodes in vSphere lacking an InternalIP. ([[ref]]([ref])) ([[ref]]([ref]), a contributor)
* v2 of the autoscaling API group, including improvements to the HorizontalPodAutoscaler, has moved from alpha1 to beta1. ([[ref]]([ref]), a contributor)
* Fixed a bug where some alpha features were enabled by default. ([[ref]]([ref]), a contributor)
* Implement StatsProvider interface using CRI stats ([[ref]]([ref]), a contributor)
* set AdvancedAuditing feature gate to true by default ([[ref]]([ref]), a contributor)
* Migrate the metrics/v1alpha1 API to metrics/v1beta1.  The HorizontalPodAutoscaler ([[ref]]([ref]), a contributor)
    * controller REST client now uses that version.  For v1beta1, the API is now known as
    * resource-metrics.metrics.k8s.io.
* In GCE with COS, increase TasksMax for Docker service to raise cap on number of threads/processes used by containers. ([[ref]]([ref]), a contributor)
* Fixes an issue with APIService auto-registration affecting rolling HA apiserver restarts that add or remove API groups being served. ([[ref]]([ref]), a contributor)
* Sharing a PID namespace between containers in a pod is disabled by default in 1.8. To enable for a node, use the --docker-disable-shared-pid=false kubelet flag. Note that PID namespace sharing requires docker >= 1.13.1. ([[ref]]([ref]), a contributor)
* Build test targets for all server platforms ([[ref]]([ref]), a contributor)
* Add EgressRule to NetworkPolicy ([[ref]]([ref]), a contributor)
* Allow DNS resolution of service name for COS using containerized mounter.  It fixed the issue with DNS resolution of NFS and Gluster services. ([[ref]]([ref]), a contributor)
* Fix journalctl leak on kubelet restart ([[ref]]([ref]), a contributor)
    * Fix container memory rss
    * Add hugepages monitoring support
    * Fix incorrect CPU usage metrics with 4.7 kernel
    * Add tmpfs monitoring support
* Support for Huge pages in empty_dir volume plugin ([[ref]]([ref]), a contributor)
    * [Huge pages](https://www.kernel.org/doc/Documentation/vm/hugetlbpage.txt) can now be used with empty dir volume plugin.
* Alpha support for pre-allocated hugepages ([[ref]]([ref]), a contributor)
* add support for client-side spam filtering of events ([[ref]]([ref]), a contributor)
* Provide a way to omit Event stages in audit policy ([[ref]]([ref]), a contributor)
* Introduced Metrics Server ([[ref]]([ref]), a contributor)
* Implement Controller for growing persistent volumes ([[ref]]([ref]), a contributor)
* Kubernetes 1.8 supports docker version 1.11.x, 1.12.x and 1.13.x. And also supports overlay2. ([[ref]]([ref]), a contributor)
* The Deployment, DaemonSet, and ReplicaSet kinds in the extensions/v1beta1 group version are now deprecated, as are the Deployment, StatefulSet, and ControllerRevision kinds in apps/v1beta1. As they will not be removed until after a GA version becomes available, you may continue to use these kinds in existing code. However, all new code should be developed against the apps/v1beta2 group version. ([[ref]]([ref]), a contributor)
* kubeadm: Detect kubelet readiness and error out if the kubelet is unhealthy ([[ref]]([ref]), a contributor)
* Fix providerID update validation ([[ref]]([ref]), a contributor)
* Calico has been updated to v2.5, RBAC added, and is now automatically scaled when GCE clusters are resized. ([[ref]]([ref]), a contributor)
* Add backoff policy and failed pod limit for a job ([[ref]]([ref]), a contributor)
* Adds a new alpha EventRateLimit admission control that is used to limit the number of event queries that are accepted by the API Server. ([[ref]]([ref]), a contributor)
* The OpenID Connect authenticator can now use a custom prefix, or omit the default prefix, for username and groups claims through the --oidc-username-prefix and --oidc-groups-prefix flags. For example, the authenticator can map a user with the username "jane" to "google:jane" by supplying the "google:" username prefix. ([[ref]]([ref]), a contributor)
* Implemented `kubeadm upgrade plan` for checking whether you can upgrade your cluster to a newer version ([[ref]]([ref]), a contributor)
    * Implemented `kubeadm upgrade apply` for upgrading your cluster from one version to an other
* Switch to audit.k8s.io/v1beta1 in audit. ([[ref]]([ref]), a contributor)
* update QEMU version to v2.9.1 ([[ref]]([ref]), a contributor)
* controllers backoff better in face of quota denial ([[ref]]([ref]), a contributor)
* The event table output under `kubectl describe` has been simplified to show only the most essential info. ([[ref]]([ref]), a contributor)
* Use arm32v7|arm64v8 images instead of the deprecated armhf|aarch64 image organizations ([[ref]]([ref]), a contributor)
* audit newest impersonated user info in the ResponseStarted, ResponseComplete audit stage ([[ref]]([ref]), a contributor)
* Fixed bug in AWS provider to handle multiple IPs when using more than 1 network interface per ec2 instance. ([[ref]]([ref]), a contributor)
* Add flag "--include-uninitialized" to kubectl annotate, apply, edit-last-applied, delete, describe, edit, get, label, set. "--include-uninitialized=true" makes kubectl commands apply to uninitialized objects, which by default are ignored if the names of the objects are not provided. "--all" also makes kubectl commands apply to uninitialized objects. Please see the [initializer](https://kubernetes.io/docs/admin/extensible-admission-controllers/) doc for more details. ([[ref]]([ref]), a contributor)
* GCE: Service object now supports "Network Tiers" as an Alpha feature via annotations. ([[ref]]([ref]), a contributor)
* When using kube-up.sh on GCE, user could set env `ENABLE_POD_PRIORITY=true` to enable pod priority feature gate. ([[ref]]([ref]), a contributor)
* The names generated for ControllerRevision and ReplicaSet are consistent with the GenerateName functionality of the API Server and will not contain "bad words". ([[ref]]([ref]), a contributor)
* PersistentVolumeClaim metrics like "volume_stats_inodes" and "volume_stats_capacity_bytes" are now reported via kubelet prometheus ([[ref]]([ref]), a contributor)
* When using IP aliases, use a secondary range rather than subnetwork to reserve cluster IPs. ([[ref]]([ref]), a contributor)
* IPAM controller unifies handling of node pod CIDR range allocation. ([[ref]]([ref]), a contributor)
    * It is intended to supersede the logic that is currently in range_allocator
    * and cloud_cidr_allocator. (ALPHA FEATURE)
    * Note: for this change, the other allocators still exist and are the default.
    * It supports two modes:
        * CIDR range allocations done within the cluster that are then propagated out to the cloud provider.
        * Cloud provider managed IPAM that is then reflected into the cluster.
* The Kubernetes API server now supports the ability to break large LIST calls into multiple smaller chunks.  A client can specify a limit to the number of results to return, and if more results exist a token will be returned that allows the client to continue the previous list call repeatedly until all results are retrieved.  The resulting list is identical to a list call that does not perform chunking thanks to capabilities provided by etcd3.  This allows the server to use less memory and CPU responding with very large lists.  This feature is gated as APIListChunking and is not enabled by default.  The 1.9 release will begin using this by default from all informers. ([[ref]]([ref]), a contributor)
* add reconcile command to kubectl auth ([[ref]]([ref]), a contributor)
* Advanced audit allows logging failed login attempts ([[ref]]([ref]), a contributor)
* kubeadm: Add support for using an external CA whose key is never stored in the cluster ([[ref]]([ref]), a contributor)
* the custom metrics API (custom.metrics.k8s.io) has moved from v1alpha1 to v1beta1 ([[ref]]([ref]), a contributor)
* Add backoff policy and failed pod limit for a job ([[ref]]([ref]), a contributor)
* Performs validation (when applying for example) against OpenAPI schema rather than Swagger 1.0. ([[ref]]([ref]), a contributor)
* Make all e2e tests lookup image to use from a centralized place. In that centralized place, add support for multiple platforms. ([[ref]]([ref]), a contributor)
* kubelet has alpha support for mount propagation. It is disabled by default and it is there for testing only. This feature may be redesigned or even removed in a future release. ([[ref]]([ref]), a contributor)
* Add selfsubjectrulesreview API for allowing users to query which permissions they have in a given namespace. ([[ref]]([ref]), a contributor)
* Kubelet re-binds /var/lib/kubelet directory with rshared mount propagation during startup if it is not shared yet. ([[ref]]([ref]), a contributor)
* Deviceplugin jiayingz ([[ref]]([ref]), a contributor)
* Make logdump support kubemark and support gke with 'use_custom_instance_list' ([[ref]]([ref]), a contributor)
* add apps/v1beta2 conversion test ([[ref]]([ref]), a contributor)
* Fixed an issue ([[ref]]([ref])) where `kubectl logs -f` failed with `unexpected stream type ""`. ([[ref]]([ref]), a contributor)
* GCE: Internal load balancer IPs are now reserved during service sync to prevent losing the address to another service. ([[ref]]([ref]), a contributor)
* Switch JSON marshal/unmarshal to json-iterator library.  Performance should be close to previous with no generated code. ([[ref]]([ref]), a contributor)
* Adds optional group and version information to the discovery interface, so that if an endpoint uses non-default values, the proper value of "kind" can be determined. Scale is a common example. ([[ref]]([ref]), a contributor)
* Fix security holes in GCE metadata proxy. ([[ref]]([ref]), a contributor)
* [[ref]]([ref]) introduced a condition where DaemonSet controller did not respect the TerminationGracePeriodSeconds of the Pods it created. This is now corrected. ([[ref]]([ref]), a contributor)
* Tainted nodes by conditions as following: ([[ref]]([ref]), a contributor)
          * 'node.kubernetes.io/network-unavailable=:NoSchedule' if NetworkUnavailable is true
          * 'node.kubernetes.io/disk-pressure=:NoSchedule' if DiskPressure is true
          * 'node.kubernetes.io/memory-pressure=:NoSchedule' if MemoryPressure is true
          * 'node.kubernetes.io/out-of-disk=:NoSchedule' if OutOfDisk is true
* rbd: default image format to v2 instead of deprecated v1 ([[ref]]([ref]), a contributor)
* Surface reasonable error when client detects connection closed. ([[ref]]([ref]), a contributor)
* Allow PSP's to specify a whitelist of allowed paths for host volume ([[ref]]([ref]), a contributor)
* For Deployment, ReplicaSet, and DaemonSet, selectors are now immutable when updating via the new `apps/v1beta2` API. For backward compatibility, selectors can still be changed when updating via `apps/v1beta1` or `extensions/v1beta1`. ([[ref]]([ref]), a contributor)
* Allows kubectl to use http caching mechanism for the OpenAPI schema. The cache directory can be configured through `--cache-dir` command line flag to kubectl. If set to empty string, caching will be disabled. ([[ref]]([ref]), a contributor)
* Pod log attempts are now reported in apiserver prometheus metrics with verb `CONNECT` since they can run for very long periods of time. ([[ref]]([ref]), a contributor)
* The `emptyDir.sizeLimit` field is now correctly omitted from API requests and responses when unset. ([[ref]]([ref]), a contributor)
* Promote CronJobs to batch/v1beta1. ([[ref]]([ref]), a contributor)
* Add local ephemeral storage support to LimitRange ([[ref]]([ref]), a contributor)
* Add mount options field to StorageClass. The options listed there are automatically added to PVs provisioned using the class. ([[ref]]([ref]), a contributor)
* Add 'kubectl set env' command for setting environment variables inside containers for resources embedding pod templates ([[ref]]([ref]), a contributor)
* Implement IPVS-based in-cluster service load balancing ([[ref]]([ref]), a contributor)
* Release the kubelet client certificate rotation as beta. ([[ref]]([ref]), a contributor)
* Adds --append-hash flag to kubectl create configmap/secret, which will append a short hash of the configmap/secret contents to the name during creation. ([[ref]]([ref]), a contributor)
* Add validation for CustomResources via JSON Schema. ([[ref]]([ref]), a contributor)
* enqueue a sync task to wake up jobcontroller to check job ActiveDeadlineSeconds in time ([[ref]]([ref]), a contributor)
* Remove previous local ephemeral storage resource names: "ResourceStorageOverlay" and "ResourceStorageScratch" ([[ref]]([ref]), a contributor)
* Add `retainKeys` to patchStrategy for v1 Volumes and extensions/v1beta1 DeploymentStrategy. ([[ref]]([ref]), a contributor)
* Add mount options field to PersistentVolume spec ([[ref]]([ref]), a contributor)
* Use of the alpha initializers feature now requires enabling the `Initializers` feature gate. This feature gate is auto-enabled if the `Initialzers` admission plugin is enabled. ([[ref]]([ref]), a contributor)
* Fix inconsistent Prometheus cAdvisor metrics ([[ref]]([ref]), a contributor)
* Add local ephemeral storage to downward API  ([[ref]]([ref]), a contributor)
* kubectl zsh autocompletion will work with compinit ([[ref]]([ref]), a contributor)
* [Experiment Only] When using kube-up.sh on GCE, user could set env `KUBE_PROXY_DAEMONSET=true` to run kube-proxy as a DaemonSet. kube-proxy is run as static pods by default. ([[ref]]([ref]), a contributor)
* Add --request-timeout to kube-apiserver to make global request timeout configurable. ([[ref]]([ref]), a contributor)
* Deprecate auto detecting cloud providers in kubelet. Auto detecting cloud providers go against the initiative for out-of-tree cloud providers as we'll now depend on cAdvisor integrations with cloud providers instead of the core repo. In the near future, `--cloud-provider` for kubelet will either be an empty string or `external`.  ([[ref]]([ref]), a contributor)
* Add local ephemeral storage support to Quota ([[ref]]([ref]), a contributor)
* Kubelet updates default labels if those are deprecated ([[ref]]([ref]), a contributor)
* Add error count and time-taken metrics for storage operations such as mount and attach, per-volume-plugin. ([[ref]]([ref]), a contributor)
* A new predicates, named 'CheckNodeCondition', was added to replace node condition filter. 'NetworkUnavailable', 'OutOfDisk' and 'NotReady' maybe reported as a reason when failed to schedule pods. ([[ref]]([ref]), a contributor)
* Add support for configurable groups for bootstrap token authentication. ([[ref]]([ref]), a contributor)
* Fix forbidden message format ([[ref]]([ref]), a contributor)
* make volumesInUse sorted in node status updates ([[ref]]([ref]), a contributor)
* Adds `InstanceExists` and `InstanceExistsByProviderID` to cloud provider interface for the cloud controller manager ([[ref]]([ref]), a contributor)
* Dynamic Flexvolume plugin discovery. Flexvolume plugins can now be discovered on the fly rather than only at system initialization time. ([[ref]]([ref]), a contributor)
* add fieldSelector spec.schedulerName ([[ref]]([ref]), a contributor)
* Change eviction manager to manage one single local ephemeral storage resource ([[ref]]([ref]), a contributor)
* Cloud Controller Manager now sets Node.Spec.ProviderID ([[ref]]([ref]), a contributor)
* Parameterize session affinity timeout seconds in service API for Client IP based session affinity. ([[ref]]([ref]), a contributor)
* Changing scheduling part of the alpha feature 'LocalStorageCapacityIsolation' to manage one single local ephemeral storage resource ([[ref]]([ref]), a contributor)
* set --audit-log-format default to json ([[ref]]([ref]), a contributor)
* kubeadm: Implement a `--dry-run` mode and flag for `kubeadm` ([[ref]]([ref]), a contributor)
* kubectl rollout `history`, `status`, and `undo` subcommands now support StatefulSets. ([[ref]]([ref]), a contributor)
* Add IPBlock to Network Policy ([[ref]]([ref]), a contributor)
* Adding Italian translation for kubectl ([[ref]]([ref]), a contributor)
* Simplify capabilities handling in FlexVolume. ([[ref]]([ref]), a contributor)
* cloudprovider.Zones should support external cloud providers ([[ref]]([ref]), a contributor)
* Finalizers are now honored on custom resources, and on other resources even when garbage collection is disabled via the apiserver flag `--enable-garbage-collector=false` ([[ref]]([ref]), a contributor)
* Renamed the API server flag `--experimental-bootstrap-token-auth` to `--enable-bootstrap-token-auth`. The old value is accepted with a warning in 1.8 and will be removed in 1.9. ([[ref]]([ref]), a contributor)
* Azure file persistent volumes can use a new `secretNamespace` field to reference a secret in a different namespace than the one containing their bound persistent volume claim. The azure file persistent volume provisioner honors a corresponding `secretNamespace` storage class parameter to determine where to place secrets containing the storage account key. ([[ref]]([ref]), a contributor)
* Bumped gRPC version to 1.3.0 ([[ref]]([ref]), a contributor)
* Delete load balancers if the UIDs for services don't match. ([[ref]]([ref]), a contributor)
* Show events when describing service accounts ([[ref]]([ref]), a contributor)
* implement proposal 34058: hostPath volume type ([[ref]]([ref]), a contributor)
* HostAlias is now supported for both non-HostNetwork Pods and HostNetwork Pods. ([[ref]]([ref]), a contributor)
* CRDs support metadata.generation and implement spec/status split ([[ref]]([ref]), a contributor)
* Allow attach of volumes to multiple nodes for vSphere ([[ref]]([ref]), a contributor)


Please see the [Releases Page](https://code.example.com/kubernetes/kubernetes/releases) for older releases.

Release notes of older releases can be found in:
- [CHANGELOG-1.2.md](https://code.example.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.2.md)
- [CHANGELOG-1.3.md](https://code.example.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.3.md)
- [CHANGELOG-1.4.md](https://code.example.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.4.md)
- [CHANGELOG-1.5.md](https://code.example.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.5.md)
- [CHANGELOG-1.6.md](https://code.example.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.6.md)
- [CHANGELOG-1.7.md](https://code.example.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.7.md)
- [CHANGELOG-1.8.md](https://code.example.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.8.md)
