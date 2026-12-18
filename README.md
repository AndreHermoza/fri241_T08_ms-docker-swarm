# Microservicio reactivo orquestado con Docker Swarm

Este proyecto es un microservicio reactivo desarrollado con **Spring Boot**, diseñado para la gestión de usuarios. Forma parte de una arquitectura que incluye un frontend en **Angular** y una base de datos **MySQL**, todo orquestado mediante **Docker**.

## Tecnologías Utilizadas

- **Java 17**
- **Spring Boot 4.0.5** (WebFlux - Programación Reactiva)
- **Spring Data R2DBC** (Acceso reactivo a base de datos)
- **MySQL 8.0**
- **Project Lombok**
- **Docker & Docker Compose**

## Requisitos Previos

Asegúrate de tener instalado lo siguiente:
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Java 17 JDK](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html) (para ejecución local)
- [Maven](https://maven.apache.org/download.cgi) (para ejecución local)

---

## Cómo Ejecutar el Proyecto

### Opción 1: Usando Docker Compose (Recomendado)
Esta es la forma más sencilla de levantar todo el ecosistema (Backend, Frontend y DB).

1. Abre una terminal en la raíz del proyecto.
2. Ejecuta el siguiente comando:
   ```bash
   docker-compose up --build -> para leventar el proyecto.
   docker compose down -> para detener el proyecto.
   ```
3. Una vez que los contenedores estén activos:
   - **Backend**: [http://localhost:8080](http://localhost:8080)
   - **Frontend**: [http://localhost:4200](http://localhost:4200)
   - **MySQL**: Puerto `3306` (interno del contenedor)

### Opción 2: Ejecución Manual (Local)
Si prefieres ejecutar solo el backend localmente, sigue estos pasos:

1. **Base de Datos**: Debes tener una instancia de MySQL corriendo con la base de datos `usuarios` y un usuario `root` con contraseña `root` (o configurar variables de entorno en `application.yaml`).
2. **Construir el proyecto**:
   ```bash
   ./mvnw clean install
   ```
3. **Ejecutar la aplicación**:
   ```bash
   ./mvnw spring-boot:run
   ```

---

### Opción 3: Despliegue en Docker Swarm

`docker-stack.yml` despliega el mismo sistema en un clúster Swarm con prácticas de alta disponibilidad:

| Característica | Configuración | Para qué sirve |
|---|---|---|
| Réplicas | `spring-backend`: 2 | Si un contenedor cae, el otro sigue atendiendo |
| Actualización progresiva | `parallelism: 1`, `delay: 10s` | Actualiza una réplica a la vez, sin cortar el servicio |
| Reinicio automático | `restart_policy: on-failure` | Swarm levanta de nuevo los contenedores que fallan |
| Healthcheck | `mysqladmin ping` cada 10 s | Detecta si la base de datos dejó de responder |
| Red overlay | `spring-stack-network` | Comunicación entre servicios a través de los nodos del clúster |

```bash
docker swarm init
docker build -t spring-backend:latest .
docker stack deploy -c docker-stack.yml t08
docker service ls                                  # estado y réplicas
docker service scale t08_spring-backend=3          # escalar horizontalmente
docker service logs -f t08_spring-backend          # logs agregados de todas las réplicas
docker stack rm t08                                # eliminar el stack
```

> Las credenciales `root/root` de MySQL son solo para el entorno local de práctica. En producción se usarían Docker Secrets.

## Cómo Probar el Proyecto

### Endpoints de la API
La API base es `http://localhost:8080/api/user`. Aquí tienes los principales endpoints:

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/user` | Lista todos los usuarios. |
| `GET` | `/api/user/{id}` | Obtiene un usuario por su ID. |
| `POST` | `/api/user` | Crea un nuevo usuario (requiere JSON en el body). |
| `PUT` | `/api/user/{id}` | Actualiza un usuario existente. |
| `GET` | `/api/user/status` | Verifica el estado detallado del servicio. |
| `GET` | `/api/user/health` | Health check básico para monitoreo. |

#### Ejemplo de POST (Crear Usuario):
```json
{
  "name": "Juan",
  "last_names": "Perez",
  "email": "juan.perez@example.com",
  "password": "miPasswordSegura"
}
```

### Monitoreo y Salud (Spring Actuator)
El proyecto incluye Spring Actuator para monitorear la salud de la aplicación:
- **Estado de Salud**: [http://localhost:8080/api/user/health](http://localhost:8080/actuator/health)

---

## Estructura del Proyecto

- `src/main/java`: Código fuente de la aplicación (Modelos, Servicios, Controladores).
- `src/main/resources`: Configuración (`application.yaml`).
- `docker-compose.yml`: Definición de los servicios de infraestructura.
- `import.sql`: Script de inicialización de la base de datos.
- `Dockerfile`: Configuración para la creación de la imagen del backend.

---

## Autores

Proyecto en equipo: Andre Hermoza, Josemaria Valenzuela y Eduardo Azaldegui.
