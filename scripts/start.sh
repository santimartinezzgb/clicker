#!/bin/bash
# Colores
GREEN1='\033[0;32m' GREEN2='\033[1;32m' BLUE='\033[0;34m' RED='\033[0;31m' YELLOW='\033[1;33m' N='\033[0m'

# Limpieza al salir
cleanup() {
    echo -e "\n${YELLOW}Deteniendo servicios...${N}"
    kill $API_PID $NG_PID 2>/dev/null
    pkill -f 'node api/server.js|ng serve|electron' 2>/dev/null
    echo -e "${GREEN2}✓ Servicios detenidos${N}"
    exit 0
}

trap cleanup SIGINT SIGTERM EXIT

clear
echo ""
echo -e "${BLUE}INICIANDO CLICKER...${N}"
echo ""

# Limpiar procesos anteriores
pkill -f 'node api/server.js|ng serve|electron' 2>/dev/null
fuser -k 4000/tcp 2>/dev/null
sleep 1

# Iniciar API
echo -e "${GREEN1}Iniciando API...${N}"
node ../api/server.js &> ./api.log & API_PID=$!
for i in {1..30}; do
    curl -s http://localhost:4000/api/puntuaciones >/dev/null && break
    sleep 2
done
if ! curl -s http://localhost:4000/api/puntuaciones >/dev/null; then
    echo -e "${RED}❌ Error al iniciar API — revisa ${GREEN2}$(pwd)/api.log${N}"
    echo "Últimas líneas de logs:"
    tail -n 100 ./api.log || true
    exit 1
fi
echo -e "${GREEN2}✓ API en puerto 4000${N}"

# Iniciar Angular
echo -e "${GREEN1}Iniciando Angular...${N}"
npx ng serve &>/dev/null & NG_PID=$!
for i in {1..30}; do
    curl -s http://localhost:4200 >/dev/null && break
    sleep 2
done
if ! curl -s http://localhost:4200 >/dev/null; then
    echo -e "${RED}❌ Angular no respondió${N}"
    exit 1
fi
echo -e "${GREEN2}✓ Angular en puerto 4200${N}"

# Iniciar Electron
echo -e "${GREEN1}Iniciando Electron...${N}"
(
    cd ..
    ELECTRON_START_URL=http://localhost:4200 npx electron . --no-sandbox
) &
ELECTRON_PID=$!

echo -e "${GREEN2}✓ Aplicación iniciada${N}\n"
wait $ELECTRON_PID
