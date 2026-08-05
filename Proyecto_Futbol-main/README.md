# GolPass - Sistema de Reservas de Eventos Deportivos ⚽🎫

¡Bienvenido al repositorio oficial de **GolPass**! Este es un sistema de gestión y reserva de boletos diseñado bajo una robusta arquitectura de microservicios para soportar la alta concurrencia generada por los partidos de fútbol más importantes (clásicos, finales).

Este proyecto ha sido desarrollado como parte del Examen Complexivo para la Carrera de Software de la Universidad de las Fuerzas Armadas (ESPE).

---

## 🏗️ Arquitectura del Sistema

El proyecto sigue una arquitectura Desacoplada y Políglota compuesta por:
- **Frontend:** Single Page Application (SPA) en React + Vite.
- **Backend (Microservicios):**
  - **Usuarios & Autenticación (Spring Boot):** Gestiona los roles, usuarios y emite tokens JWT. Se conecta a una base de datos PostgreSQL.
  - **Catálogo de Partidos (NestJS):** Gestiona los estadios, secciones, asientos y eventos deportivos. Se conecta a una base de datos MySQL.
  - **Reservas (NestJS):** Actúa como el motor transaccional evitando la sobreventa (Double-Booking), manejando estados temporales y generando códigos QR. Se conecta a MySQL.

---

## 🚀 Requisitos Previos

Asegúrate de tener instalados los siguientes programas en tu entorno local:
- [Node.js](https://nodejs.org/es/) (v18 o superior)
- [Java Development Kit - JDK](https://www.oracle.com/java/technologies/downloads/) (v17 o superior) y Maven.
- [MySQL Server](https://dev.mysql.com/downloads/mysql/) (v8+)
- [PostgreSQL](https://www.postgresql.org/download/) (v14+)

---

## 🛠️ Instrucciones de Despliegue Local

### 1. Clonar el repositorio
```bash
git clone <URL_DE_TU_REPOSITORIO>
cd Proyecto_Futbol-main
```

### 2. Configurar las Bases de Datos
1. Inicia tus servidores de MySQL y PostgreSQL.
2. Abre el archivo `entregable_2_script_sql.sql` (ubicado en la raíz del proyecto) y ejecútalo en tu cliente SQL favorito (ej. DBeaver o MySQL Workbench) para crear las bases de datos de NestJS (`golpass_db`) y poblar las tablas iniciales con el Seed.
3. Asegúrate de tener una base de datos llamada `reservas_futbol_usuarios` vacía en tu servidor PostgreSQL para el microservicio de Spring Boot (se autoconfigurará).

### 3. Variables de Entorno (.env)

Debes crear un archivo `.env` en cada subproyecto. A continuación, te mostramos los ejemplos:

**Para el Frontend (`/frontend/.env`):**
```env
VITE_API_URL=http://localhost:3005/api
VITE_AUTH_URL=http://localhost:8081/api/auth
```

**Para Eventos y Reservas (`/Backend/eventos-ms/.env` y `/Backend/reservas-ms/.env`):**
```env
PORT=3005
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_NAME=golpass_db
JWT_SECRET=tu_super_secreto_jwt
```

**Para Autenticación en Spring Boot (`/Backend/master-ms/src/main/resources/application.properties`):**
```properties
server.port=8081
spring.datasource.url=jdbc:postgresql://localhost:5433/reservas_futbol_usuarios
spring.datasource.username=postgres
spring.datasource.password=postgrespassword
jwt.secret=tu_super_secreto_jwt
```
*(Nota: Ajusta los puertos y contraseñas según tu entorno local).*

---

### 4. Compilación y Ejecución (Paso a Paso)

Debes levantar los 4 componentes en terminales diferentes:

**A. Levantar Microservicio de Usuarios (Spring Boot)**
```bash
cd Backend/master-ms
mvnw spring-boot:run
```

**B. Levantar Microservicio de Partidos (NestJS)**
```bash
cd Backend/eventos-ms
npm install
npm run start:dev
```

**C. Levantar Microservicio de Reservas (NestJS)**
```bash
cd Backend/reservas-ms
npm install
npm run start:dev
```

**D. Levantar Frontend (React)**
```bash
cd frontend
npm install
npm run dev
```

---

## 💻 Acceso a la Aplicación Web

Una vez que todos los servicios estén corriendo, abre tu navegador web e ingresa a:
👉 **http://localhost:5173**

Puedes iniciar sesión con las siguientes credenciales de prueba pre-cargadas (Seed):
- **Administrador:** `mbolanos` / *(Contraseña configurada en tu base de datos local)*
- **Hincha/Cliente:** `jperez` / *(Contraseña configurada en tu base de datos local)*

---

### 📋 Licencia y Autoría
Elaborado por: **Mateo Sebastian Bolaños Moreno**
Sangolquí, 2026. Todos los derechos reservados.
