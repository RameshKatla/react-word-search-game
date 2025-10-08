# GitHub Actions Setup Guide

This guide will help you configure GitHub Actions for your Word Search Game repository.

## 📋 Prerequisites

Before enabling GitHub Actions, ensure you have:

1. **GitHub Repository**: Your code pushed to GitHub
2. **Kubernetes Cluster**: A K8s cluster for deployment (optional)
3. **GitHub Account**: With admin access to the repository

## 🚀 Quick Setup

### Step 1: Update Workflow Files

Replace `YOUR_USERNAME` in README.md badge URLs with your GitHub username:

```bash
# In README.md, update these lines:
[![CI](https://github.com/YOUR_USERNAME/react-word-search-game/...
```

Replace with:
```bash
[![CI](https://github.com/your-actual-username/react-word-search-game/...
```

### Step 2: Enable GitHub Actions

1. Go to your repository on GitHub
2. Click on **Settings** tab
3. Click on **Actions** → **General** in the left sidebar
4. Under "Actions permissions":
   - Select **Allow all actions and reusable workflows**
5. Under "Workflow permissions":
   - Select **Read and write permissions**
   - Check **Allow GitHub Actions to create and approve pull requests**
6. Click **Save**

### Step 3: Configure Secrets (for Kubernetes Deployment)

#### Required Secrets

1. **KUBE_CONFIG** (for K8s deployment only)

   **Generate kubeconfig:**
   ```bash
   # For Minikube
   kubectl config view --flatten --minify > kubeconfig.yaml
   
   # Encode to base64
   cat kubeconfig.yaml | base64 | pbcopy  # macOS
   cat kubeconfig.yaml | base64 -w 0      # Linux
   ```

   **Add to GitHub:**
   1. Go to **Settings** → **Secrets and variables** → **Actions**
   2. Click **New repository secret**
   3. Name: `KUBE_CONFIG`
   4. Value: Paste the base64 encoded kubeconfig
   5. Click **Add secret**

#### Optional Secrets

1. **SLACK_WEBHOOK** (for Slack notifications)
   - Get webhook URL from Slack settings
   - Add as repository secret

2. **DISCORD_WEBHOOK** (for Discord notifications)
   - Get webhook URL from Discord settings
   - Add as repository secret

### Step 4: Enable GitHub Container Registry

1. Go to **Settings** → **Packages**
2. Under "Package settings":
   - Enable **Improved container support**
3. Make sure your personal access token has `write:packages` permission

### Step 5: Configure Environments (Optional)

Create separate environments for staging and production:

1. Go to **Settings** → **Environments**
2. Click **New environment**
3. Name: `staging`
4. Click **Configure environment**
5. (Optional) Add protection rules:
   - Required reviewers
   - Wait timer
   - Deployment branches
6. Repeat for `production` environment

**Environment Protection Rules (Recommended for Production):**
- ✅ Required reviewers: 1-2 reviewers
- ✅ Wait timer: 5 minutes
- ✅ Deployment branches: Only `main` branch

### Step 6: Update Dependabot Configuration

In `.github/dependabot.yml`, update reviewer usernames:

```yaml
# Remove or keep as is - reviewers field is optional
# GitHub will assign reviewers based on CODEOWNERS file
```

### Step 7: Create CODEOWNERS File (Optional)

Create `.github/CODEOWNERS`:

```bash
# Default owners for everything
*       @your-username

# Frontend code
/frontend/  @frontend-team-username

# Backend code
/backend/   @backend-team-username

# Infrastructure
/k8s/       @devops-team-username
/docker-*   @devops-team-username

# CI/CD workflows
/.github/   @devops-team-username
```

## ✅ Verification

### Test CI Workflow

1. **Push a commit** to any branch:
   ```bash
   git add .
   git commit -m "test: verify CI workflow"
   git push
   ```

2. **Check Actions tab**:
   - Go to **Actions** tab in GitHub
   - Verify "CI - Test & Build" workflow runs
   - Check for green checkmarks

### Test Docker Build Workflow

1. **Push to main branch**:
   ```bash
   git checkout main
   git merge your-feature-branch
   git push origin main
   ```

2. **Verify in Actions**:
   - Check "Docker Build & Push" workflow runs
   - Images should appear in Packages section

### Test Kubernetes Deployment

