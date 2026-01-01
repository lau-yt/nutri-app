# 📘 Proyecto – Frontend Vue + Supabase

## 🧦 Descripción

Este proyecto es una aplicación frontend desarrollada con **Vue 3 + TypeScript**, que utiliza **Supabase** como backend (autenticación y base de datos).

La arquitectura está pensada para **crecer en el tiempo**, manteniendo una clara separación de responsabilidades y facilitando el mantenimiento y la escalabilidad.

---

## 🏗️ Arquitectura general

```txt
src/
 ├─ api/                # Llamadas HTTP (Axios)
 ├─ types/              # Interfaces genéricas y compartidas entre múltiples módulos
 ├─ supabase/           # Cliente SDK de Supabase
 ├─ modules/            # Dominios del negocio
 ├─ components/         # Componentes reutilizables
 ├─ views/              # Vistas / páginas
 ├─ stores/             # Estado global (Pinia)
 ├─ types/              # Tipos globales compartidos
 ├─ utils/              # Helpers y utilidades
 └─ main.ts
```

### 📍 Interfaces de dominio

Las interfaces que pertenecen a un dominio específico del negocio viven dentro de su módulo correspondiente.

Ejemplos:

- `Patient`
- `Activity`
- `Nutritionist`

📂 Ubicación:

```txt
src/modules/*/*.types.ts

```
