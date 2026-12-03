# AWS IAM, S3 Security & GitLab CI/CD Projects

A collection of hands-on AWS and GitLab CI/CD projects focused on cloud security, IAM permissions, S3 access control, OIDC authentication, and automated website deployments.

## What I Practiced — AWS IAM & S3 Security

- Created and worked with IAM users, groups, and roles to understand how AWS identities receive permissions.
- Applied the principle of least privilege by granting only the permissions required for specific S3 operations.
- Practiced S3 bucket-level and object-level permissions, including `s3:ListBucket` and `s3:GetObject`.
- Restricted S3 access to specific object prefixes using the `s3:prefix` condition and prefix-scoped object permissions.
- Tested implicit deny by attempting S3 operations that were not granted by any IAM policy.
- Tested explicit deny and verified that an explicit `Deny` overrides an existing `Allow`.

---

## GitLab CI/CD — Automated AWS S3 Deployments

Built two practical projects to learn how GitLab CI/CD can securely automate website deployments to Amazon S3.

### Shared Technology Stack

- GitLab CI/CD
- Amazon Web Services (AWS)
- Amazon S3
- AWS IAM
- GitLab OpenID Connect (OIDC)
- AWS Security Token Service (STS)
- AWS CLI
- HTML and CSS

**AWS Region:** Asia Pacific (Mumbai) — `ap-south-1`

### Shared AWS Infrastructure

Both projects reuse the same AWS resources:

- Private S3 bucket: `gitlab-s3-cicd-learning-2026`
- IAM OIDC Identity Provider: `https://gitlab.com`
- IAM deployment role: `GitLabS3DeploymentRole`
- IAM policy: `GitLabS3DeploymentPolicy`

The IAM policy grants only the required permissions:

- `s3:ListBucket`
- `s3:PutObject`

The IAM trust policy restricts role assumption to the specified GitLab project and the `main` branch.

### Project 1 — Automated Single-Page Website Deployment

**Objective:** Deploy a simple HTML website to Amazon S3 automatically using GitLab CI/CD.

**Website structure:**

```text
website/
└── index.html
```

**Implementation:**

1. Created an S3 bucket with public access blocked and SSE-S3 encryption enabled.
2. Configured AWS IAM OIDC authentication for GitLab.
3. Created a restricted IAM role and attached a custom S3 deployment policy.
4. Configured the `AWS_ROLE_ARN` GitLab CI/CD variable.
5. Created a GitLab deployment job using AWS CLI.
6. Used OIDC to obtain temporary AWS credentials.
7. Uploaded website files to the S3 bucket automatically.
8. Updated the homepage and verified the redeployment.

**S3 deployment destination:**

```text
s3://gitlab-s3-cicd-learning-2026/
```

**Result:** Successfully deployed the website and verified the uploaded HTML file and subsequent content update in S3.

### Project 2 — Automated Multi-Page Website Deployment

**Objective:** Extend the deployment workflow to support multiple website files while keeping Project 1's deployment intact.

**Website structure:**

```text
website-project-2/
├── index.html
├── about.html
└── style.css
```

**Implementation:**

1. Created a separate folder for the second website.
2. Developed a homepage, About page, and shared CSS stylesheet.
3. Added a second S3 upload command to the existing GitLab deployment job.
4. Used AWS CLI with the `--recursive` option to upload all website files.
5. Deployed the second website to a separate S3 prefix.
6. Updated the homepage heading and verified automatic redeployment.

**S3 deployment destination:**

```text
s3://gitlab-s3-cicd-learning-2026/project-2/
```

**Result:** Successfully deployed all three website files and verified the updated homepage content in S3.

---

## CI/CD Deployment Workflow

Both projects follow this automated workflow:

```text
Developer commits changes to GitLab
              |
              v
      GitLab CI/CD Pipeline
              |
              v
       AWS OIDC Authentication
              |
              v
       AWS IAM Role Assumption
              |
              v
      Temporary AWS Credentials
              |
              v
       AWS CLI S3 Deployment
              |
              v
          Amazon S3
```

## Security Practices Implemented

- Used GitLab OIDC instead of storing long-lived AWS access keys.
- Restricted IAM role assumption to a specific GitLab project and branch.
- Followed the principle of least privilege for S3 permissions.
- Kept the S3 bucket private with all public access blocked.
- Enabled server-side encryption using SSE-S3.
- Used a protected GitLab CI/CD variable for the AWS role ARN.
- Avoided granting unnecessary delete or administrative permissions.

## Key Learnings

Through these hands-on projects, I practised:

- Understanding IAM users, groups, roles, and policies.
- Applying bucket-level and object-level S3 permissions.
- Understanding implicit deny and explicit deny.
- Configuring GitLab CI/CD deployment jobs.
- Understanding GitLab OIDC authentication with AWS.
- Using AWS STS to obtain temporary credentials.
- Deploying single-page and multi-page websites to S3.
- Automating deployments when changes are committed to GitLab.
- Using separate S3 prefixes to organize multiple deployments.
- Verifying deployment results and reviewing AWS security settings.

## Cleanup and Cost Considerations

- Reused the same S3 bucket, IAM role, IAM policy, and OIDC provider for both projects.
- Avoided creating EC2 instances, NAT Gateways, and Load Balancers.
- Kept the S3 bucket private.
- Reviewed bucket encryption, IAM permissions, trust relationships, and GitLab variables after completing the projects.
