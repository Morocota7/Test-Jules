# Exito AI - Chatbot Humanizado

**Exito AI** es una plataforma avanzada para gestionar tus redes sociales con un asistente impulsado por inteligencia artificial que responde con un toque humano. Centraliza tus conversaciones de Instagram, Facebook y WhatsApp en un solo lugar.

## 🚀 Características Principales

- **Gestión Unificada**: Todos tus mensajes y comentarios en una única bandeja de entrada.
- **Análisis de Sentimiento**: Identifica automáticamente el tono de tus clientes (positivo, neutral o negativo).
- **Seguimiento de Estado**: Clasifica tus chats como Pendiente, Enviado, Compró o Declinó.
- **Remarketing Automático**: Configura recordatorios para clientes que no han respondido después de unos días.
- **Listas de Difusión**: Crea campañas personalizadas para promociones y descuentos.
- **Analítica Avanzada**: Descubre los productos más mencionados y gestiona tu Club VIP de fidelización.

## 🛠️ Tecnologías

Este proyecto está construido con:

- **Vite** & **React**
- **TypeScript**
- **Tailwind CSS** & **shadcn/ui**
- **Lucide React** & **React Icons**
- **Recharts** (para analíticas)
- **Capacitor** (para soporte móvil)

## 📋 Cómo empezar

Consulta la [PILOT_GUIDE.md](./PILOT_GUIDE.md) para obtener instrucciones detalladas sobre cómo ejecutar el piloto y trucos avanzados de configuración.

```sh
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## 🦊 Trucos Rápidos

Si quieres entrar al Dashboard sin configurar cuentas, usa este comando en la consola del navegador:
```javascript
localStorage.setItem('exito_auth_state', 'true');
window.location.href = '/dashboard';
```
