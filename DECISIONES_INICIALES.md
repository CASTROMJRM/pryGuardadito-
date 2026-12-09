# Decisiones iniciales — Guardadito

## Enfoque
App de gestión personal: el usuario registra sus gastos (e ingresos) y ve en qué se le va el dinero. Sin cuentas bancarias ni transferencias.

## Casos borde que sí atiendo en el MVP
- Moneda y periodo → Una sola moneda (MXN) y mes calendario.
- Categorías → Lista base (comida, transporte, hogar, etc.) y el usuario puede crear las suyas.
- Alertas de presupuesto → Aviso al llegar al 80% y al exceder el 100% por categoría.
- Balance → Ingresos menos gastos del mes; sin saldos iniciales.
- Privacidad → Cada usuario ve solo sus datos (login + permisos por usuario).

## Lo que descarto por ahora
- Cuentas y transferencias entre cuentas → Fuera del alcance.
- Varias monedas → Complica el MVP.
- Presupuesto que se acumula al siguiente mes → Después del MVP.
- Gastos compartidos → Después del MVP.
- Exportar datos → Fase 2 (CSV).

## Stack mínimo
- Frontend: React + Vite → rápido para construir el dashboard.
- Backend: Node.js/Express (API REST) + BD + Auth: Supabase (PostgreSQL) → login, permisos y API listos sin servidor propio.
- Hosting: Vercel → despliegue gratis y automático desde GitHub.