#!/bin/bash
# Colores
GREEN1='\033[0;32m' GREEN2='\033[1;32m' BLUE='\033[0;34m' RED='\033[0;31m' YELLOW='\033[1;33m' N='\033[0m'

cleanup() {
    echo -e "\n${YELLOW}Deteniendo servicios...${N}"
    # Matar PIDs específicos
    kill $API_PID $NG_PID $INNGEST_PID $ELECTRON_PID 2>/dev/null
    # Asegurar cierre de procesos por nombre
    pkill -f 'node api/server.js|ng serve|electron' 2>/dev/null
    echo -e "${GREEN2}✓ Servicios detenidos${N}"
    exit 0
}

trap cleanup SIGINT SIGTERM EXIT

clear
echo -e "${BLUE}INICIANDO CLICKER CON INNGEST...${N}\n"

cd "$(dirname "$0")/.."

# 1. Iniciar Inngest Dev Server (Silencioso en el background)
echo -e "${GREEN1}Iniciando Inngest Dev Server...${N}"
npx inngest-cli@latest dev -u http://localhost:4000/api/inngest > /dev/null 2>&1 &
INNGEST_PID=$!
sleep 2

# 2. Iniciar API
echo -e "${GREEN1}Iniciando API...${N}"
node api/server.js & API_PID=$!
sleep 2

# 3. Iniciar Angular
echo -e "${GREEN1}Iniciando Angular...${N}"
npx ng serve &>/dev/null &
NG_PID=$!

echo -e "${YELLOW}Esperando a que Angular esté listo (esto puede tardar)...${N}"
for i in {1..60}; do
    if curl -s http://localhost:4200 >/dev/null; then
        echo -e "${GREEN2}✓ Angular listo en puerto 4200${N}"
        break
    fi
    sleep 2
done

# 4. Iniciar Electron
echo -e "${GREEN1}Iniciando Electron...${N}"
ELECTRON_START_URL=http://localhost:4200 npx electron . --no-sandbox &
ELECTRON_PID=$!

echo -e "${GREEN2}🚀 Aplicación iniciada completamente${N}\n"
wait $ELECTRON_PID