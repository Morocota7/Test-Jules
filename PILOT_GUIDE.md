
# 🦊 Guía del Piloto - Exito AI

¡Bienvenido al piloto de **Exito AI**, tu asistente de ventas humanizado! Esta guía te ayudará a poner en marcha el proyecto rápidamente, con algunos trucos de "viejo zorro" para que nada te detenga.

## 🚀 Inicio Rápido

1. **Motores Listos**: Asegúrate de tener Node.js instalado.
2. **Instalación**: En la carpeta del proyecto, abre una terminal y corre:
   ```bash
   npm install
   ```
3. **Ignición**: Arranca el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. **Despegue**: Abre tu navegador en [http://localhost:8080](http://localhost:8080).

---

## 🦊 Trucos de Viejo Zorro

### 1. El Salto del Login (Bypass)
Si no quieres configurar una base de datos o cuentas ahora mismo, puedes entrar directamente al Dashboard.
- Abre la consola del navegador (F12 o Ctrl+Shift+I).
- Escribe esto y dale a Enter:
  ```javascript
  localStorage.setItem('exito_auth_state', 'true');
  window.location.href = '/dashboard';
  ```
- ¡Listo! Estás dentro sin preguntar.

### 2. Remedio Santo: Limpieza Profunda
Si de repente ves errores extraños o algo no carga bien después de una actualización:
- Borra la carpeta `node_modules`.
- Borra el archivo `package-lock.json`.
- Corre `npm install` de nuevo.
- El 90% de los problemas técnicos se curan así.

### 3. El Puerto Bloqueado
Si al correr `npm run dev` te dice que el puerto 8080 ya está en uso por otro programa:
- Puedes cambiarlo en el archivo `vite.config.ts`.
- O puedes buscar qué lo está usando y cerrarlo. En Linux/Mac: `lsof -i :8080` para ver el PID y luego `kill -9 <PID>`.

---

## 🛠️ ¿Qué hay de nuevo en este Piloto?

- **Análisis de Top Productos**: Mira qué es lo que más mencionan tus clientes en la sección de Análisis.
- **Club VIP**: Identifica a tus mejores clientes automáticamente para planes de fidelización.
- **Listas de Difusión**: Crea campañas rápidas desde la pestaña de Contactos.
- **Remarketing Automático**: Configura el bot en cada chat para que no se pierda ninguna venta.

¡Mucho éxito con el piloto! 🚀🦊
