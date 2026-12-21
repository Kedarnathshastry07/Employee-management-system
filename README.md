# Employee Management System

A full-stack Employee Management System built using Spring Boot, React, and MySQL. The project demonstrates REST API development, frontend integration, containerization, Kubernetes deployment, and CI/CD automation using Jenkins.

# Project Overview

The Employee Management System allows users to manage employee records through a web-based interface.

Features

* Add new employees
* View all employees
* Search employees by ID
* Update employee details
* Delete employee records
* Store employee data in MySQL
* React-based user interface
* REST API integration

 # Technologies Used

Technology	Purpose
Java 17	Backend programming
Spring Boot	REST API development
Spring Data JPA	Database operations
MySQL 8.4	Database
React.js	Frontend
Vite	Frontend development server
Maven	Build management
Postman	API testing
Docker	Containerization
Docker Compose	Multi-container application
Kubernetes	Container orchestration
Jenkins	CI/CD automation
Git & GitHub	Version control

# Project Structure

Employee-management-system/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   └── resources/
│   └── test/
│
├── employee-frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── Dockerfile
├── docker-compose.yml
├── Jenkinsfile
├── mysql-deployment.yaml
├── employee-deployment.yaml
├── pom.xml
├── mvnw
└── README.md

# Backend Setup

1. Clone the repository

# git clone https://github.com/Kedarnathshastry07/Employee-management-system.git

2. Navigate to the project

cd Employee-management-system

3. Configure MySQL

Create a MySQL database named:

CREATE DATABASE employee_db;

Configure the database connection in your application properties.

4. Run Spring Boot

./mvnw spring-boot:run

Backend runs at:

http://localhost:8085

REST API Endpoints

# Base URL: http://localhost:8085/api/employees

Method	Endpoint	Description
GET	/api/employees	Get all employees
GET	/api/employees/{id}	Get employee by ID
POST	/api/employees	Add employee
PUT	/api/employees/{id}	Update employee
DELETE	/api/employees/{id}	Delete employee

Sample Employee JSON

{
  "firstName": "Rahul",
  "lastName": "Sharma",
  "email": "rahul@example.com",
  "department": "HR"
}

# Frontend Setup

Navigate to the frontend directory:

cd employee-frontend

Install dependencies:

npm install

Start the React application:

npm run dev

Frontend runs at:

http://localhost:5173

# Docker Setup

Create a .env file with your database credentials. Do not commit this file to GitHub.

Start the application:

docker compose up -d --build

Check running containers:

docker compose ps

View logs:

docker compose logs -f

Stop containers:

docker compose down

# Kubernetes Deployment

Apply the MySQL deployment:

kubectl apply -f mysql-deployment.yaml

Apply the Employee Management deployment:

kubectl apply -f employee-deployment.yaml

Check pods:

kubectl get pods

Check services:

kubectl get services

Check deployment status:

kubectl rollout status deployment/employee-management

# Jenkins CI/CD

The project includes a Jenkins pipeline to automate:

1. Source code checkout from GitHub
2. Maven build and tests
3. Docker image creation
4. Kubernetes deployment

# Jenkins job name: Employee-Management-CI-CD

# Testing

* REST APIs tested using Postman
* Backend tests executed using Maven
* Frontend tested using a web browser
* Docker containers verified using Docker commands
* Kubernetes pods and services checked using kubectl

# Security Notes

* Do not commit .env files or database passwords.
* Use Jenkins Credentials for sensitive pipeline values.
* Keep database credentials out of source code.
* Use Kubernetes Secrets for database credentials.

# Future Enhancements

* User authentication and authorization
* Employee profile images
* Search and filtering
* Frontend containerization with Nginx
* Automated CI/CD improvements
* Cloud deployment

Author

Kedarnath Shastry

GitHub: https://github.com/Kedarnathshastry07

⸻

This project is developed as a practical full-stack and DevOps learning project.
