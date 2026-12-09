# PRD — Guardadito

## 1. Objetivo

Ayudar a jóvenes profesionistas y estudiantes con ingresos propios a entender en qué usan su dinero mediante el registro sencillo de ingresos y gastos, su clasificación por categoría y una vista del balance del mes.

El MVP se limita a finanzas personales registradas manualmente. Los importes se expresan en pesos mexicanos (MXN), los periodos siguen el mes calendario y cada usuario solo puede consultar y modificar sus propios datos.

### Métricas de éxito

- Registrar un movimiento toma menos de 10 segundos desde el dashboard.
- Los usuarios activos registran movimientos al menos 3 días por semana.
- Al menos el 50% de los usuarios define un presupuesto en su primer mes.

## 2. Historias de usuario

- Como usuario quiero crear una cuenta e iniciar sesión para mantener mis movimientos privados.
- Como usuario quiero registrar un ingreso o un gasto con monto, fecha y categoría para llevar un seguimiento de mi dinero.
- Como usuario quiero corregir o eliminar un movimiento para mantener mis registros actualizados.
- Como usuario quiero consultar mis categorías y crear categorías propias para organizar mis movimientos como me resulte útil.
- Como usuario quiero ver mis ingresos, gastos y balance neto del mes para entender mi situación mensual.
- Como usuario quiero ver mis gastos desglosados por categoría para identificar en qué se va mi dinero.
- Como usuario quiero definir un presupuesto mensual por categoría de gasto y consultar cuánto llevo utilizado para controlar mis gastos.
- Como usuario quiero recibir un aviso al alcanzar el 80% y al exceder el 100% de un presupuesto para poder ajustar mis gastos.

## 3. Requisitos del MVP

### Acceso y privacidad

- Permitir registro e inicio de sesión.
- Restringir la lectura y modificación de movimientos, categorías propias y presupuestos al usuario propietario.
- Las categorías base estarán disponibles para todos; cada usuario podrá crear y administrar sus propias categorías.

### Movimientos

- Permitir registrar, consultar, editar y eliminar ingresos y gastos.
- Cada movimiento debe tener tipo (ingreso o gasto), monto positivo en MXN, fecha y categoría. La descripción es opcional.
- Usar la fecha del movimiento para incluirlo en su mes calendario correspondiente.
- Permitir filtrar y consultar movimientos por periodo y categoría.

### Categorías

- Proveer una lista inicial de categorías, como comida, transporte y hogar.
- Permitir crear y renombrar categorías propias.
- Asociar cada movimiento con una categoría compatible con su tipo.
- No se puede eliminar una categoría que tenga movimientos o presupuestos asociados; solo se puede renombrar. Una categoría sin movimientos sí puede eliminarse.

### Presupuestos

- Permitir definir un límite mensual por categoría.
- Solo se pueden presupuestar categorías de tipo `gasto` o `ambos`.
- Calcular el gasto utilizado sumando los movimientos de tipo gasto de esa categoría durante el mes.
- Mostrar un aviso dentro de la aplicación al alcanzar el 80% del límite y otro al exceder el 100%.
- No trasladar montos no utilizados a meses posteriores.

### Resumen

- Mostrar para el mes seleccionado los totales de ingresos y gastos, y el balance neto calculado como ingresos menos gastos.
- Mostrar gráficamente los gastos por categoría y el avance de los presupuestos.
- El balance representa únicamente los movimientos registrados en el mes; no incluye saldos iniciales ni pretende representar saldos bancarios.

### Requisitos no funcionales

- Diseño responsivo: la app debe ser cómoda de usar en celular y en computadora.
- El dashboard debe cargar en menos de 2 segundos con hasta 1,000 movimientos.
- Toda la comunicación debe ir por HTTPS y los datos deben protegerse con políticas de acceso por usuario (Row Level Security de Supabase).
- La interfaz estará en español.

## 4. Fuera de alcance

- Cuentas bancarias, saldos por cuenta, sincronización bancaria y transferencias entre cuentas.
- Más de una moneda o conversión de moneda.
- Presupuestos acumulables entre meses.
- Gastos compartidos o colaboración entre usuarios.
- Exportación de datos, incluido CSV.
- Metas de ahorro independientes y seguimiento de su progreso; el resumen de balance mensual no equivale a una meta.
- Alertas por correo, SMS o notificaciones push.

## 5. Modelo de datos

Los importes se guardan como valores decimales positivos en MXN. `usuarios.id` corresponde al identificador de autenticación de Supabase. Una categoría base tiene `usuario_id` nulo y es de solo lectura para los usuarios; una categoría personalizada pertenece a un usuario.

