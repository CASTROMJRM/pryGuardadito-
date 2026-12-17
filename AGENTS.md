# AGENTS.md — Guardadito

## Lectura obligatoria antes de programar
1. `docs/PRD.md` — alcance del MVP y modelo de datos.
2. `docs/ARCHITECTURE.md` — stack, carpetas y endpoints, antes de crear archivos.
3. `docs/DECISIONS.md` — no cambies lo ya decidido sin preguntar.

## Reglas de oro
- Archivos pequeños y modulares (máximo ~200 líneas).
- Frontend feature-first: cada módulo vive en `frontend/src/features/<modulo>/` con `ui/`, `logic/` y `data/`. Ver "Reglas de módulos" en `docs/ARCHITECTURE.md`.
- Si creas o mueves una carpeta, actualiza el árbol de `docs/ARCHITECTURE.md` en el mismo commit.
- No instales librerías nuevas sin preguntar primero.
- El frontend nunca habla directo con la base de datos: todo pasa por la API REST en `backend/`.
- En el backend: routes → controllers → services. Solo los services consultan Supabase.
- Todo endpoint nuevo valida con Zod, usa el middleware `auth`, filtra por `req.user.id` y se documenta en `docs/ARCHITECTURE.md`.
- Toda tabla nueva necesita su política RLS por `usuario_id`.
- Nada fuera del alcance de `docs/PRD.md` (ni transferencias, ni multimoneda).
- Si cambias una tabla o endpoint, actualiza `docs/PRD.md` o `docs/ARCHITECTURE.md` en el mismo commit.
- Nunca subas `.env` ni llaves de Supabase.
- Interfaz en español; montos en MXN con formato `$1,234.00`.
- Commits con Conventional Commits (`feat:`, `fix:`, `docs:`).