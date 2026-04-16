# React TypeScript Login and User CRUD

Este proyecto implementa un login modular con React + TypeScript, una clase UserStore con operaciones CRUD y logs simulados, y un decorador para enriquecer datos automáticamente.

## Requisitos previos

- Node.js (versión 16 o superior)
- npm

## Instalación

1. Clona o descarga el proyecto.
2. Ejecuta `npm install` para instalar las dependencias.

## Cómo ejecutar el proyecto

Ejecuta `npm run dev` para iniciar el servidor de desarrollo. La aplicación estará disponible en `http://localhost:5173`.

## Cómo probar el login

1. Abre la aplicación en el navegador.
2. Ingresa las credenciales:
   - Username: `admin`, Password: `123`
   - O Username: `user1`, Password: `pass`
3. Haz clic en "Login".
4. Si las credenciales son correctas, verás "Login successful" y serás redirigido a la vista Home.

## Cómo probar los métodos CRUD

En la vista Home:
1. Haz clic en "List Users" para ver la lista de usuarios en pantalla y el log "GET /users" en la consola.
2. Haz clic en "Create User" para crear un nuevo usuario. Verás el log "POST /users" en consola, y el usuario tendrá `role: "user"` y `createdAt` agregado automáticamente por el decorador.

Para probar otros métodos, puedes modificar el código en `Home.tsx` para agregar botones para `findByName`, `update`, `remove`.

## Verificación del decorador

Al crear un usuario, verifica en la consola que se imprima "POST /users" y que el usuario creado tenga las propiedades `role` y `createdAt` agregadas automáticamente.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