| Tabla | Campo | Tipo / regla | Descripción |
|---|---|---|---|
| usuarios | id | UUID, PK | Identificador del usuario; coincide con el identificador de Supabase Auth. |
| usuarios | email | Texto, único, no nulo | Correo asociado a la cuenta. |
| usuarios | creado_en | Timestamp, no nulo | Fecha de creación del perfil. |
| categorias | id | UUID, PK | Identificador de la categoría. |
| categorias | usuario_id | UUID, FK → usuarios.id, nullable | Propietario de una categoría personalizada; nulo para categorías base. |
| categorias | nombre | Texto, no nulo | Nombre visible de la categoría. |
| categorias | tipo | Enum (`ingreso`, `gasto`, `ambos`), no nulo | Tipos de movimiento que admite la categoría. |
| categorias | es_base | Boolean, no nulo | Indica si es una categoría inicial de solo lectura. |
| categorias | creado_en | Timestamp, no nulo | Fecha de creación de la categoría. |
| movimientos | id | UUID, PK | Identificador del movimiento. |
| movimientos | usuario_id | UUID, FK → usuarios.id, no nulo | Usuario propietario del movimiento. |
| movimientos | categoria_id | UUID, FK → categorias.id, no nulo, ON DELETE RESTRICT | Categoría asignada al movimiento. |
| movimientos | tipo | Enum (`ingreso`, `gasto`), no nulo | Naturaleza del movimiento. |
| movimientos | monto | Decimal positivo, no nulo | Importe registrado en MXN. |
| movimientos | fecha | Date, no nulo | Fecha del movimiento; determina el mes al que pertenece. |
| movimientos | descripcion | Texto, nullable | Nota opcional del movimiento. |
| movimientos | creado_en | Timestamp, no nulo | Fecha de creación del registro. |
| presupuestos | id | UUID, PK | Identificador del presupuesto. |
| presupuestos | usuario_id | UUID, FK → usuarios.id, no nulo | Usuario propietario del presupuesto. |
| presupuestos | categoria_id | UUID, FK → categorias.id, no nulo, ON DELETE RESTRICT | Categoría de tipo `gasto` o `ambos`. |
| presupuestos | mes | Date (primer día del mes), no nulo | Mes calendario al que aplica el presupuesto. |
| presupuestos | monto_limite | Decimal positivo, no nulo | Límite de gasto mensual en MXN. |
| presupuestos | creado_en | Timestamp, no nulo | Fecha de creación del presupuesto. |

**Restricciones de unicidad:** un usuario no puede tener más de un presupuesto para la misma categoría y mes; el nombre de una categoría personalizada debe ser único para su usuario.

## 6. Diagramas

### Diagrama entidad-relación

```mermaid
erDiagram
    usuarios ||--o{ categorias : "crea"
    usuarios ||--o{ movimientos : "registra"
    categorias ||--o{ movimientos : "clasifica"
    usuarios ||--o{ presupuestos : "define"
    categorias ||--o{ presupuestos : "limita"

    usuarios {
        uuid id PK
        string email
        timestamp creado_en
    }

    categorias {
        uuid id PK
        uuid usuario_id FK
        string nombre
        enum tipo
        boolean es_base
        timestamp creado_en
    }

    movimientos {
        uuid id PK
        uuid usuario_id FK
        uuid categoria_id FK
        enum tipo
        decimal monto
        date fecha
        string descripcion
        timestamp creado_en
    }

    presupuestos {
        uuid id PK
        uuid usuario_id FK
        uuid categoria_id FK
        date mes
        decimal monto_limite
        timestamp creado_en
    }
```

### Flujo principal del usuario

```mermaid
flowchart TD
    A[Abrir Guardadito] --> B{¿Tiene sesión?}
    B -- No --> C[Registro / Inicio de sesión]
    C --> D[Dashboard del mes]
    B -- Sí --> D
    D --> E[Registrar movimiento]
    E --> F[Elegir tipo, monto, fecha y categoría]
    F --> G[Guardar]
    G --> H{¿Es gasto con presupuesto?}
    H -- No --> D
    H -- Sí --> I{¿Uso del presupuesto?}
    I -- Menos de 80% --> D
    I -- 80% a 100% --> J[Aviso: cerca del límite]
    I -- Más de 100% --> K[Aviso: presupuesto excedido]
    J --> D
    K --> D
    D --> L[Ver gastos por categoría y presupuestos]
```