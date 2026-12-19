export type FlowStage = {
  id: string
  label: string
  detail: string
}

export type StackLayer = {
  id: string
  title: string
  subtitle: string
  detail: string
  concepts: string[]
}

export type ExploredTool = {
  id: string
  name: string
  role: string
  points: string[]
}

export const linuxProfile = {
  title: 'My computing environment',
  summary:
    'I have used Linux — including Kali Linux — since 11th standard, not as a short-lived install. It is my everyday OS for development, coursework, and technical experimentation.',
  lines: [
    { prompt: 'environment', value: 'Kali Linux — primary workstation OS (declared)' },
    { prompt: 'engagement', value: 'Terminal-first development; shell workflows since 11th standard' },
    { prompt: 'practice', value: 'Filesystem navigation, packages, permissions, processes, networking CLI tools' },
    { prompt: 'scope', value: 'Daily user and developer — not claimed kernel or enterprise admin work' },
  ],
} as const

export const networkFlowStages: FlowStage[] = [
  {
    id: 'client',
    label: 'Client',
    detail: 'An application issues a request — for example a browser asking for a site over HTTPS.',
  },
  {
    id: 'dns',
    label: 'DNS',
    detail: 'A hostname is resolved to an IP address so the client knows which server to reach.',
  },
  {
    id: 'route',
    label: 'Router / path',
    detail: 'Packets are forwarded across subnets toward the destination using routing and switching.',
  },
  {
    id: 'server',
    label: 'Server',
    detail: 'A listening service on a host and port accepts the connection and handles the request.',
  },
  {
    id: 'response',
    label: 'Response',
    detail: 'The reply travels back through the network stack to the client that started the exchange.',
  },
]

export const tcpIpLayers: FlowStage[] = [
  {
    id: 'app',
    label: 'Application',
    detail: 'HTTP, DNS, and the protocols users and developers actually interact with.',
  },
  {
    id: 'transport',
    label: 'Transport',
    detail: 'TCP and UDP deliver data between endpoints with ports, reliability, or speed trade-offs.',
  },
  {
    id: 'internet',
    label: 'Internet',
    detail: 'IP addressing, routing, and the path packets take across networks.',
  },
  {
    id: 'link',
    label: 'Network access',
    detail: 'Frames, MAC addresses, ARP, switches, and the local link to the wire or radio.',
  },
]

export const engineeringStack: StackLayer[] = [
  {
    id: 'app',
    title: 'Application layer',
    subtitle: 'React · Python · FastAPI · Node.js',
    detail: 'Interfaces and services where problems become code — my project and internship work lives here.',
    concepts: ['REST APIs', 'Auth', 'RAG pipelines', 'Web clients'],
  },
  {
    id: 'test',
    title: 'Testing layer',
    subtitle: 'Unit tests · automated validation',
    detail:
      'Writing code is only part of engineering. I explore unit tests, assertions, isolation, and running checks in CI — without claiming full coverage on every repo.',
    concepts: ['Test cases', 'Mocks (concepts)', 'Regression checks', 'CI hooks'],
  },
  {
    id: 'container',
    title: 'Containerization',
    subtitle: 'Docker · images · Compose',
    detail:
      'Containers package dependencies and runtime so environments reproduce. I have built images, written Dockerfiles, and used Compose in project work (e.g. NutriMind).',
    concepts: ['Images & layers', 'Dockerfiles', 'Port mapping', 'Env vars'],
  },
  {
    id: 'automation',
    title: 'Automation',
    subtitle: 'Jenkins · GitHub Actions · CI/CD concepts',
    detail:
      'Explored automated builds, pipeline stages, and workflow YAML — learning how delivery consistency is designed, not assuming production pipeline ownership.',
    concepts: ['CI stages', 'Workflow triggers', 'Build + test gates'],
  },
  {
    id: 'network',
    title: 'Networking',
    subtitle: 'TCP/IP · DNS · HTTP · ports',
    detail:
      'Computer networks are a sustained interest: how hosts find each other, how packets move, and how applications sit on top of the stack.',
    concepts: ['Subnetting', 'NAT / firewalls', 'Client–server', 'Troubleshooting mindset'],
  },
  {
    id: 'os',
    title: 'Operating system',
    subtitle: 'Linux · processes · services',
    detail:
      'Years of Linux use ground development in real filesystems, permissions, packages, and CLI networking tools.',
    concepts: ['systemd / services', 'Permissions', 'Shell workflows'],
  },
  {
    id: 'inspect',
    title: 'Inspection & exposure',
    subtitle: 'Capture · scan · review · tunnel',
    detail:
      'Tools explored to see how systems communicate from the outside — not penetration testing or professional security work.',
    concepts: ['Wireshark captures', 'Nmap discovery', 'Burp HTTP view', 'ngrok tunnels'],
  },
]

export const deliveryStages: FlowStage[] = [
  { id: 'commit', label: 'Commit', detail: 'Source changes land in version control and trigger automation.' },
  { id: 'build', label: 'Build', detail: 'Dependencies install and artifacts compile in a reproducible environment.' },
  { id: 'test', label: 'Unit tests', detail: 'Automated checks exercise components before promotion.' },
  { id: 'validate', label: 'Validate', detail: 'Quality gates decide whether the change is safe to ship further.' },
  { id: 'deploy', label: 'Deploy', detail: 'Container or runtime promotion — explored conceptually and in learning setups.' },
]

export const outsideInTools: ExploredTool[] = [
  {
    id: 'wireshark',
    name: 'Wireshark',
    role: 'Traffic inspection',
    points: ['Packet capture', 'Protocol fields', 'Following conversations between hosts'],
  },
  {
    id: 'nmap',
    name: 'Nmap',
    role: 'Network discovery',
    points: ['Host discovery', 'Port and service identification', 'Understanding exposure — lab and learning contexts'],
  },
  {
    id: 'burp',
    name: 'Burp Suite',
    role: 'Web application review',
    points: ['HTTP request/response editing', 'Proxy workflow for testing', 'Seeing app–server behavior clearly'],
  },
  {
    id: 'ngrok',
    name: 'ngrok',
    role: 'Tunneling',
    points: ['Exposing local dev servers', 'Remote callbacks during integration tests', 'Understanding inbound reachability'],
  },
  {
    id: 'kali',
    name: 'Kali Linux',
    role: 'Environment',
    points: ['Security-oriented distribution', 'Networking utilities bundled with daily development use'],
  },
]

export const systemsDisclaimer =
  'These layers describe how I think about interconnected engineering — not a single production system that uses every tool at once.'