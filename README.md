# Employee Management System

A full-stack Employee Management System built using Spring Boot, React, MySQL, Docker, Kubernetes, and Jenkins. The application allows users to manage employee records through a web interface and REST APIs.

# 1. Project Overview

The Employee Management System is a full-stack application developed to understand and implement application development and DevOps practices.

The backend is developed using Spring Boot and connects to a MySQL database. The frontend is developed using React. Docker and Docker Compose are used to containerize the application, Kubernetes is used for deployment and orchestration, and Jenkins is configured for CI/CD.

# 2. Technologies Used

Technology	Purpose
Java 17	Backend programming
Spring Boot	REST API development
Spring Data JPA	Database operations
MySQL 8.4	Database
React	Frontend development
Vite	React development server
HTML, CSS, JavaScript	Frontend design and functionality
Postman	API testing
Git and GitHub	Version control and source code management
Maven	Build and dependency management
Docker	Containerization
Docker Compose	Running multiple containers
Kubernetes	Container orchestration
Jenkins	CI/CD pipeline
Ubuntu on WSL	Development environment
Docker Desktop	Local Kubernetes environment

# 3. Project Features

* Add new employees.
* View all employees.
* Search employees by ID.
* Update employee details.
* Delete employee records.
* Display employee records in a React table.
* Store employee information in MySQL.
* Run the application using Docker Compose.
* Deploy the application using Kubernetes.

# 4. Project Structure

employee-management-system/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── .../
│   │   │       ├── controller/
│   │   │       ├── entity/
│   │   │       ├── repository/
│   │   │       └── service/
│   │   │
│   │   └── resources/
│   │       └── application.properties
│   │
│   └── test/
│       └── resources/
│           └── application.properties
│
├── employee-frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── Dockerfile
├── docker-compose.yml
├── Jenkinsfile
├── mysql-deployment.yaml
├── employee-deployment.yaml
├── .gitignore
├── pom.xml
└── README.md

# 5. Step-by-Step Project Implementation

# Step 1: Backend Development

* Created a Spring Boot project.
* Configured Java and Maven.
* Created the Employee entity.
* Created the Employee repository using Spring Data JPA.
* Implemented service and controller layers.
* Connected the Spring Boot application to MySQL.
* Configured the application to run on port 8085.

# Step 2: REST API Development

Created REST APIs to perform employee CRUD operations.

Method	Endpoint	Description
POST	/api/employees	Add an employee
GET	/api/employees	Get all employees
GET	/api/employees/{id}	Get employee by ID
PUT	/api/employees/{id}	Update employee
DELETE	/api/employees/{id}	Delete employee

Example employee JSON:

{
  "firstName": "Rahul",
  "lastName": "Sharma",
  "email": "rahul@example.com",
  "department": "HR"
}

# Step 3: Database Configuration

* Installed and configured MySQL.
* Created the employee_db database.
* Configured Spring Boot database connectivity.
* Used Spring Data JPA for database operations.
* Verified that employee information was stored in MySQL.

# Step 4: API Testing Using Postman

Tested all REST API operations using Postman:

1. Added employee records.
2. Retrieved all employees.
3. Retrieved employees using their IDs.
4. Updated employee information.
5. Deleted employee records.

Verified that the APIs worked correctly with the MySQL database.

# Step 5: React Frontend Development

* Installed Node.js and npm.
* Created a React application using Vite.
* Developed the employee management interface.
* Added forms to create and update employee records.
* Added functionality to search employees by ID.
* Added a table to display employee information.
* Connected React with Spring Boot REST APIs using HTTP requests.
* Implemented add, view, search, update, and delete operations.

# Frontend development server:

npm run dev -- --host 0.0.0.0

Frontend URL:

http://localhost:5173

Backend URL:

http://localhost:8085

# Step 6: Git and GitHub

* Initialized and maintained the Git repository.
* Created a GitHub repository.
* Added project source code.
* Created .gitignore to exclude unnecessary files and environment secrets.
* Committed project changes.
* Pushed the code to GitHub.

Git commands used:

git add .
git commit -m "Add Employee Management System"
git push origin main

GitHub Repository:

Employee Management System

# Step 7: Docker Containerization

Created a Dockerfile to package the Spring Boot application.

Dockerfile:

FROM eclipse-temurin:17-jre
WORKDIR /app
COPY target/employee-management-system-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8085
ENTRYPOINT ["java", "-jar", "app.jar"]

Built the Docker image:

docker build -t employee-management-system:v2 .

Ran the application inside a Docker container and verified its functionality.

# Step 8: Docker Compose

Created a docker-compose.yml file to run the Spring Boot application and MySQL database together.

Docker Compose configuration includes:

* MySQL container.
* Spring Boot application container.
* Container networking.
* Environment variables for database configuration.
* Persistent MySQL volume.
* MySQL health check.
* Application dependency on MySQL health.

Commands used:

docker compose up -d
docker compose ps
docker compose logs
docker compose restart
docker compose down

Verified that the application could connect to MySQL and that employee records persisted after restarting the containers.

# Step 9: Kubernetes Deployment

Enabled Kubernetes in Docker Desktop and configured the Kubernetes environment.

Created Kubernetes manifests for:

* Spring Boot Deployment.
* Spring Boot NodePort Service.
* MySQL Deployment.
* MySQL ClusterIP Service.
* Persistent Volume Claim.
* Kubernetes Secret for the database password.

Applied the manifests:

