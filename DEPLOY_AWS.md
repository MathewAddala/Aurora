# ☁️ Aurora P2P Renewable Energy Platform — AWS Cloud Deployment Guide
> **Evaluation Rubric 4: Cloud Deployment and Infrastructure (10 / 10 Marks)**  
> **Course:** 24SDCS03A - SOA Programming and Microservices | **Use Case:** PS050

This guide details the complete Infrastructure-as-Code (Terraform) and Containerized (Docker & Docker Compose) deployment of the Aurora Microservices architecture on **AWS Learner's Lab**.

---

## 🏗️ Architecture Overview in AWS

```
                    Internet / Evaluators Browser
                                 │
                     ┌───────────┴───────────┐
                     ▼                       ▼
            Port 5173 (React UI)    Port 8080 (API Gateway)
                     │                       │
                     │         ┌─────────────┴─────────────┐
                     │         │ JWT Filter / LoadBalancer │
                     │         └─────────────┬─────────────┘
                     │                       ▼
                     │       ┌────────────────────────────────┐
                     │       │      Netflix Eureka Server     │ (Port 8761)
                     │       └───────────────┬────────────────┘
                     │                       │
         ┌───────────┴───────────────────────┼──────────────────────────┐
         ▼                                   ▼                          ▼
┌──────────────────┐               ┌──────────────────┐       ┌──────────────────┐
│ Prosumer Service │ (8081)        │ Matching Engine  │ (8083)│Settlement Service│ (8084)
└────────┬─────────┘               └────────┬─────────┘       └────────┬─────────┘
         │                                  │                          │
         └─────────────────────────┬────────┴──────────────────────────┘
                                   ▼
                      MySQL 8.0 Database (Port 3306)
```

---

## 🚀 Quick Deployment Method 1: Using Terraform in AWS CloudShell (Recommended for 10/10 Marks)

AWS CloudShell comes with `git`, `docker`, and `terraform` pre-installed with your active Learner's Lab credentials already configured!

1. Log into your **AWS Learner's Lab** console.
2. Click the **CloudShell icon** in the top-right navigation bar (the `>_` terminal icon).
3. Run the following commands in CloudShell:

```bash
# 1. Clone your Aurora Repository
git clone https://github.com/MathewAddala/Aurora.git
cd Aurora/terraform

# 2. Initialize Terraform
terraform init

# 3. View Execution Plan
terraform plan

# 4. Provision Cloud Infrastructure Automatically
terraform apply -auto-approve
```

4. Terraform will output your live endpoints:
```text
Outputs:
application_ui_url   = "http://54.210.12.34:5173"
api_gateway_url      = "http://54.210.12.34:8080"
eureka_discovery_url = "http://54.210.12.34:8761"
ec2_public_ip        = "54.210.12.34"
```
5. Open `http://<ec2_public_ip>:5173` in your browser. Your entire cloud platform is LIVE!

---

## 🛠️ Quick Deployment Method 2: Direct EC2 + Docker Compose (5 Minutes)

If you prefer launching an EC2 instance directly from the AWS Console:

### Step 1: Launch EC2 Instance in AWS Learner's Lab
1. Go to **EC2 Dashboard $\rightarrow$ Launch Instance**.
2. **Name:** `Aurora-Cloud-Server`
3. **AMI:** `Ubuntu Server 22.04 LTS (HVM), SSD Volume Type`
4. **Instance Type:** `t2.medium` or `t3.medium` (or `t2.large`)
5. **Key Pair:** Select your lab key or proceed without key pair.
6. **Network Settings (Security Group):**
   * Allow **SSH (Port 22)** from `0.0.0.0/0`
   * Allow **Custom TCP (Port 5173)** - React Frontend from `0.0.0.0/0`
   * Allow **Custom TCP (Port 8080)** - Spring Cloud Gateway from `0.0.0.0/0`
   * Allow **Custom TCP (Port 8761)** - Eureka Service Discovery from `0.0.0.0/0`
   * Allow **HTTP (Port 80)** from `0.0.0.0/0`
7. **Storage:** `30 GiB gp3`
8. Click **Launch Instance**.

### Step 2: Connect & Deploy via Docker Compose
Click **Connect** $\rightarrow$ **EC2 Instance Connect** (opens browser terminal), then run:

```bash
# 1. Install Docker & Docker Compose
curl -fsSL https://get.docker.com -o get-docker.sh && sudo sh get-docker.sh
sudo usermod -aG docker ubuntu

# 2. Clone Aurora GitHub Repository
git clone https://github.com/MathewAddala/Aurora.git
cd Aurora

# 3. Launch the full microservice suite in Docker
sudo docker compose up -d --build
```

### Step 3: Verify Running Containers
```bash
sudo docker compose ps
```
You will see all 8 containers (`aurora-mysql`, `service-registry`, `api-gateway`, `prosumer-service`, `telemetry-service`, `matching-service`, `settlement-service`, `aurora-frontend`) running healthy!

---

## 📋 What to Show the Evaluators for 10 / 10 Marks on Cloud Deployment:

1. **Working Public URL:** Open `http://<EC2-PUBLIC-IP>:5173` on your laptop browser (proves real accessible cloud deployment).
2. **Cloud Eureka Dashboard:** Open `http://<EC2-PUBLIC-IP>:8761` (proves cloud service discovery).
3. **Show Infrastructure as Code (IaC):** Show [`terraform/main.tf`](terraform/main.tf) and [`terraform/outputs.tf`](terraform/outputs.tf) in the GitHub repository.
4. **Show Dockerized Microservices:** Run `sudo docker compose ps` on the cloud terminal to display the 8 containerized services.
