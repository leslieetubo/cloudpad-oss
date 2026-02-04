// Kubernetes Icons
// Sourced from https://github.com/kubernetes/community/tree/master/icons
// All rights reserved to The Kubernetes Authors

// Infrastructure
import NodeIcon from '../assets/icons/kubernetes/infrastructure_components/unlabeled/node.svg';

// Resources
import PodIcon from '../assets/icons/kubernetes/resources/unlabeled/pod.svg';
import ServiceIcon from '../assets/icons/kubernetes/resources/unlabeled/svc.svg';
import DeploymentIcon from '../assets/icons/kubernetes/resources/unlabeled/deploy.svg';
import ReplicaSetIcon from '../assets/icons/kubernetes/resources/unlabeled/rs.svg';
import StatefulSetIcon from '../assets/icons/kubernetes/resources/unlabeled/sts.svg';
import DaemonSetIcon from '../assets/icons/kubernetes/resources/unlabeled/ds.svg';
import JobIcon from '../assets/icons/kubernetes/resources/unlabeled/job.svg';
import CronJobIcon from '../assets/icons/kubernetes/resources/unlabeled/cronjob.svg';
import IngressIcon from '../assets/icons/kubernetes/resources/unlabeled/ing.svg';
import ConfigMapIcon from '../assets/icons/kubernetes/resources/unlabeled/cm.svg';
import SecretIcon from '../assets/icons/kubernetes/resources/unlabeled/secret.svg';
import VolIcon from '../assets/icons/kubernetes/resources/unlabeled/vol.svg';
import PVIcon from '../assets/icons/kubernetes/resources/unlabeled/pv.svg';
import PVCIcon from '../assets/icons/kubernetes/resources/unlabeled/pvc.svg';
import StorageClassIcon from '../assets/icons/kubernetes/resources/unlabeled/sc.svg';
import NamespaceIcon from '../assets/icons/kubernetes/resources/unlabeled/ns.svg';
import LimitRangeIcon from '../assets/icons/kubernetes/resources/unlabeled/limits.svg';
import QuotaIcon from '../assets/icons/kubernetes/resources/unlabeled/quota.svg';
import HPAIcon from '../assets/icons/kubernetes/resources/unlabeled/hpa.svg';
import NetPolIcon from '../assets/icons/kubernetes/resources/unlabeled/netpol.svg';
import ServiceAccountIcon from '../assets/icons/kubernetes/resources/unlabeled/sa.svg';
import RoleIcon from '../assets/icons/kubernetes/resources/unlabeled/role.svg';
import RoleBindingIcon from '../assets/icons/kubernetes/resources/unlabeled/rb.svg';
import ClusterRoleIcon from '../assets/icons/kubernetes/resources/unlabeled/c-role.svg';
import ClusterRoleBindingIcon from '../assets/icons/kubernetes/resources/unlabeled/crb.svg';
import EndpointIcon from '../assets/icons/kubernetes/resources/unlabeled/ep.svg';

export const kubernetesIcons: Record<string, string> = {
    'node': NodeIcon,
    'pod': PodIcon,
    'service': ServiceIcon,
    'deployment': DeploymentIcon,
    'replicaset': ReplicaSetIcon,
    'statefulset': StatefulSetIcon,
    'daemonset': DaemonSetIcon,
    'job': JobIcon,
    'cronjob': CronJobIcon,
    'ingress': IngressIcon,
    'configmap': ConfigMapIcon,
    'secret': SecretIcon,
    'volume': VolIcon,
    'persistentvolume': PVIcon,
    'pvc': PVCIcon,
    'storageclass': StorageClassIcon,
    'namespace': NamespaceIcon,
    'limitrange': LimitRangeIcon,
    'resourcequota': QuotaIcon,
    'hpa': HPAIcon,
    'networkpolicy': NetPolIcon,
    'serviceaccount': ServiceAccountIcon,
    'role': RoleIcon,
    'rolebinding': RoleBindingIcon,
    'clusterrole': ClusterRoleIcon,
    'clusterrolebinding': ClusterRoleBindingIcon,
    'endpoint': EndpointIcon
};
