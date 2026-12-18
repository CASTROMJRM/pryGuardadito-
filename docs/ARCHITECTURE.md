# Arquitectura — Guardadito

## Stack
| Capa | Tecnología | Versión |
|---|---|---|
| Frontend | React + Vite + TypeScript | React 19, Vite 8, TS 6 |
| Estilos / Gráficas | Tailwind CSS / Recharts | 4 / 3 |
| Iconos | lucide-react (iconos de línea) | 1 |
| Backend | Node.js + Express (API REST) | Node 22 LTS, Express 5 |
| Validación | Zod | 3 |
| Base de datos y Auth | Supabase (PostgreSQL + Auth) | supabase-js 2 |
| Hosting | Vercel (frontend) · Render (API) | — |

## Estructura de carpetas
```
pryGuardadito/
├── AGENTS.md              # Reglas e índice para agentes de IA
├── README.md              # Portada y guía de instalación
├── IDEA.md                # Idea original del proyecto
├── .gitignore
├── docs/
│   ├── PRD.md             # Requerimientos, modelo de datos y diagramas
│   ├── ARCHITECTURE.md    # Stack, carpetas, flujo y endpoints
│   └── DECISIONS.md       # Decisiones clave (ADRs)
├── frontend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── main.tsx
│       ├── App.tsx            # Elige la vista según la ruta
│       ├── core/
│       │   ├── router/        # rutas.ts y useRuta.ts (navegación por hash)
│       │   ├── layout/        # AppLayout, Sidebar, TopBar, BottomNav, NavItem
│       │   ├── styles/        # theme.css (tokens de Tailwind)
│       │   └── utils/         # Formato MXN y fechas
│       ├── shared/
│       │   ├── ui/            # Button, Card, Avatar, IconBox, Modal, StatCard, categoryIcons
│       │   └── types/         # Tipos compartidos (finanzas.ts)
│       └── features/          # Un módulo por función del MVP (cada uno expone un index.ts)
│           ├── auth/          # ui/ logic/ data/  (login y registro)
│           ├── dashboard/     # ui/ logic/ data/  (resumen del mes)
│           ├── movimientos/   # ui/ logic/ data/  (CRUD de ingresos y gastos)
│           ├── presupuestos/  # ui/ logic/ data/  (límites y avisos 80% / 100%)
│           └── categorias/    # ui/ logic/ data/  (base y propias)
└── backend/
    ├── .env.example
    ├── package.json
    ├── src/
    │   ├── server.js      # Arranca el servidor
    │   ├── app.js         # Express, CORS, rutas
    │   ├── config/
    │   │   └── supabase.js
    │   ├── middlewares/   # auth (valida JWT de Supabase), errores
    │   ├── routes/        # Endpoints por recurso
    │   ├── controllers/   # Reciben req y responden
    │   ├── services/      # Lógica de negocio y consultas a Supabase
    │   └── validators/    # Esquemas Zod
    └── supabase/
        └── migrations/    # SQL de tablas y políticas RLS
```

## Módulos y responsabilidades
- **auth:** login y registro con Supabase Auth en el frontend; el backend solo valida el token.
- **movimientos:** CRUD de ingresos y gastos.
- **categorias:** categorías base (solo lectura) y propias del usuario.
- **presupuestos:** límites mensuales por categoría y cálculo de avisos 80% / 100%.
- **resumen:** totales del mes, balance y gasto por categoría para el dashboard.

## Reglas de módulos (frontend)
- Cada módulo tiene 3 capas: `ui/` (pantallas y componentes), `logic/` (hooks, estado y reglas) y `data/` (modelos, mocks y servicios).
- `ui/` nunca importa de `data/`: siempre pasa por `logic/`.
- Solo `data/` hablará con la API REST (Fase 3). Hoy devuelve datos mock.
- `features/` puede importar de `core/` y `shared/`. `core/` y `shared/` no importan de `features/` (excepto `App.tsx` y `core/router`).
- Un módulo usa otro solo a través de su `index.ts`.
- Navegación por hash (`#/movimientos`) con `core/router`, sin librerías.
- Ningún archivo pasa de ~200 líneas.

## Flujo técnico
1. El frontend hace login con Supabase Auth y obtiene un JWT.
2. Cada petición a la API lleva `Authorization: Bearer <token>`.
3. El middleware `auth` valida el token y pone `req.user.id`.
4. Route → Controller → Service → Supabase (PostgreSQL).
5. Los services siempre filtran por `usuario_id = req.user.id`. RLS queda como segunda capa de seguridad.

## Endpoints (v1)
| Método | Ruta | Descripción |
|---|---|---|
| GET / POST | `/api/v1/movimientos` | Listar (filtros: mes, categoría) / crear |
| PUT / DELETE | `/api/v1/movimientos/:id` | Editar / eliminar |
| GET / POST | `/api/v1/categorias` | Listar base + propias / crear |
| PUT / DELETE | `/api/v1/categorias/:id` | Renombrar / eliminar (si no tiene movimientos) |
| GET / POST | `/api/v1/presupuestos` | Listar por mes / crear |
| PUT / DELETE | `/api/v1/presupuestos/:id` | Editar / eliminar |
| GET | `/api/v1/resumen?mes=YYYY-MM` | Totales, balance, gasto por categoría y avisos |

## Variables de entorno
| Archivo | Variables |
|---|---|
| `backend/.env` | `PORT`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `CORS_ORIGIN` |
| `frontend/.env` | `VITE_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` |

Modelo de datos: ver [PRD.md](PRD.md#5-modelo-de-datos).