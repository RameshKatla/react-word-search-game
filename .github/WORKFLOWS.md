# GitHub Actions Workflows Documentation

This document provides comprehensive information about the CI/CD workflows implemented for the Word Search Game project.

## 📋 Overview

The project uses GitHub Actions for automated testing, building, and deployment. The workflows are designed to:
- Ensure code quality and security
- Build and test Docker images
- Deploy to Kubernetes clusters
- Automate releases

## 🔄 Workflows

### 1. CI - Test & Build (`ci.yml`)

**Trigger:** Push to `main`/`develop` branches, Pull Requests

**Purpose:** Continuous Integration checks for both frontend and backend

**Jobs:**
- **frontend-ci**: Runs ESLint, builds the React application with Tailwind CSS
- **backend-ci**: Checks Python code, tests FastAPI application
- **security-scan**: Runs Trivy vulnerability scanner
- **ci-summary**: Aggregates results and reports status

**Usage:**
```bash
# Automatically runs on every push and PR
# No manual action required
```

**Artifacts:**
- Frontend build output (retained for 7 days)

---

### 2. Docker Build & Push (`docker-build.yml`)

**Trigger:** Push to `main` branch, Tags (`v*`), Manual dispatch

**Purpose:** Build multi-platform Docker images and push to GitHub Container Registry

**Jobs:**
- **build-frontend**: Builds and pushes frontend image
- **build-backend**: Builds and pushes backend image
- **scan-images**: Scans images for vulnerabilities
- **docker-compose-test**: Tests images with docker-compose
- **build-summary**: Reports build status

**Container Registry:** `ghcr.io/<username>/wordsearch-frontend` and `wordsearch-backend`

**Image Tags:**
- `latest` (from main branch)
- `<branch-name>` (from other branches)
- `v1.0.0` (from git tags)
- `<branch>-<sha>` (commit-based)

**Manual Trigger:**
```bash
# Go to Actions tab > Docker Build & Push > Run workflow
# Select environment: production or staging
```

---

### 3. Deploy to Kubernetes (`deploy-k8s.yml`)

**Trigger:** Manual dispatch, Completed Docker Build workflow

**Purpose:** Deploy application to Kubernetes cluster

**Jobs:**
- **deploy**: Updates K8s manifests and deploys to cluster
- **rollback**: Automatically rolls back on failure
- **deployment-summary**: Generates deployment report

**Environments:**
- **Staging** (default): `wordsearch` namespace, 2 frontend + 3 backend replicas
- **Production**: `wordsearch-prod` namespace, 3 frontend + 3 backend replicas

**Prerequisites:**
1. Set up Kubernetes cluster
2. Add `KUBE_CONFIG` secret to GitHub (base64 encoded kubeconfig)
3. Ensure cluster has access to pull images from GHCR

**Manual Deploy:**
```bash
# Go to Actions tab > Deploy to Kubernetes > Run workflow
# Select:
#   - Environment: staging or production
#   - Image tag: latest, v1.0.0, or custom
```

**Deployment Steps:**
1. Updates Kubernetes manifests with new image tags
2. Creates namespace and image pull secrets
3. Applies all K8s resources
4. Waits for rollout to complete
5. Runs smoke tests
6. Annotates deployments with change cause

**Rollback:**
- Automatic rollback on deployment failure
- Manual rollback: `kubectl rollout undo deployment/wordsearch-frontend -n <namespace>`

---

### 4. Pull Request Checks (`pr-checks.yml`)

**Trigger:** Pull Request opened, synchronized, or reopened

**Purpose:** Automated PR validation and code review

**Jobs:**
- **pr-validation**: Validates PR title follows Conventional Commits
- **changed-files**: Detects which parts of the codebase changed
- **frontend-check**: Runs frontend checks if frontend files changed
- **backend-check**: Runs backend checks if backend files changed
- **docker-check**: Lints Dockerfiles if Docker files changed
- **k8s-check**: Validates K8s manifests if K8s files changed
- **pr-summary**: Generates comprehensive PR check summary

**PR Title Format:**
```
feat: add new feature
fix: bug fix
docs: documentation changes
style: code style changes
refactor: code refactoring
test: add or update tests
chore: maintenance tasks
perf: performance improvements
ci: CI/CD changes
build: build system changes
revert: revert previous commit
```

**Features:**
- Automated labeling
- Bundle size reporting
- Security scanning
- Dockerfile linting
- Kubernetes manifest validation

---

### 5. Release (`release.yml`)

**Trigger:** Push tags (`v*.*.*`), Manual dispatch

**Purpose:** Create GitHub releases with changelog and artifacts

**Jobs:**
- **create-release**: Generates changelog and creates release
- **notify-release**: Sends release notifications

**Release Process:**
1. Generates changelog from git commits
2. Groups changes by type (features, fixes, docs, etc.)
3. Builds frontend artifacts
4. Creates GitHub release with notes and artifacts
5. Triggers Docker build for release tag

**Creating a Release:**

