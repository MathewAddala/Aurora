variable "aws_region" {
  description = "AWS Region for deployment (AWS Learner's Lab default is us-east-1)"
  type        = string
  default     = "us-east-1"
}

variable "instance_type" {
  description = "EC2 Instance size for running Docker microservices (t2.medium or t3.medium recommended for Learner Lab)"
  type        = string
  default     = "t2.medium"
}

variable "key_name" {
  description = "Name of the AWS Key Pair to attach for SSH access (optional)"
  type        = string
  default     = ""
}
