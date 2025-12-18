# Deploy Simples - Escola Oliveira de Jiu-Jitsu

## Rodando o site

```bash
npm install
npm start
```

Pronto! A aplicação roda na porta 3000.

---

## Deploy em Produção com Screen

### 1. Instalar dependências

```bash
npm install
npm run build
```

### 2. Rodar em background com Screen

```bash
# Criar sessão screen
screen -S bjj

# Dentro do screen, rodar a aplicação
npm start

# Sair do screen sem parar: Ctrl+A depois D
```

### 3. Voltar para a sessão depois

```bash
# Listar sessões
screen -ls

# Reconectar
screen -r bjj
```

---

## Caddy para HTTPS (Opcional)

Se quiser rodar com SSL automático no domínio bjj.devlima.wtf:

### Opção rápida: Docker Compose com Caddy

1. Certifique-se de ter Docker e Docker Compose instalados.
2. Copie `.env.example` para `.env` e ajuste `TLS_CERT_PATH` e `TLS_KEY_PATH` com os caminhos absolutos dos certificados gerados pelo Certbot (ex.: `/etc/letsencrypt/live/seu-dominio/fullchain.pem` e `/etc/letsencrypt/live/seu-dominio/privkey.pem`).
3. Ajuste o e-mail em `Caddyfile` para receber notificações do Let's Encrypt.
4. Construa e suba os containers (app na porta interna 3000, Caddy expõe 80/443):

```bash
docker compose up -d --build
```

O Caddy usa os certificados apontados em `.env` para servir `bjj.devlima.wtf` e faz proxy para o container `web`.

### 1. Instalar Caddy

```bash
sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https curl
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt update
sudo apt install caddy
```

### 2. Configurar Caddy

Edite `/etc/caddy/Caddyfile`:

```
bjj.devlima.wtf {
    reverse_proxy localhost:3000
}
```

### 3. Reiniciar Caddy

```bash
sudo systemctl restart caddy
```

O Caddy gera SSL automaticamente. Pronto!

---

## Comandos Úteis

```bash
# Ver sessões screen
screen -ls

# Reconectar no screen
screen -r bjj

# Matar sessão screen
screen -X -S bjj quit

# Ver logs do Caddy
sudo journalctl -u caddy -f

# Status do Caddy
sudo systemctl status caddy
```

---

## VPS com 1GB RAM

O Next.js vai consumir cerca de 300-500MB. Se precisar economizar mais RAM:

```bash
# Adicionar swap de 1GB
sudo fallocate -l 1G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile

# Tornar permanente
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

---

Simples assim. OSS!
