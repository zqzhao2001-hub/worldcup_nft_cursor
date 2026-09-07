#!/bin/bash
# Polywin 部署脚本
# 服务器：118.193.34.128 (Ubuntu)
# 域名：polywin.online

set -e

SERVER="root@118.193.34.128"
APP_DIR="/opt/polywin"
REPO_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "=== Polywin Deploy ==="

# 1. 本地构建
echo "[1/4] Building..."
cd "$REPO_DIR"
npm run build

# 2. 同步文件到服务器（排除 node_modules 和 .git）
echo "[2/4] Syncing to server..."
rsync -avz --delete \
  --exclude='node_modules' \
  --exclude='.git' \
  --exclude='.next/cache' \
  "$REPO_DIR/" "$SERVER:$APP_DIR/"

# 3. 服务器端安装依赖并重启
echo "[3/4] Installing deps & restarting..."
ssh "$SERVER" << 'EOF'
  cd /opt/polywin
  npm install --production
  
  # 使用 pm2 管理进程
  if command -v pm2 &> /dev/null; then
    pm2 restart polywin 2>/dev/null || pm2 start npm --name "polywin" -- start
    pm2 save
  else
    npm install -g pm2
    pm2 start npm --name "polywin" -- start
    pm2 startup
    pm2 save
  fi
EOF

echo "[4/4] Done! Site live at https://polywin.online"
