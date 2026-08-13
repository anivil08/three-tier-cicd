# Enterprise Three-Tier CI/CD Platform

A DevOps capstone project using GitHub, Jenkins, SonarQube, Docker and Kubernetes.

## Architecture

Developer -> GitHub -> Jenkins -> SonarQube -> Docker -> Container Registry -> Kubernetes -> Ingress -> Application

## Components

- Frontend: Node.js application
- Backend: Node.js REST API
- Database: initialization directory
- CI/CD: Jenkins Pipeline
- Code Quality: SonarQube integration
- Containerization: Docker
- Orchestration: Kubernetes
- Scaling: Horizontal Pod Autoscaler
- Networking: Kubernetes Services and Ingress

## Kubernetes Deployment

Update the Docker image names in:

k8s/frontend-deployment.yaml
k8s/backend-deployment.yaml

Then apply:

kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secret.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
kubectl apply -f k8s/hpa.yaml

Verify:

kubectl get all -n three-tier
kubectl get ingress -n three-tier
kubectl rollout status deployment/frontend -n three-tier
kubectl rollout status deployment/backend -n three-tier

## Security

Never commit real passwords, AWS credentials, Docker registry tokens, kubeconfigs or SonarQube tokens.

Use Jenkins Credentials and Kubernetes Secrets for sensitive information.
