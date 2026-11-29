# Kubernetes Glossary

## Core concepts

- **Cluster** — The set of machines (nodes) running Kubernetes.
- **Node** — A single machine in the cluster that runs workloads.
- **Control plane** — The components that manage the cluster (API server, scheduler, controller-manager, etcd).
- **kubelet** — The agent on each node that runs containers.
- **Namespace** — A virtual partition of the cluster for isolation and organization.
- **API server** — The front door to the cluster; all changes go through it.

## Workloads

- **Pod** — The smallest deployable unit: one or more containers sharing network/storage.
- **Deployment** — Declares desired state for a replicated set of Pods; manages rolling updates and rollbacks.
- **ReplicaSet** — Ensures a specified number of Pod replicas are running (usually managed by a Deployment).
- **StatefulSet** — Like a Deployment but for stateful apps with stable identity and storage.
- **DaemonSet** — Runs one Pod on every (or selected) node.
- **Job** — Runs Pods to completion once.
- **CronJob** — Runs Jobs on a schedule.

## Networking

- **Service** — Stable network endpoint (ClusterIP, NodePort, LoadBalancer) routing to a set of Pods.
- **Ingress** — HTTP(S) routing rules from outside the cluster to Services.
- **Ingress controller** — The component implementing Ingress (e.g. NGINX, Traefik).
- **EndpointSlice** — Tracks the actual Pod IPs behind a Service.
- **NetworkPolicy** — Firewall rules controlling Pod-to-Pod traffic.

## Storage

- **Volume** — Directory accessible to containers in a Pod.
- **PersistentVolume (PV)** — A piece of provisioned storage in the cluster.
- **PersistentVolumeClaim (PVC)** — A request for storage by a workload.
- **StorageClass** — Describes types of storage that can be dynamically provisioned.

## Configuration

- **ConfigMap** — Non-secret key-value configuration.
- **Secret** — Sensitive data (tokens, passwords, keys), base64-encoded.
- **Label** — Key-value tag on objects used for selection.
- **Annotation** — Arbitrary metadata not used for selection.
- **Selector** — Query matching objects by labels.
- **Resource requests/limits** — Minimum guaranteed / maximum allowed CPU & memory.

## Operations

- **kubectl** — CLI for talking to the API server.
- **Manifest** — YAML/JSON declaration of desired state.
- **kustomize / Helm** — Tools for templating and packaging manifests.
- **Rolling update** — Gradual replacement of old Pods with new ones.
- **Rollback** — Returning a Deployment to a previous revision.
- **HorizontalPodAutoscaler (HPA)** — Scales replicas based on metrics.
- **ServiceAccount** — Identity for processes running in Pods.
- **RBAC** — Role-Based Access Control for API permissions.
- **etcd** — The cluster's distributed key-value store of all state.
