# 🏨 App de Reserva de Hotel - TP Final

**Alumno:** Gramajo Ana
**Materia:** Programación III - Tecnicatura Universitaria en Programación (UTN)
**Descripción:** Sistema Full-Stack para gestión de reservas hoteleras con panel de administrador, autenticación segura y base de datos relacional.

## 🚀 Instalación y Uso
1. Clonar el repositorio.
2. Ejecutar el script `database.sql` en MySQL (XAMPP).
3. Instalar las dependencias en la terminal: `npm install`
4. Crear un archivo `.env` en la raíz (basado en el `.env.example`) con las credenciales de la BD y el `JWT_SECRET`.
5. Iniciar el servidor: `npx nodemon server.js` o `node server.js`
6. Abrir en el navegador: `http://localhost:3000`

*(Nota: Para acceder al Panel Admin, cambiar el rol de un usuario a 'admin' directamente en la tabla usuarios).*

---

## Preguntas Conceptuales

**1. ¿Qué es un servidor web y cómo funciona el ciclo request-response?**
Un servidor web es un software/hardware que procesa peticiones de clientes (navegadores) a través de internet (protocolo HTTP). En el ciclo request-response, el cliente envía una solicitud (Request) buscando un recurso; el servidor la recibe, la procesa (ejecuta lógica, consulta la base de datos) y devuelve una respuesta (Response) con los datos solicitados o un código de error.

**2. ¿Qué es Express y por qué lo usamos en lugar de usar solo Node.js?**
Express es un framework minimalista para Node.js. Lo usamos porque simplifica enormemente la creación de servidores web y APIs. Mientras que en Node.js puro habría que escribir mucho código manual para manejar rutas o procesar JSON, Express ofrece métodos sencillos (app.get, app.post) y permite usar "middlewares" para estructurar el proyecto de forma más limpia.

**3. ¿Qué es un JWT y cómo se diferencia de guardar la sesión en el servidor?**
JWT (JSON Web Token) es un estándar para transmitir información segura entre partes como un objeto JSON firmado. Se diferencia de las sesiones tradicionales en que es "Stateless" (sin estado): el servidor no guarda información de la sesión en su memoria o base de datos. Toda la información del usuario viaja encriptada dentro del propio token que guarda el cliente, lo que hace que el sistema sea más rápido y escalable.

**4. ¿Qué ventaja tiene usar un procedimiento almacenado en lugar de escribir ese SQL desde Node.js?**
La ventaja principal es el rendimiento y la seguridad. Al estar guardado y precompilado en el motor de la base de datos, se ejecuta más rápido que enviar múltiples consultas desde Node.js. Además, reduce el tráfico de red, centraliza la lógica de negocio compleja en la base de datos y protege contra inyecciones SQL.

**5. ¿Por qué es importante usar transacciones? Pone un ejemplo de cuando un ROLLBACK salva la integridad de los datos.**
Son vitales para asegurar que operaciones múltiples se completen en su totalidad (COMMIT) o no se haga ninguna (ROLLBACK). Ejemplo: En este sistema, al hacer una reserva, si se guarda el registro de la reserva pero luego falla el sistema y no se actualiza la fecha de la base de datos, el hotel tendría una reserva fantasma. El ROLLBACK cancela todo si cualquier paso falla, manteniendo la información coherente.

**6. ¿Qué es un trigger? Describe el trigger que implementaste y en qué momento se dispara.**
Un trigger (disparador) es una regla automática en la base de datos que ejecuta código SQL al ocurrir un evento (INSERT, UPDATE, DELETE). En este proyecto, se implementó `trg_actualizar_disponibilidad`, el cual se dispara automáticamente (AFTER INSERT) en la tabla `reservas`. Cuando un cliente completa una reserva, el trigger busca el ID de esa habitación y cambia su campo `disponible` a `FALSE` (0) sin necesidad de que Node.js lo solicite.