1. **Trigger manually**:
   - Go to **Actions** tab
   - Click "Deploy to Kubernetes"
   - Click "Run workflow"
   - Select environment: `staging`
   - Select image tag: `latest`
   - Click "Run workflow"

2. **Verify deployment**:
   ```bash
   kubectl get pods -n wordsearch
   kubectl get services -n wordsearch
   ```

## 🔧 Troubleshooting

### Workflow Permissions Error

**Error:** `Resource not accessible by integration`

**Solution:**
1. Go to **Settings** → **Actions** → **General**
2. Under "Workflow permissions":
   - Select **Read and write permissions**
3. Click **Save**

### Docker Push Failed

**Error:** `denied: permission_denied`

**Solution:**
1. Verify GitHub token has `write:packages` permission
2. Check if GITHUB_TOKEN is correctly used in workflow
3. Ensure package visibility is set to public/private as needed

### Kubernetes Deployment Failed

**Error:** `Unable to connect to the server`

**Solution:**
1. Verify KUBE_CONFIG secret is correctly set
2. Test kubeconfig locally:
   ```bash
   kubectl --kubeconfig=kubeconfig.yaml cluster-info
   ```
3. Ensure cluster is accessible from GitHub Actions runners
4. For local clusters (minikube), use tunneling or expose publicly

### Image Pull Error in K8s

**Error:** `ErrImagePull` or `ImagePullBackOff`

**Solution:**
1. Create image pull secret:
   ```bash
   kubectl create secret docker-registry ghcr-secret \
     --docker-server=ghcr.io \
     --docker-username=YOUR_USERNAME \
     --docker-password=YOUR_GITHUB_TOKEN \
     --namespace=wordsearch
   ```
2. Verify images are public or pull secret is configured
3. Check image name format: `ghcr.io/username/image:tag`

## 📊 Monitoring Workflows

### View Workflow Runs

```bash
# Using GitHub CLI
gh run list
gh run view <run-id>
gh run watch <run-id>

# View logs
gh run view <run-id> --log
```

### Workflow Status Badges

Add badges to your README to show workflow status:

```markdown
[![CI](https://github.com/username/repo/actions/workflows/ci.yml/badge.svg)](https://github.com/username/repo/actions/workflows/ci.yml)
```

### Notifications

**Enable email notifications:**
1. Go to **Settings** (personal) → **Notifications**
2. Under "Actions":
   - Check **Send notifications for failed workflows only**

**Slack/Discord integration:**
- Add webhook URL to repository secrets
- Workflows will post notifications automatically

## 🎯 Best Practices

1. **Test locally first** before pushing
2. **Use feature branches** and create PRs
3. **Review CI results** before merging
4. **Keep secrets secure** and rotate regularly
5. **Monitor workflow runs** for failures
6. **Use staging** before production deployments
7. **Document changes** in commit messages
8. **Follow Conventional Commits** format

## 📚 Next Steps

1. **Configure branch protection rules**
   - Require PR reviews
   - Require status checks to pass
   - Require branches to be up to date

2. **Set up notifications**
   - Slack workspace integration
   - Discord server webhook
   - Email notifications

3. **Configure security**
   - Enable security alerts
   - Enable Dependabot security updates
   - Review and approve Dependabot PRs

4. **Optimize workflows**
   - Cache dependencies
   - Run jobs in parallel
   - Use self-hosted runners (optional)

## 🤝 Getting Help

- **GitHub Actions Docs**: https://docs.github.com/en/actions
- **Workflow Documentation**: See [WORKFLOWS.md](WORKFLOWS.md)
- **Issues**: Create an issue in the repository
- **Discussions**: Use GitHub Discussions for questions

## 📝 Checklist

- [ ] Updated README badges with correct username
- [ ] Enabled GitHub Actions in repository settings
- [ ] Configured KUBE_CONFIG secret (if deploying to K8s)
- [ ] Enabled write permissions for workflows
- [ ] Created staging and production environments
- [ ] Updated CODEOWNERS file
- [ ] Tested CI workflow with a commit
- [ ] Verified Docker images build correctly
- [ ] Tested K8s deployment (if applicable)
- [ ] Enabled Dependabot updates
- [ ] Set up branch protection rules
- [ ] Configured notifications (optional)

✅ **Once complete, your CI/CD pipeline is ready to use!**
