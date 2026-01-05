<div align="center">

# 🥗 Nutri App

Aplicación web para gestionar pacientes y planes de alimentación, construida con **Vue 3 + TypeScript**, **Vite** y **Supabase** como backend (autenticación y base de datos).

</div>

## 📌 Características principales

- Autenticación de usuarios con Supabase (registro, login, logout).
- Gestión de pacientes: listado, detalle y formulario de alta/edición.
- Gestión de planes nutricionales asociados a pacientes.
- Arquitectura modular por dominios (`patients`, `plans`, etc.).
- Manejo de estado global con **Pinia**.
- Validación de formularios con esquemas en `src/schemas`.

> Para más detalle sobre la organización interna del proyecto revisa la documentación de arquitectura en [docs/arquitectura-general.md](docs/arquitectura-general.md).

---

## 🚀 Tecnologías

- [Vue 3](https://vuejs.org/) + [Vite](https://vite.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Pinia](https://pinia.vuejs.org/) para gestión de estado.
- [Vue Router](https://router.vuejs.org/) para enrutamiento.
- [Supabase](https://supabase.com/) como BaaS (autenticación y base de datos).
- [Axios](https://axios-http.com/) para llamadas HTTP.

---

## 🗂️ Estructura del proyecto (resumen)

```txt
src/
 ├─ api/                # Llamadas HTTP (Axios) y mapeo de errores en supabase
 ├─ modules/            # Dominios del negocio (patients, plans, ...)
 ├─ components/         # Componentes reutilizables
 ├─ views/              # Vistas / páginas
 ├─ stores/             # Estado global (Pinia)
 ├─ schemas/            # Esquemas de validación de formularios
 ├─ supabase/           # Cliente SDK de Supabase
 ├─ types/              # Tipos globales genéricos compartidos
 └─ main.ts             # Punto de entrada de la app
```

Para mas información de la arquitectura y convenciones ver [docs/arquitectura-general.md](docs/arquitectura-general.md).

---

## ⚙️ Requisitos previos

- Node.js 18+ (recomendado LTS).
- npm o pnpm instalado globalmente.
- Cuenta de Supabase y proyecto configurado.

---

## 🔐 Variables de entorno

La configuración de Supabase y otros secretos se manejan mediante variables de entorno Vite.

1. Crea un archivo `.env.local` en la raíz del proyecto.
2. Define las variables necesarias (ejemplo):

```bash
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxxxxxxxxxxxxxxxxxxxxxxx
```

Revisa [src/config/env.ts](src/config/env.ts) para ver qué variables se leen desde el entorno.

---

## 🧑‍💻 Configuración del proyecto

Instalar dependencias:

```bash
npm install
```

### Desarrollo (hot-reload)

```bash
npm run dev
```

La app quedará disponible típicamente en `http://localhost:5173` (o el puerto que asigne Vite).

### Revisión de tipos y build de producción

```bash
npm run build
```

## 🧭 Navegación principal

Algunas vistas clave se encuentran en `src/views/`:

- Home: `HomeView.vue`
- Autenticación: `LoginView.vue`, `RegisterView.vue`
- Pacientes: `patients/PatientView.vue`, `patients/PatientDetailView.vue`, `ListadoPacientes.vue`
- Planes: `newPlanView.vue` (la misma es utilizada dentro de `patients/PatientDetailView.vue`)

El enrutador principal está definido en [src/router/index.ts](src/router/index.ts), con middleware de autenticación en [src/router/middleware/auth.guard.ts](src/router/middleware/auth.guard.ts).

---

## 🧦 Estilo de código y arquitectura

- Interfaces de dominio local están en `src/modules/**.types.ts`.
- Tipos genéricos se ubican en `src/types`.
- Lógica de negocio por dominio en `src/modules/*/*.service.ts` y `*.api.ts`.
- Hooks/composables reutilizables en `src/composables`.

Más detalles en la guía de arquitectura: [docs/arquitectura-general.md](docs/arquitectura-general.md).

---

## 🧪 Tests

En caso de añadir tests en el futuro, se recomienda seguir la misma organización modular (por dominio) y colocarlos junto a los módulos correspondientes o en una carpeta `tests/` paralela.

---

## 📦 Despliegue

El proyecto es compatible con despliegue en **Vercel**, **Netlify** o cualquier plataforma estática.

Pasos generales:

1. Ejecutar el build de producción:

   ```bash
   npm run build
   ```

2. Publicar la carpeta de salida `dist/` en tu proveedor de hosting.

En el caso de Vercel, revisa [vercel.json](vercel.json) para la configuración específica.

---

## 🤝 Contribución

1. Haz un fork del repositorio.
2. Crea una rama descriptiva: `feat/nueva-funcionalidad` o `fix/bug-x`.
3. Abre un Pull Request explicando cambios y contexto.

---

## 📄 Licencia

Este proyecto se utiliza con fines educativos dentro del bootcamp de Código Facilito y también como parte de mi portafolio personal para demostrar habilidades con **Vue 3 + Vite**, **TypeScript** y buenas prácticas de arquitectura frontend.

Por ahora el proyecto no declara una licencia abierta específica (MIT, Apache, etc.), por lo que todos los derechos quedan reservados. Si en el futuro se publica como software open source, esta sección se actualizará indicando la licencia elegida.