kubectl apply -f mysql-deployment.yaml
kubectl apply -f employee-deployment.yaml

Checked deployments:

kubectl get deployments
kubectl get pods
kubectl get services
kubectl get pvc
kubectl get secrets

Verified the application deployment:

kubectl rollout status deployment/employee-management

The Spring Boot application and MySQL database were deployed and verified in the local Kubernetes environment.

# Step 10: Jenkins CI/CD Setup

Installed and configured Jenkins.

Completed the following setup activities:

* Installed Jenkins.
* Configured required plugins.
* Connected Jenkins with the GitHub repository.
* Created a Pipeline job.
* Configured Pipeline from SCM.
* Configured GitHub repository URL and the main branch.
* Configured Jenkinsfile as the pipeline script.
* Enabled Poll SCM to check for repository changes.
* Added pipeline stages for checkout, build and test, Docker image creation, and Kubernetes deployment.

The Jenkins pipeline was configured, but a fully successful end-to-end pipeline execution remains pending because of the database authentication issue during the test stage.

# 6. Application Workflow

The application follows a three-tier architecture.

              USER
                |
                v
        REACT FRONTEND
        localhost:5173
                |
                | REST API Requests
                v
       SPRING BOOT BACKEND
        localhost:8085
                |
                | Spring Data JPA
                v
           MYSQL DB
          employee_db

Workflow Explanation

1. The user opens the React frontend.
2. The user performs an employee operation.
3. React sends an HTTP request to the Spring Boot REST API.
4. The controller receives the request.
5. The service layer processes the request.
6. The repository communicates with MySQL using Spring Data JPA.
7. MySQL stores or retrieves employee information.
8. Spring Boot sends a response to React.
9. React displays the updated information to the user.

# 7. Docker Compose Workflow

       DOCKER COMPOSE
              |
       +------+------+
       |             |
       v             v
  SPRING BOOT       MYSQL
  CONTAINER         CONTAINER
       |             |
       +------+------+
              |
       DOCKER NETWORK
              |
       PERSISTENT VOLUME

Docker Compose manages the application and database containers together. The persistent volume stores MySQL data beyond individual container restarts.

# 8. Kubernetes Workflow

             KUBERNETES
             (Docker Desktop)
                   |
          +--------+--------+
          |                 |
          v                 v
  EMPLOYEE DEPLOYMENT  MYSQL DEPLOYMENT
          |                 |
          v                 v
  NODEPORT SERVICE     CLUSTERIP SERVICE
          |                 |
          v                 v
  SPRING BOOT APP       MYSQL DATABASE
                            |
                            v
                   PERSISTENT VOLUME
                   

Kubernetes manages application pods, services, database connectivity, and persistent storage.

# 9. Jenkins CI/CD Workflow

        DEVELOPER
             |
             v
          GITHUB
             |
             v
          JENKINS
             |
             v
          CHECKOUT
             |
             v
       MAVEN BUILD
        AND TEST
             |
             v
       DOCKER BUILD
             |
             v
    KUBERNETES DEPLOY
             |
             v
      ROLLOUT STATUS

Pipeline Stages

1. Checkout: Jenkins retrieves the project from GitHub.
2. Build and Test: Maven builds the Spring Boot application and runs tests.
3. Docker Build: Docker creates the application image.
4. Deploy to Kubernetes: Kubernetes manifests are applied.
5. Rollout Verification: Jenkins checks the deployment rollout status.

Status: Jenkins pipeline configuration is complete; successful end-to-end execution is still pending.

# 10. Complete Project Architecture

                  USER
                    |
                    v
             REACT FRONTEND
                    |
                    v
            SPRING BOOT REST API
                    |
                    v
                 MYSQL
                    |
        -------------------------
        |                       |
        v                       v
   DOCKER COMPOSE           KUBERNETES
        |                       |
        v                       v
  DOCKER CONTAINERS       DEPLOYMENTS
                                |
                                v
                             SERVICES
       GITHUB  --->  JENKINS CI/CD

# 11. How to Run the Project

Run the Backend

cd employee-management-system
./mvnw spring-boot:run

Run the Frontend

Open another terminal:

cd employee-frontend
npm install
npm run dev -- --host 0.0.0.0

Open the frontend:

http://localhost:5173

Run Using Docker Compose

From the backend project root:

docker compose up -d

Check running containers:

docker compose ps

Run Using Kubernetes

kubectl apply -f mysql-deployment.yaml
kubectl apply -f employee-deployment.yaml

Check the pods:

kubectl get pods

# 12. Project Outcome

Through this project, I gained practical experience in:

* Developing REST APIs using Spring Boot.
* Connecting applications to MySQL.
* Building a frontend using React.
* Integrating frontend and backend applications.
* Testing REST APIs using Postman.
* Managing source code using Git and GitHub.
* Creating Docker images.
* Running multiple containers using Docker Compose.
* Deploying applications using Kubernetes.
* Working with Kubernetes Services, Secrets, and Persistent Volume Claims.
* Configuring Jenkins pipelines for CI/CD.

# 13. Future Enhancements

* Complete and verify the Jenkins CI/CD pipeline.
* Add authentication and authorization.
* Add employee validation and improved error handling.
* Deploy the application to a cloud Kubernetes environment.
* Add monitoring and logging.

# 14. Author

# Employee Management System

Developed as a full-stack application and hands-on DevOps learning project.

Technologies: Spring Boot | React | MySQL | Docker | Kubernetes | Jenkins | GitHub
