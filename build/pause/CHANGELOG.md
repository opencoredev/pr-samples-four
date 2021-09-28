# 3.6

* Support for Windows container images (OS Versions: 2022) was added. ([[ref]]([ref]), a contributor)

# 3.5

* Run the container image as non root user per default ([[ref]]([ref]))

# 3.4.1

* Support for Windows container images (OS Versions: 20H2) was added.([[ref]](https://prs.k8s.io/97322), a contributor)

# 3.4

* Support for Windows container images (OS Versions: 1809, 1903, 1909, 2004) was added. ([[ref]](https://prs.k8s.io/91452), a contributor)

# 3.3

* update debian-base version to v2.1.0 ([[ref]](https://prs.k8s.io/90665), [a contributor]

# 3.2

* The pause container is built with the correct "Architecture" metadata. ([[ref]](https://prs.k8s.io/87954), a contributor)

# 3.1

* The pause container gains a signal handler to clean up orphaned zombie processes. ([[ref]](https://prs.k8s.io/36853), a contributor)
* `pause -v` will return build information for the pause binary. ([[ref]](https://prs.k8s.io/56762), a contributor)

# 3.0

* The pause container was rewritten entirely in C. ([[ref]](https://prs.k8s.io/23009), a contributor)
