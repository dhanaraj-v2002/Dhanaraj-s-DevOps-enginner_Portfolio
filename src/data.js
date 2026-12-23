export const profile = {
  name: "Dhanaraj V",
  initials: "DV",
  role: "DevOps Engineer",
  location: " Current Location: Madurai, Tamil Nadu",
  availability: "Open to opportunities to bangalore, hyderabad, chennai, remote",
  email: "dhanarajv1310@gmail.com",
  phone: "+91 9524579105",
  linkedin: "https://linkedin.com/in/dhanaraj-v-6286ba362",
  github: "https://github.com/dhanaraj-v2002",
  summary: "I build cloud-native platforms and delivery systems that help teams release more often without making production more fragile. Over 4 years across AWS, Google Cloud, and Azure, I’ve worked hands-on with Kubernetes, Terraform, CI/CD, observability, and DevSecOps.",
  impact: [
    { value: "70%", label: "Higher deployment frequency", note: "Built CI/CD pipelines that moved releases from 2 hours to 15 minutes." },
    { value: "99.9%", label: "Uptime SLA", note: "Operated 20+ EKS microservices across multiple Availability Zones." },
    { value: "95%", label: "Fewer provisioning errors", note: "Standardized infrastructure with reusable Terraform modules and remote state." },
    { value: "20%", label: "Lower AWS cloud spend", note: "Used right-sizing, Spot Instances, and autoscaling to reduce cost." }
  ],
  experience: {
    company: "HCL Technologies",
    role: "DevOps Engineer",
    period: "July 2022 — Present",
    highlights: [
      "Built 10+ multi-stage CI/CD pipelines with GitHub Actions and Jenkins, integrating Trivy scans and enabling 50+ automated deployments per month.",
      "Operated 20+ microservices on Amazon EKS across multiple Availability Zones with rolling updates, NGINX Ingress, HPA, and RBAC.",
      "Created reusable Terraform modules with S3 remote state and DynamoDB locking; automated Linux server configuration with Ansible.",
      "Improved observability with Prometheus, Grafana, and CloudWatch; added automated alerts and incident runbooks."
    ],
    stack: ["AWS", "EKS", "Terraform", "GitHub Actions", "Jenkins", "ArgoCD", "Ansible", "Prometheus", "Grafana"]
  },
  projects: [
    {
      number: "01",
      eyebrow: "AWS / CONTINUOUS DELIVERY",
      title: "Automated CI/CD Pipeline on AWS EKS",
      description: "Designed a GitHub-to-EKS release path with CodePipeline and CodeBuild. Container images move through ECR to Kubernetes, while CloudWatch makes build, deployment, and runtime signals visible.",
      tags: ["AWS EKS", "CodePipeline", "CodeBuild", "Docker", "ECR", "CloudWatch"],
      mark: "01 / RELEASE"
    },
    {
      number: "02",
      eyebrow: "AWS / PLATFORM ENGINEERING",
      title: "Terraform EKS Platform with Jenkins and Observability",
      description: "Provisioned AWS networking, IAM, and EKS with Terraform, then automated image build and cluster delivery through Jenkins. Added Prometheus and Grafana dashboards with downtime alerts.",
      tags: ["Terraform", "AWS EKS", "Jenkins", "Prometheus", "Grafana", "Docker"],
      mark: "02 / PLATFORM"
    },
    {
      number: "03",
      eyebrow: "GOOGLE CLOUD / GITOPS",
      title: "GKE Delivery with Terraform and Cloud Build",
      description: "Created a GKE platform with Terraform-managed networking and IAM. Cloud Build builds and publishes container images to Artifact Registry, then deploys on each GitHub change with Cloud Monitoring for cluster health.",
      tags: ["GKE", "Terraform", "Cloud Build", "Artifact Registry", "Cloud Monitoring"],
      mark: "03 / CLOUD"
    }
  ],
  skills: [
    { number: "01", title: "Cloud platforms", items: ["AWS · EC2, VPC, S3, IAM, ALB, EKS, ECR, Lambda, CloudWatch", "Google Cloud Platform", "Microsoft Azure · Azure DevOps, Azure Pipelines"] },
    { number: "02", title: "Containers & orchestration", items: ["Docker · multi-stage builds", "Kubernetes · EKS, Helm, NGINX Ingress", "HPA · RBAC · Amazon ECR"] },
    { number: "03", title: "CI/CD & infrastructure as code", items: ["GitHub Actions · Jenkins · ArgoCD", "AWS CodePipeline · CodeBuild", "Terraform · Ansible · GitOps"] },
    { number: "04", title: "Observability & operations", items: ["Prometheus · Grafana · ELK Stack", "Datadog · AWS CloudWatch", "Alerting · incident response · on-call runbooks"] },
    { number: "05", title: "Security & scripting", items: ["IAM least privilege · RBAC · TLS", "Trivy image scanning · secrets management", "Python · Bash · Linux · AWS CLI · kubectl"] }
  ],
  certificationGroups: [
    {
      name: "Azure",
      code: "AZ",
      theme: "azure",
      certifications: [
        "DevOps Engineer Expert (AZ-400)",
        "Azure Administrator Associate (AZ-104)",
        "Azure Fundamentals (AZ-900)"
      ]
    },
    {
      name: "Google Cloud",
      code: "GCP",
      theme: "google",
      certifications: [
        "Professional Cloud Architect",
        { name: "Professional Cloud DevOps Engineer" },
        { name: "Professional Network Engineer" },
        { name: "Cloud Digital Leader" }
      ]
    },
    {
      name: "AWS",
      code: "AWS",
      theme: "aws",
      certifications: [
        "AWS Generative AI Essentials (Trained Partner)"
      ]
    }
  ],
  education: [
    { degree: "Master of Computer Applications", school: "SASTRA University", period: "2026 — 2028 · Pursuing" },
    { degree: "Bachelor of Computer Applications", school: "Amity University Noida", period: "2023 — 2026" }
  ]
};
