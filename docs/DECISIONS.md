# Decisiones (ADRs) — Guardadito

| # | Decisión | Alternativa descartada | Motivo |
|---|---|---|---|
| 1 | App de gestión de gastos e ingresos | Cuentas y transferencias | Mantener el MVP simple y enfocado |
| 2 | Una sola moneda (MXN) | Multimoneda | Complica cálculos y UI |
| 3 | Mes calendario | Periodo personalizado | Más fácil de entender |
| 4 | Categorías base + propias | Solo categorías fijas | Flexibilidad para el usuario |
| 5 | Avisos al 80% y 100% | Solo aviso al exceder | Avisar antes de pasarse |
| 6 | Presupuesto no acumulable | Acumular sobrante | Fuera del MVP |
| 7 | Balance = ingresos − gastos del mes | Saldos iniciales | Sin cuentas, no aplica |
| 8 | API REST propia con Node.js + Express | Consumir Supabase directo desde React | Lógica de negocio centralizada y endpoints reutilizables |
| 9 | Supabase como BD (PostgreSQL) y Auth | Base de datos propia en servidor | Base administrada, auth incluida y respaldos |
| 10 | React + Vite | Next.js | Más ligero para una SPA |
| 11 | Vercel (frontend) y Render (API) | Un solo hosting | Cada parte se despliega por separado y gratis |
| 12 | Validación con Zod en la API | Validar solo en el frontend | El backend no confía en datos del cliente |
| 13 | Exportar CSV en fase 2 | Incluirlo en el MVP | Prioridad baja |
| 14 | Iconos con lucide-react | Otra librería de iconos o SVG sueltos | Iconos de línea consistentes, ligeros y con tree-shaking |
| 15 | Estructura feature-first (core/shared/features con ui/logic/data) | Carpetas por tipo (components/, screens/) | Cada módulo aislado; la IA solo toca los archivos que necesita |
| 16 | Navegación por hash sin librería | react-router | La lección pide no instalar paquetes; se puede migrar después |

> Cada cambio técnico nuevo se agrega como una fila al final.