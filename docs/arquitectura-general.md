# 📘 Proyecto – Frontend Vue + Supabase

## 🧦 Descripción

Este proyecto es una aplicación frontend desarrollada con **Vue 3 + TypeScript**, que utiliza **Supabase** como backend (autenticación y base de datos).

La arquitectura está pensada para **crecer en el tiempo**, manteniendo una clara separación de responsabilidades y facilitando el mantenimiento y la escalabilidad.

---

## 🏗️ Arquitectura general

```txt
src/
 ├─ api/                # Llamadas HTTP (Axios)
 ├─ composables/        # Hooks reutilizables (useAuth, usePatient, ...)
 ├─ config/             # Configuración de entorno, constantes
 ├─ helpers/            # Helpers y utilidades simples (dateFormat, etc.)
 ├─ layouts/            # Layouts de alto nivel (BaseLayout, ...)
 ├─ modules/            # Dominios del negocio (patients, plans, ...)
 ├─ router/             # Enrutador, rutas y middlewares (auth.guard)
 ├─ schemas/            # Esquemas de validación de formularios
 ├─ stores/             # Estado global (Pinia)
 ├─ supabase/           # Cliente SDK de Supabase
 ├─ types/              # Tipos globales genéricos compartidos
 ├─ views/              # Vistas / páginas
 ├─ assets/             # Estilos y recursos estáticos
 └─ main.ts             # Punto de entrada de la app
```

---

## 🧩 Módulos de dominio (`src/modules`)

Cada dominio de negocio vive dentro de un módulo propio. Por ejemplo:

- `src/modules/patients` → todo lo relacionado con pacientes.
- `src/modules/plans` → todo lo relacionado con planes de alimentación.

Dentro de cada módulo se suele seguir un patrón similar:

```txt
src/modules/patients/
 ├─ patient.api.ts       # Llamadas HTTP/DAO hacia Supabase o APIs
 ├─ patient.service.ts   # Lógica de negocio de pacientes
 ├─ patient.types.ts     # Interfaces y tipos del dominio Patient
```

La idea es que cada módulo concentre **API + lógica + tipos** de su dominio, evitando que la carpeta `src/` se llene de archivos sueltos.

---

## 📍 Interfaces de dominio

Las interfaces que pertenecen a un dominio específico del negocio viven dentro de su módulo correspondiente.

Ejemplos:

- `Patient`
- `Plan`
- `Nutritionist`

📂 Ubicación:

```txt
src/modules/*/*.types.ts
```

Los tipos que son más genéricos o compartidos entre módulos viven en `src/types`.

---

## 🔁 Flujo de datos típico

Ejemplo: "Listar pacientes" desde una vista.

1. La vista `PatientView.vue` (en `src/views/patients`) se monta.
2. La vista usa un store de Pinia (`patient.store.ts`) o un composable (`usePatient.ts`).
3. El store/composable llama a un método del servicio de dominio (`patient.service.ts`).
4. El servicio utiliza `patient.api.ts` para obtener datos desde Supabase o Axios.
5. Los datos se normalizan/transforman a tipos de dominio (`Patient`) definidos en `patient.types.ts`.
6. La vista renderiza los datos usando componentes reutilizables como `DataTable.vue` o `CardPatient.vue`.

Este flujo ayuda a mantener separada la **vista**, la **orquestación de estado** y la **lógica de negocio / acceso a datos**.

---

## 🧠 Composables (`src/composables`)

Los composables encapsulan lógica reutilizable que puede ser usada en distintas vistas o componentes.

Ejemplos en el proyecto:

- `useAuth.ts` → Maneja login, registro, logout y estado de usuario autenticado.
- `useForm.ts` → Lógica genérica para manejo de formularios, integración con esquemas.
- `usePatient.ts` → Operaciones comunes sobre pacientes (carga de lista, detalle, etc.).

Reglas generales:

- Nombrar siempre como `useXxx.ts`.
- No acceder directamente al DOM; trabajar con estado reactivo y servicios.

---

## ✅ Validación de formularios (`src/schemas`)

Los formularios se validan mediante esquemas definidos en la carpeta `schemas`.

Ejemplos:

- `loginFormSchema.ts`
- `registerFormSchema.ts`
- `patientFormSchema.ts`
- `planFormSchema.ts`

Estos esquemas se consumen típicamente desde `FormRenderer.vue` y/o composables de formularios.

Beneficios:

- Validación centralizada y reutilizable.
- Tipado más seguro cuando se combina con TypeScript.

---

## 🔐 Autenticación y routing

- El cliente de Supabase se instancia en `src/supabase/supabaseClient.js`.
- El enrutador principal vive en `src/router/index.ts`.
- La protección de rutas autenticadas se realiza mediante `src/router/middleware/auth.guard.ts`.

Flujo típico:

1. El usuario intenta acceder a una ruta protegida.
2. El `auth.guard` verifica si hay sesión activa (store de auth o Supabase).
3. Si no hay sesión, redirige a la vista de login.
4. Si la hay, permite el acceso a la ruta.

---

## 🧺 Componentes reutilizables

La carpeta `src/components` agrupa componentes genéricos que pueden reutilizarse en distintas vistas:

- `DataTable.vue` → Tabla genérica para listados.
- `Header.vue`, `Footer.vue` → Layout global.
- `detail/CardPatient.vue` → Tarjeta de detalle de paciente.
- `form/FormRenderer.vue` → Render dinámico de formularios basado en esquemas.

Objetivo: evitar duplicar markup y lógica en las vistas.

---

## 🎨 Layouts

- `src/layouts/BaseLayout.vue` define el esqueleto principal (header, footer, main content).
- Las vistas se incrustan dentro del layout para mantener consistencia visual.

---

## 📦 Stores (Pinia)

Los stores viven en `src/stores`.

Ejemplos:

- `auth.store.ts` → Manejo de sesión, usuario actual, tokens.
- `patient.store.ts` → Estado relacionado con pacientes (lista, seleccionado, etc.).

Recomendaciones:

- Mantener los stores livianos: orquestan estado y delegan lógica compleja a los servicios de dominio.

---

## 🧪 Buenas prácticas y extensiones

- Mantener la lógica de negocio fuera de las vistas (`.vue`).
- Preferir composición vía composables y servicios en lugar de componentes gigantes.
- Respetar la convención de nombres (`*.service.ts`, `*.api.ts`, `*.types.ts`).
- Añadir nueva funcionalidad creando primero un módulo de dominio, y luego las vistas que lo consumen.

Con estas guías, el proyecto se mantiene ordenado y escalable a medida que crece.
