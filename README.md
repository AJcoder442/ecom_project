# E-Commerce Microservices Deployment (AWS + DevOps)

A full-stack E-Commerce application deployed on AWS EC2 using Docker, Nginx, PostgreSQL, and CI/CD (GitHub Actions).

This project demonstrates real-world  DevOps practices, including containerization, reverse proxy, authentication, database integration, and automated deployment.

Architecture
Frontend → Nginx → Backend APIs → PostgreSQL Database

Services:
- Frontend (HTML / React basic UI)
- Backend API (Node.js / Express)
- Auth Service (JWT Authentication)
- Product Service
- PostgreSQL Database
- Nginx (Reverse Proxy)
- Docker & Docker Compose

 Tech Stack
- Cloud: AWS EC2  
- Containerization: Docker, Docker Compose  
- Backend: Node.js, Express  
- Authentication: JWT  
- Database: PostgreSQL  
- Web Server: Nginx  
- CI/CD: GitHub Actions  
- Tools: Git, Linux  

Features
 User Authentication (JWT Login/Register)  
 Product API (view products)  
 Cart System (PostgreSQL integration)  
 Checkout System  
 Microservices Architecture  
 Reverse Proxy using Nginx  
 Containerized Services (Docker)  
 Auto Deployment using CI/CD  

DevOps Highlights
- Deployed application on AWS EC2  
- Configured Docker Compose for multi-container setup  
- Implemented Nginx reverse proxy for routing  
- Fixed real-world issues (ports, SSL, container errors)  
- Setup CI/CD pipeline using GitHub Actions  
- Automated deployment on every Git push  

Challenges Faced
- Port conflicts (80 / 4000 / 5000)  
- Docker container crashes  
- Nginx SSL certificate errors  
- GitHub authentication (switched to SSH)  
- Debugging services using logs  

Setup Instructions
 1. Clone repo
  ```bash
  git clone https://github.com/AJcoder442/ecom_project.git
  cd ecom_project
2.Run Docker
  docker-compose up -d --build
