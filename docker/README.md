# Docker

Build the frontend:

docker build -t three-tier-frontend:dev frontend/

Build the backend:

docker build -t three-tier-backend:dev backend/

Replace YOUR_DOCKERHUB_USER in the Kubernetes manifests and Jenkinsfile before deployment.
