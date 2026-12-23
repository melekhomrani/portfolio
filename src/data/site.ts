/**
 * Everything the site says is in this file. Change text here; the components
 * only lay it out.
 *
 * The four services are drawn as lines on a transit map. Each project lists the
 * lines it sits on, and that drives the map, the colours and the "Selected work"
 * diagram.
 */

export type Line = 'infrastructure' | 'delivery' | 'security' | 'operations';

export const lineNames: Record<Line, string> = {
  infrastructure: 'Infrastructure',
  delivery: 'Delivery',
  security: 'Security',
  operations: 'Operations',
};

/** The order used everywhere a set of lines is shown. */
export const lineOrder: Line[] = ['infrastructure', 'delivery', 'security', 'operations'];

export const person = {
  name: 'Melek Homrani',
  role: 'DevSecOps and platform engineer',
  email: 'melekhomrani87@gmail.com',
  linkedin: 'https://www.linkedin.com/in/melekhomrani/',
  github: 'https://github.com/melekhomrani',
  source: 'https://github.com/melekhomrani/portfolio',
};

export const meta = {
  title: 'Melek Homrani, DevSecOps and platform engineer',
  description:
    'I build and secure Azure and Kubernetes platforms: infrastructure as code, GitOps delivery, certificates and access, Kafka and monitoring. Open to freelance projects.',
};

export const hero = {
  title: 'Secure cloud platforms, from commit to\u00a0production.',
  text: 'I’m Melek Homrani, a DevSecOps and platform engineer. I build and secure Azure and Kubernetes platforms, and write the Go services that run on them. Today I do that on Mercedes-Benz projects at Wevioo.',
};

export const services: { line: Line; title: string; text: string; stops: string[] }[] = [
  {
    line: 'infrastructure',
    title: 'Azure environments you can rebuild from code',
    text: 'When environments are set up by hand in the portal, nobody can say exactly what is running. I describe them in code, so every change is reviewed and any environment can be created again.',
    stops: ['Terraform, Pulumi or OpenTofu', 'Virtual networks and NSGs', 'VM Scale Sets', 'Key Vault'],
  },
  {
    line: 'delivery',
    title: 'Releases that go out with a merge',
    text: 'When a release depends on one person and a checklist, it slips. I package your services, build the pipeline and keep the cluster in step with Git, so a release is a merge and a rollback is a revert.',
    stops: ['Docker and Helm', 'GitHub Actions, GitLab CI or Jenkins', 'Argo CD', 'Kubernetes'],
  },
  {
    line: 'security',
    title: 'Certificates and access under control before the audit',
    text: 'Expired certificates, shared credentials and workloads with too many rights are what audits find. I manage certificates from issue to renewal, put single sign-on and roles in front of services, and cut permissions to what is needed.',
    stops: ['PKI and TLS certificates', 'OAuth2 / OIDC with Keycloak', 'Role-based access', 'Policy scanning'],
  },
  {
    line: 'operations',
    title: 'Kafka and monitoring that someone looks after',
    text: 'When customers report problems before your monitoring does, the monitoring needs work. I run and troubleshoot Kafka, and set up metrics, dashboards and alerts that point to the cause.',
    stops: ['Kafka (KRaft)', 'Prometheus and Grafana', 'Datadog', 'Jira Service Management'],
  },
];

export const alsoWrites =
  'Need application code as well? I write services and tooling in Go, and have a full-stack background in Java with Spring Boot, TypeScript, React, Angular and Flutter, on PostgreSQL, MySQL, MongoDB and Redis.';

export const workIntro =
  'These are Mercedes-Benz projects I’ve worked on through my employer, Wevioo. The code is private, so these are short descriptions of the work and what it is built with.';

export const projects: {
  id: string;
  name: string;
  lines: Line[];
  text: string;
  stack: string[];
  status: string;
}[] = [
  {
    id: 'mail-api',
    name: 'Secure Mail API',
    lines: ['delivery', 'security'],
    text: 'A Go service that lets internal platforms send email safely. I developed the API: it relays over SMTP, handles attachments, sanitises personal data, and only accepts callers who are signed in and hold the right role.',
    stack: ['Go', 'REST', 'SMTP', 'OAuth2 / OIDC', 'RBAC'],
    status: 'Completed',
  },
  {
    id: 'container-apps',
    name: 'Mail API on Azure Container Apps',
    lines: ['infrastructure', 'delivery'],
    text: 'Moving that API from a Kubernetes cluster to Azure Container Apps. I built the proof of concept and the non-production environments.',
    stack: ['Azure Container Apps', 'AKS'],
    status: 'Completed',
  },
  {
    id: 'kafka',
    name: 'Kafka platform on Azure',
    lines: ['infrastructure', 'security', 'operations'],
    text: 'A Kafka platform on Azure virtual machines, provisioned with Terraform. I handled administration and troubleshooting, assessed its security and planned the remediation.',
    stack: ['Kafka (KRaft)', 'Terraform', 'Azure', 'TLS'],
    status: 'Completed',
  },
  {
    id: 'hardening',
    name: 'Kubernetes hardening',
    lines: ['delivery', 'security'],
    text: 'Bringing cluster workloads down to least privilege. I reworked the manifests and cleared the findings raised by policy scanning.',
    stack: ['Kubernetes', 'KICS'],
    status: 'Completed',
  },
  {
    id: 'service-desk',
    name: 'Service desk',
    lines: ['operations'],
    text: 'A service desk for platform support requests, built on Jira Service Management.',
    stack: ['Jira Service Management'],
    status: 'Completed',
  },
];

export const experience: { when: string; title: string; where: string; text: string }[] = [
  {
    when: 'Sept 2023 to now',
    title: 'DevSecOps engineer',
    where: 'Wevioo',
    text: 'Mercedes-Benz projects in a multinational team: infrastructure provisioning, certificate lifecycle, identity and access, and cloud-native development in Go.',
  },
  {
    when: 'Aug to Sept 2023',
    title: 'Full-stack developer',
    where: 'Iberis',
    text: 'PDF invoices and quotes, automatic payment reminders and stock management with Laravel and MySQL.',
  },
  {
    when: 'Feb to June 2023',
    title: 'Full-stack developer, internship',
    where: 'ESPRIT',
    text: 'Complaint management for a CRM, built as Spring Boot and Spring Cloud microservices with RabbitMQ, React and Oracle.',
  },
  {
    when: 'June to Aug 2022',
    title: 'Full-stack developer, internship',
    where: 'MSK Technologies',
    text: 'A grammar and spelling correction web app with React, Node.js and MongoDB.',
  },
];

export const education: { when: string; title: string; where: string; text?: string }[] = [
  {
    when: 'Until 2027',
    title: 'Engineering degree, Software and DevOps',
    where: 'ESPRIT, Tunis',
    text: 'Work-study programme, final year. My final project is a self-service cloud platform.',
  },
  {
    when: '2020 to 2023',
    title: 'Bachelor’s degree (Licence), Computer Science',
    where: 'ISAMM, Manouba',
  },
];

export const contact = {
  title: 'Tell me what you run today and what is getting in the way.',
  text: 'A few lines are enough: what you have in place, what needs to change, and by when.',
  subject: 'Project enquiry',
  facts: [
    { label: 'Open to', value: 'Freelance projects, and DevOps, platform or cloud roles' },
    { label: 'Based in', value: 'Tunis, Tunisia (UTC+1), close to European working hours' },
    { label: 'Languages', value: 'English (professional proficiency), French, German and Arabic' },
  ],
};
