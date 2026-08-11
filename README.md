# Torre Jardín - Dashboard Frontend

Frontend de gestión hotelera construido con React, Vite y Tailwind CSS v4.

## Ejecutar

```bash
npm install
npm run dev
```

Luego abre la URL que muestre Vite (normalmente `http://localhost:5173`).

## Estructura

- `src/components/layout`: layout general, sidebar y barra superior.
- `src/components/ui`: componentes visuales reutilizables.
- `src/pages`: páginas por módulo.
- `src/services`: capa preparada para conectar API/backend.
- `src/data`: información mock para que el frontend funcione sin backend.
- `src/hooks`: hooks reutilizables.

## Módulos incluidos

- Dashboard
- Huéspedes
- Reservas
- Habitaciones
- Locales
- Inventario
- Gastos
- Caja chica
- Reportes
- Administración

La información actual es mock. La capa `services/hotelService.js` está preparada para reemplazarse luego por llamadas HTTP al backend.
