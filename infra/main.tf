terraform {
  required_providers {
    digitalocean = {
      source  = "digitalocean/digitalocean"
      version = "~> 2.0"
    }
  }
}

provider "digitalocean" {
  token = var.do_token
}

resource "digitalocean_droplet" "todo_server" {
  image    = "ubuntu-24-04-x64"
  name     = "todo-docker-server"
  region   = "sgp1"
  size     = "s-1vcpu-1gb"
  ssh_keys = [var.ssh_key_fingerprint]
}

output "server_ip" {
  value = digitalocean_droplet.todo_server.ipv4_address
}