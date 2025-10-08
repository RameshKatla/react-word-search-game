# GitHub Actions Quick Reference

## 🚀 Quick Commands

### Using GitHub CLI

```bash
# List all workflows
gh workflow list

# View workflow runs
gh run list

# Watch a running workflow
gh run watch

# View specific run
gh run view <run-id>

# Trigger workflow manually
gh workflow run <workflow-name>

# Deploy to staging
gh workflow run deploy-k8s.yml -f environment=staging -f image_tag=latest

# Deploy to production
gh workflow run deploy-k8s.yml -f environment=production -f image_tag=v1.0.0
```

### Using Git

```bash
# Create feature branch
git checkout -b feat/feature-name

# Create fix branch
git checkout -b fix/bug-description

# Create release
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# View tags
git tag -l
```

## 📋 Workflow Triggers

| Workflow | Trigger | When it Runs |
|----------|---------|--------------|
| **CI** | `push`, `pull_request` | Every commit, every PR |
| **Docker Build** | `push` to main, `tags`, `manual` | After merge, on tags, manually |
| **K8s Deploy** | `manual`, `workflow_run` | Manual trigger, after Docker build |
| **PR Checks** | `pull_request` | When PR opened/updated |
| **Release** | `tags` v*.*.*, `manual` | When version tag pushed |

## 🏷️ Conventional Commits

| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat: add word difficulty levels` |
| `fix` | Bug fix | `fix: resolve grid rendering issue` |
| `docs` | Documentation | `docs: update API documentation` |
| `style` | Code style | `style: format code with prettier` |
| `refactor` | Code refactoring | `refactor: simplify word placement logic` |
| `test` | Tests | `test: add unit tests for grid` |
| `chore` | Maintenance | `chore: update dependencies` |
| `perf` | Performance | `perf: optimize grid rendering` |
| `ci` | CI/CD | `ci: add deployment workflow` |
| `build` | Build system | `build: update webpack config` |
| `revert` | Revert commit | `revert: undo previous commit` |

## 🔐 Required Secrets

| Secret | Purpose | How to Get |
|--------|---------|------------|
| `KUBE_CONFIG` | K8s deployment | `cat ~/.kube/config \| base64` |
| `GITHUB_TOKEN` | Docker push | Auto-provided by GitHub |

## 🌍 Environments

| Environment | Namespace | Replicas | Usage |
|-------------|-----------|----------|-------|
| **staging** | `wordsearch` | 2F + 3B | Testing, development |
| **production** | `wordsearch-prod` | 3F + 3B | Production deployment |

*F = Frontend, B = Backend*

## 📦 Docker Images

### Image Tags
- `latest` - Latest from main branch
- `main` - Current main branch
- `v1.0.0` - Release version
- `main-abc1234` - Branch + commit SHA

### Image Locations
```
ghcr.io/<username>/wordsearch-frontend:latest
ghcr.io/<username>/wordsearch-backend:latest
```

## 🔍 Troubleshooting

### Workflow Failed
```bash
# View logs
gh run view <run-id> --log

# Re-run failed jobs
gh run rerun <run-id> --failed

# Cancel running workflow
gh run cancel <run-id>
```

### Docker Issues
```bash
# Login to GHCR
echo $GITHUB_TOKEN | docker login ghcr.io -u $USERNAME --password-stdin

# Pull image
docker pull ghcr.io/<username>/wordsearch-frontend:latest

# Test locally
docker run -p 3000:3000 ghcr.io/<username>/wordsearch-frontend:latest
```

### Kubernetes Issues
```bash
# Check pods
kubectl get pods -n wordsearch

# View logs
kubectl logs -l app=wordsearch-frontend -n wordsearch

# Describe pod
kubectl describe pod <pod-name> -n wordsearch

# Rollback deployment
kubectl rollout undo deployment/wordsearch-frontend -n wordsearch

# Check rollout status
kubectl rollout status deployment/wordsearch-frontend -n wordsearch
```

## 📊 Monitoring

### Check Workflow Status
```bash
# Via GitHub CLI
gh run list --workflow=ci.yml
gh run list --workflow=docker-build.yml

# Via Web
# Go to: https://github.com/<username>/<repo>/actions
```

### Check Deployment
```bash
# Deployments
kubectl get deployments -n wordsearch

# Services
kubectl get services -n wordsearch

# HPA
kubectl get hpa -n wordsearch

# Events
kubectl get events -n wordsearch --sort-by='.lastTimestamp'
```

## 🎯 Common Tasks

### Create a PR
```bash
git checkout -b feat/new-feature
# Make changes
git add .
git commit -m "feat: add new feature"
git push origin feat/new-feature
gh pr create --title "feat: add new feature" --body "Description"
```

### Merge and Deploy
```bash
# Merge PR (via GitHub UI or CLI)
gh pr merge <pr-number> --merge

# Wait for Docker build to complete
gh run watch

# Deploy to staging
gh workflow run deploy-k8s.yml -f environment=staging

# Test in staging
kubectl get pods -n wordsearch

# Deploy to production
gh workflow run deploy-k8s.yml -f environment=production -f image_tag=latest
```

### Create Release
```bash
# Tag the release
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0

# Workflow automatically:
# 1. Creates GitHub release
# 2. Generates changelog
# 3. Builds Docker images with v1.0.0 tag

# Deploy the release
gh workflow run deploy-k8s.yml -f environment=production -f image_tag=v1.0.0
```

## 📚 Documentation Links

- **[Full Documentation](.github/WORKFLOWS.md)** - Complete workflow guide
- **[Setup Guide](.github/SETUP.md)** - Getting started
- **[Summary](.github/CI-CD-SUMMARY.md)** - Implementation summary
- **[README](../README.md)** - Project overview

## ⚡ Keyboard Shortcuts (GitHub Web)

| Shortcut | Action |
|----------|--------|
| `g` + `a` | Go to Actions tab |
| `g` + `i` | Go to Issues |
| `g` + `p` | Go to Pull requests |
| `?` | Show all shortcuts |

## 🔔 Notifications

### Enable Notifications
1. GitHub Settings → Notifications
2. Under "Actions": Choose notification preferences
3. Options:
   - All workflow runs
   - Failed workflows only
   - Customize per-workflow

### Slack/Discord (Optional)
Add webhook URLs to repository secrets:
- `SLACK_WEBHOOK`
- `DISCORD_WEBHOOK`

## ✅ Checklist Before Deploying

- [ ] All tests passing in CI
- [ ] PR approved and merged
- [ ] Docker images built successfully
- [ ] Deployed to staging
- [ ] Tested in staging environment
- [ ] Rollback plan ready
- [ ] Production deployment scheduled
- [ ] Team notified
- [ ] Monitoring alerts configured
- [ ] Documentation updated

---

**💡 Tip:** Bookmark this page for quick reference during development!
