terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# 1. Fetch Default VPC
data "aws_vpc" "default" {
  default = true
}

# 2. Security Group for Aurora Microgrid Platform
resource "aws_security_group" "aurora_sg" {
  name        = "aurora-platform-sg"
  description = "Security group for Aurora P2P Microservices, Eureka, Gateway and React Frontend"
  vpc_id      = data.aws_vpc.default.id

  # SSH
  ingress {
    description = "SSH Access"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # React Frontend
  ingress {
    description = "React Frontend Web UI"
    from_port   = 5173
    to_port     = 5173
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # HTTP Standard
  ingress {
    description = "HTTP Web Traffic"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # Spring Cloud API Gateway
  ingress {
    description = "Spring Cloud API Gateway"
    from_port   = 8080
    to_port     = 8080
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # Eureka Service Discovery Server
  ingress {
    description = "Netflix Eureka Discovery Dashboard"
    from_port   = 8761
    to_port     = 8761
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # Outbound rule
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name        = "aurora-platform-sg"
    Environment = "Hackathon-Evaluation"
    Project     = "PS050-Aurora"
  }
}

# 3. Fetch latest Ubuntu 22.04 LTS AMI
data "aws_ami" "ubuntu" {
  most_recent = true
  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }
  filter {
    name   = "virtualization-type"
    values = ["hvm"]
  }
  owners = ["099720109477"] # Canonical
}

# 4. EC2 Instance Provisioning for Cloud Microservices
resource "aws_instance" "aurora_server" {
  ami                         = data.aws_ami.ubuntu.id
  instance_type               = var.instance_type
  key_name                    = var.key_name != "" ? var.key_name : null
  vpc_security_group_ids      = [aws_security_group.aurora_sg.id]
  associate_public_ip_address = true

  root_block_device {
    volume_size           = 30
    volume_type           = "gp3"
    delete_on_termination = true
  }

  # Automated User Data: Install Docker, Docker Compose, Git, and clone & start Aurora
  user_data = <<-EOF
              #!/bin/bash
              set -e
              apt-get update -y
              apt-get install -y ca-certificates curl gnupg lsb-release git

              # Install Java 21, Maven and Docker
              apt-get update -y
              apt-get install -y ca-certificates curl gnupg lsb-release git openjdk-21-jdk maven

              # Install Docker
              mkdir -p /etc/apt/keyrings
              curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
              echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null
              apt-get update -y
              apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

              systemctl start docker
              systemctl enable docker
              usermod -aG docker ubuntu

              # Clone Aurora Repository, Build Microservice JARs & Launch Docker Compose
              cd /home/ubuntu
              git clone https://github.com/MathewAddala/Aurora.git
              cd Aurora
              mvn clean package -DskipTests
              docker compose up -d --build
              EOF

  tags = {
    Name        = "Aurora-P2P-Cloud-Deployment"
    Project     = "PS050-Renewable-Energy-Trading"
    Course      = "24SDCS03A-SOA-Microservices"
    Environment = "AWS-Learners-Lab"
  }
}
