output "ec2_public_ip" {
  description = "Public IP address of the deployed Aurora Cloud Server"
  value       = aws_instance.aurora_server.public_ip
}

output "application_ui_url" {
  description = "Accessible deployment URL for Aurora Frontend Web Application"
  value       = "http://${aws_instance.aurora_server.public_ip}:5173"
}

output "eureka_discovery_url" {
  description = "Accessible Eureka Service Discovery Dashboard URL"
  value       = "http://${aws_instance.aurora_server.public_ip}:8761"
}

output "api_gateway_url" {
  description = "Accessible Spring Cloud API Gateway Base URL"
  value       = "http://${aws_instance.aurora_server.public_ip}:8080"
}
