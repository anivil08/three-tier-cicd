pipeline {
    agent any

    environment {
        FRONTEND_IMAGE = "YOUR_DOCKERHUB_USER/three-tier-frontend"
        BACKEND_IMAGE  = "YOUR_DOCKERHUB_USER/three-tier-backend"
        K8S_NAMESPACE  = "three-tier"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Test') {
            steps {
                sh 'node --version'
                sh 'cd frontend && npm test --if-present'
                sh 'cd backend && npm test --if-present'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                echo 'Configure SonarQube scanner here.'
            }
        }

        stage('Quality Gate') {
            steps {
                echo 'Configure waitForQualityGate after SonarQube integration.'
            }
        }

        stage('Docker Build') {
            steps {
                script {
                    def tag = "${env.BUILD_NUMBER}"

                    sh "docker build -t ${FRONTEND_IMAGE}:${tag} frontend"
                    sh "docker build -t ${BACKEND_IMAGE}:${tag} backend"
                }
            }
        }

        stage('Docker Push') {
            steps {
                script {
                    def tag = "${env.BUILD_NUMBER}"

                    withCredentials([
                        usernamePassword(
                            credentialsId: 'dockerhub-creds',
                            usernameVariable: 'DOCKER_USER',
                            passwordVariable: 'DOCKER_PASS'
                        )
                    ]) {
                        sh 'echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin'

                        sh "docker push ${FRONTEND_IMAGE}:${tag}"
                        sh "docker push ${BACKEND_IMAGE}:${tag}"
                    }
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                script {
                    def tag = "${env.BUILD_NUMBER}"

                    sh "kubectl -n ${K8S_NAMESPACE} set image deployment/frontend frontend=${FRONTEND_IMAGE}:${tag}"
                    sh "kubectl -n ${K8S_NAMESPACE} set image deployment/backend backend=${BACKEND_IMAGE}:${tag}"

                    sh "kubectl -n ${K8S_NAMESPACE} rollout status deployment/frontend --timeout=180s"
                    sh "kubectl -n ${K8S_NAMESPACE} rollout status deployment/backend --timeout=180s"
                }
            }
        }
    }

    post {
        success {
            echo 'CI/CD pipeline completed successfully.'
        }

        failure {
            echo 'CI/CD pipeline failed. Check the failed stage.'
        }
    }
}
