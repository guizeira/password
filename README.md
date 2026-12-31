# GFONSECA Password

Gerador de senhas 100% client-side em `password.gfonseca.site`.

Tudo acontece no navegador, com `crypto.getRandomValues` da própria máquina. Nenhuma senha é enviada ao servidor — o site é estático, sem backend nem logs de conteúdo.

## Features

- Tamanho ajustável de 6 a 64 caracteres
- Toggles para minúsculas, maiúsculas, números e símbolos
- Modo "sem ambíguos" (remove `0 O 1 l I | \` ' "`)
- Garantia de pelo menos um caractere de cada conjunto marcado
- Indicador de força em bits de entropia
- Copiar com um clique (`navigator.clipboard` com fallback)
- Tema claro/escuro persistido
- Sem dependências JS externas

## Design

Compartilha o mesmo DS visual do [Pastebin](https://paste.gfonseca.site) e do [Security Dashboard](https://security.gfonseca.site): paleta roxa, Plus Jakarta Sans + JetBrains Mono.

## Deploy

```bash
docker compose up -d
```

Precisa da rede externa `prod_app_network` (criada pela `vps-edge`) e das envs `DOMAIN` (`.env` ao lado do compose).

## Estrutura

```
password/
├── index.html
├── static/
│   ├── style.css        # DS compartilhado com paste/security
│   ├── theme.js         # Toggle claro/escuro
│   ├── generator.js     # Geração + força + copy (sem libs)
│   └── fonts/           # Plus Jakarta Sans + JetBrains Mono
├── Dockerfile
├── nginx.conf
└── docker-compose.yml
```
