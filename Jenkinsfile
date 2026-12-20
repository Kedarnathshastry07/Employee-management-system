pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out Employee Management System'
            }
        }

        stage('Build') {
            steps {
                sh 'chmod +x mvnw'
                sh './mvnw clean package -DskipTests'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t employee-management-system:v1 .'
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh 'kubectl apply -f mysql-deployment.yaml'
                sh 'kubectl apply -f employee-deployment.yaml'
                sh 'kubectl rollout status deployment/employee-management'
            }
        }
    }
}
