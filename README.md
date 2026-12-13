# Guardadito
Tu dinero, claro y bajo control.

Guardadito es una app web para registrar tus ingresos y gastos, organizarlos por categoría, poner presupuestos mensuales y ver en qué se va tu dinero.

## Funciones del MVP
- Registro e inicio de sesión
- Registro rápido de ingresos y gastos
- Categorías base y personalizadas
- Presupuesto mensual por categoría con avisos al 80% y 100%
- Dashboard con balance del mes y gráficas

## Stack
React + Vite · Node.js + Express (API REST) · Supabase (PostgreSQL + Auth)

## Instalación local
```bash
git clone https://github.com/CASTROMJRM/pryGuardadito-.git
cd pryGuardadito-

# API
cd backend && npm install
cp .env.example .env   # SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, PORT=3000
npm run dev

# Frontend (otra terminal)
cd frontend && npm install
cp .env.example .env   # VITE_API_URL, VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
npm run dev
```

## Documentación
- [PRD](docs/PRD.md) — requerimientos y modelo de datos
- [Arquitectura](docs/ARCHITECTURE.md) — stack, carpetas y endpoints
- [Decisiones](docs/DECISIONS.md) — por qué se eligió cada cosa
- [AGENTS.md](AGENTS.md) — reglas para agentes de IA

## Estado
Fase 2: dashboard con datos mock, estructura modular (core / shared / features) y navegación base.