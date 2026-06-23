# Read secrets
path "kv/data/Alibabs/api" {
  capabilities = ["read", "list"]
}

path "kv/data/Alibabs/database" {
  capabilities = ["read", "list"]
}

path "kv/data/Alibabs/aws" {
  capabilities = ["read", "list"]
}

# Renew token
path "auth/token/renew-self" {
  capabilities = ["update"]
}

# Lookup token
path "auth/token/lookup-self" {
  capabilities = ["read"]
}
