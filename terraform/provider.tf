provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = "Alibabs"
      Environment = var.environment
      ManagedBy   = "Terraform"
    }
  }
}