**Option 1: Git Tag**
```bash
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

**Option 2: Manual Dispatch**
```bash
# Go to Actions tab > Release > Run workflow
# Enter version: v1.0.0
```

**Release Artifacts:**
- Frontend build tarball
- Full changelog
- Automated release notes

---

## 🔐 Required Secrets

Configure these secrets in GitHub repository settings:

### For Docker Build & Push:
- `GITHUB_TOKEN` (automatically provided by GitHub)

### For Kubernetes Deployment:
- `KUBE_CONFIG`: Base64-encoded Kubernetes config file
  ```bash
  cat ~/.kube/config | base64 | pbcopy
  ```

### Optional (for notifications):
- `SLACK_WEBHOOK`: Slack webhook URL for notifications
- `DISCORD_WEBHOOK`: Discord webhook URL for notifications

---

## 🎯 Workflow Dependencies

```
┌─────────────┐
│   Push/PR   │
└──────┬──────┘
       │
       ├────> CI Workflow ────> Tests & Build
       │
       └────> PR Checks ────> Validation
                │
                └────> Ready to Merge

┌─────────────┐
│ Push to main│
└──────┬──────┘
       │
       └────> Docker Build ────> Build Images ────> Deploy to K8s
                                      │
                                      └────> GHCR Registry

┌─────────────┐
│  Git Tag    │
└──────┬──────┘
       │
       ├────> Release ────> Create Release
       │
       └────> Docker Build ────> Tagged Images
```

---

## 🚀 Deployment Flow

### Staging Deployment
1. **Commit changes** to `develop` or feature branch
2. **CI runs** automatically (tests, linting, build)
3. **Create PR** to `main` branch
4. **PR checks** run automatically
5. **Merge PR** after approval
6. **Docker images** build automatically
7. **Deploy to staging** manually or automatically
   ```bash
   # Manual: Actions > Deploy to Kubernetes > staging
   ```

### Production Deployment
1. **Create release tag**
   ```bash
   git tag -a v1.0.0 -m "Production release"
   git push origin v1.0.0
   ```
2. **Release workflow** creates GitHub release
3. **Docker images** build with release tag
4. **Deploy to production** manually
   ```bash
   # Manual: Actions > Deploy to Kubernetes > production > v1.0.0
   ```

---

## 📊 Monitoring Workflows

### View Workflow Runs
```bash
# GitHub CLI
gh run list
gh run view <run-id>
gh run watch <run-id>
```

### Check Deployment Status
```bash
kubectl get deployments -n wordsearch
kubectl get pods -n wordsearch
kubectl rollout status deployment/wordsearch-frontend -n wordsearch
```

### View Logs
```bash
kubectl logs -f -l app=wordsearch-frontend -n wordsearch
kubectl logs -f -l app=wordsearch-backend -n wordsearch
```

---

## 🛠️ Troubleshooting

### CI Workflow Fails

**Frontend build fails:**
```bash
cd frontend
npm ci
npm run build
# Check for linting errors
npm run lint
```

**Backend checks fail:**
```bash
cd backend
pip install -r requirements.txt
flake8 . --max-line-length=127
python -c "from app.main import app"
```

### Docker Build Fails

**Build context issues:**
```bash
# Test locally
docker build -f frontend/Dockerfile -t test-frontend ./frontend
docker build -f backend/Dockerfile -t test-backend ./backend
```

**Registry authentication:**
```bash
echo $GITHUB_TOKEN | docker login ghcr.io -u $GITHUB_USER --password-stdin
```

### Kubernetes Deployment Fails

**Image pull errors:**
```bash
# Check image pull secret
kubectl get secret ghcr-secret -n wordsearch
kubectl describe pod <pod-name> -n wordsearch
```

**Pod crashes:**
```bash
kubectl logs <pod-name> -n wordsearch --previous
kubectl describe pod <pod-name> -n wordsearch
```

**Rollout stuck:**
```bash
kubectl rollout status deployment/wordsearch-frontend -n wordsearch
kubectl rollout undo deployment/wordsearch-frontend -n wordsearch
```

---

## 🔄 Updating Workflows

### Modify Workflow Files
```bash
# Edit workflow files in .github/workflows/
vi .github/workflows/ci.yml

# Commit and push
git add .github/workflows/
git commit -m "ci: update workflow configuration"
git push
```

### Test Workflows Locally
```bash
# Install act (https://github.com/nektos/act)
brew install act

# Test CI workflow
act push -W .github/workflows/ci.yml

# Test with specific event
act pull_request -W .github/workflows/pr-checks.yml
```

---

## 📈 Best Practices

1. **Always create feature branches** from `develop`
2. **Follow Conventional Commits** for PR titles
3. **Test locally** before pushing
4. **Review CI results** before merging
5. **Use staging** for testing before production
6. **Create releases** for production deployments
7. **Monitor deployments** after rolling out
8. **Keep secrets secure** and rotate regularly

---

## 📚 Additional Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Docker Documentation](https://docs.docker.com/)
- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)

---

## 🤝 Contributing

For workflow improvements:
1. Create issue describing the enhancement
2. Create feature branch: `git checkout -b ci/improve-workflow`
3. Make changes and test thoroughly
4. Submit PR with clear description
5. Request review from maintainers

---

## 📝 Changelog

### v1.0.0 - Initial Workflows
- ✅ CI workflow for testing and building
- ✅ Docker build and push workflow
- ✅ Kubernetes deployment workflow
- ✅ PR validation and checks
- ✅ Automated release workflow
- ✅ Security scanning integration
- ✅ Multi-platform Docker builds
- ✅ Automatic rollback on failure
