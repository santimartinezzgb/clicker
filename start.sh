#!/bin/bash

# Colores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${BLUE}Iniciando aplicación Clicker...${NC}"

# Función para limpiar procesos al salir
cleanup() {
    echo -e "\n${RED}Deteniendo todos los procesos...${NC}"
    # Matar todos los procesos hijos
    pkill -P $$ 2>/dev/null
    # Matar procesos específicos por si acaso
    pkill -f "node api/server.js" 2>/dev/null
    pkill -f "ng serve" 2>/dev/null
    pkill -f "electron" 2>/dev/null
    exit 0
}

# Capturar señales de interrupción
trap cleanup SIGINT SIGTERM EXIT

# Iniciar API en segundo plano
echo -e "${GREEN}Iniciando servidor API...${NC}"
node api/server.js > /tmp/clicker-api.log 2>&1 &
API_PID=$!

# Esperar un momento para que la API inicie
sleep 2

# Verificar si la API está corriendo
if ! ps -p $API_PID > /dev/null; then
    echo -e "${RED}❌ Error al iniciar el servidor API${NC}"
    echo -e "${YELLOW}Ver log: /tmp/clicker-api.log${NC}"
    cat /tmp/clicker-api.log
    exit 1
fi

echo ""
echo -e "${GREEN}→ API iniciada correctamente en puerto 4000${NC}"
echo ""

# Iniciar Angular en segundo plano
echo -e "${GREEN}Iniciando Angular...${NC}"
ng serve > /tmp/clicker-angular.log 2>&1 &
NG_PID=$!

# Esperar a que Angular esté listo
echo -e "${BLUE}Esperando a que Angular compile...${NC}"
sleep 10

# Verificar si Angular está corriendo
if ! ps -p $NG_PID > /dev/null; then
    echo -e "${RED}❌ Error al iniciar Angular${NC}"
    echo -e "${YELLOW}Ver log: /tmp/clicker-angular.log${NC}"
    tail -n 20 /tmp/clicker-angular.log
    exit 1
fi

echo ""
echo -e "${GREEN}→ Angular iniciado en http://localhost:4200${NC}"
echo ""

# Iniciar Electron
echo -e "${GREEN}Iniciando Electron...${NC}"
ELECTRON_START_URL=http://localhost:4200 npx electron .

# Cuando Electron se cierre, limpiar todo
cleanup

