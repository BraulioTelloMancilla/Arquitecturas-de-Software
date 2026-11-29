# CRUD de Empleados con Spring Boot

Aplicación web para administrar empleados mediante operaciones de creación, consulta, edición y eliminación.

El proyecto se desarrolla para la materia **Arquitecturas de Software** y utiliza una base de datos MySQL o MariaDB local.

## Integrantes del equipo

- **Ivan Alejandro Chi Polanco** — [@ivn-chipo](https://github.com/ivn-chipo)

<img width="231" height="216" alt="Foto de Ivan Alejandro Chi Polanco" src="https://github.com/user-attachments/assets/666ed8a9-37f3-4c46-a4db-a5508422f9d7" />

- **Omar Sebastian Chim Canche** — [@KERMITH79](https://github.com/KERMITH79)

<img width="231" height="216" alt="Foto de Omar Sebastian Chim Canche" src="https://github.com/user-attachments/assets/3b411f77-7ba6-4ffc-87c8-dd40632af937" />

- **Braulio Tello Mancilla** — [@BraulioTelloMancilla](https://github.com/BraulioTelloMancilla)

<img width="231" height="216" alt="Foto de Braulio Tello Mancilla" src="https://github.com/user-attachments/assets/6aa365b5-d562-4076-b636-36a54d214c54" />

## Captura principal

La captura del listado se agregará en `docs/capturas/listado.png` cuando estén listas las capturas finales de la interfaz.

![Listado de empleados](docs/capturas/listado.png)

## Funcionalidades

- Consultar el listado de empleados y sus datos.
- Crear y editar empleados.
- Eliminar un empleado o seleccionar varios para eliminarlos en una sola acción.
- Validar que el nombre no esté vacío, tenga como máximo 100 caracteres y que el salario sea un valor válido no negativo.
- Mostrar mensajes de resultado y solicitar confirmación antes de eliminar.

## Tecnologías

- Java 17.
- Spring Boot 3.5.7: Spring MVC, Spring Data JPA y Spring Validation.
- Thymeleaf para renderizar las vistas del servidor.
- MySQL o MariaDB local.
- Bootstrap 5.3 y Bootstrap Icons.
- Maven Wrapper para ejecutar Maven sin instalarlo por separado.

## Requisitos previos

- JDK 17 o superior.
- MySQL 8 o MariaDB 10.4 o superior. Se puede usar el servidor MySQL incluido en XAMPP.
- Git.

**No es necesario instalar Maven**: el repositorio incluye Maven Wrapper.

## Instalación y ejecución

1. Clona el repositorio y entra en su carpeta:

   ```bash
   git clone https://github.com/BraulioTelloMancilla/Arquitecturas-de-Software.git
   cd Arquitecturas-de-Software
   ```

2. Enciende MySQL. En XAMPP, abre **Manage Servers → MySQL Database → Start**. Apache no es necesario.
3. Crea la base de datos ejecutando `database/schema.sql` y después `database/data.sql`. Consulta la sección [Base de datos](#base-de-datos) para ver las opciones.
4. La configuración predeterminada usa `root` sin contraseña. Si tus credenciales son diferentes, configura las variables antes de iniciar la aplicación:

   macOS/Linux:

   ```bash
   export DB_USER=tu_usuario
   export DB_PASSWORD=tu_contraseña
   ```

   Windows PowerShell:

   ```powershell
   $env:DB_USER="tu_usuario"
   $env:DB_PASSWORD="tu_contraseña"
   ```

   También se puede definir `DB_URL` si la instancia de MySQL no está en `localhost:3306` o la base de datos tiene otro nombre.

5. Inicia la aplicación desde la raíz del proyecto:

   macOS/Linux:

   ```bash
   ./mvnw spring-boot:run
   ```

   Windows:

   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

6. Abre [http://localhost:8080](http://localhost:8080) en el navegador.

Spring Boot DevTools está incluido para el desarrollo. Después de guardar cambios en una plantilla, recarga el navegador; en IntelliJ puede ser necesario ejecutar **Build → Build Project**.

## Base de datos

La aplicación usa MySQL (o MariaDB, el que incluye XAMPP) en `localhost:3306`.

Tabla `empleados`:

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | `BIGINT` | Identificador único (PK) |
| `nombre` | `VARCHAR(100)` | Nombre del empleado |
| `salario` | `DECIMAL(10,2)` | Salario (no negativo) |

### Crear la base de datos

Ejecuta los scripts de la carpeta `database/` en este orden:

1. `schema.sql`: crea la base `empleados_db` y la tabla `empleados` (si la tabla ya existe, la borra).
2. `data.sql`: inserta seis registros de ejemplo.

**Opción A: MySQL Workbench o phpMyAdmin.** Abre y ejecuta primero `schema.sql` y luego `data.sql`.

**Opción B: terminal.** Desde la raíz del repositorio:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/data.sql
```

En Windows también se pueden ejecutar los scripts desde MySQL Workbench o phpMyAdmin. Con XAMPP en macOS, el cliente está en `/Applications/XAMPP/xamppfiles/bin/mysql`.

### Configurar la conexión

Por defecto, la aplicación se conecta como `root` sin contraseña. La URL predeterminada es `jdbc:mysql://localhost:3306/empleados_db`. Se puede sobrescribir mediante las variables de entorno `DB_URL`, `DB_USER` y `DB_PASSWORD`, sin modificar `application.properties`.

macOS/Linux:

```bash
export DB_USER=root
export DB_PASSWORD=tu_contraseña
```

Windows PowerShell:

```powershell
$env:DB_USER="root"
$env:DB_PASSWORD="tu_contraseña"
```

## Estructura del proyecto

```text
.
├── database/
│   ├── schema.sql                 # Crea empleados_db y la tabla empleados
│   └── data.sql                   # Inserta seis empleados de ejemplo
├── docs/
│   ├── capturas/                  # Capturas de la aplicación para la documentación
│   └── reporte.md                 # Reporte de la actividad
├── src/main/java/com/arquitecturas/crud/
│   ├── CrudApplication.java       # Punto de entrada de Spring Boot
│   ├── controller/
│   │   └── EmpleadoController.java # Rutas web y coordinación con las vistas
│   ├── model/
│   │   └── Empleado.java          # Entidad y reglas de validación
│   ├── repository/
│   │   └── EmpleadoRepository.java # Acceso a datos con JpaRepository
│   └── service/
│       ├── EmpleadoNoEncontradoException.java # Error para IDs inexistentes
│       └── EmpleadoService.java    # Operaciones del CRUD
├── src/main/resources/
│   ├── static/
│   │   ├── css/estilos.css        # Estilos propios
│   │   └── js/                    # Selección y confirmación de eliminaciones
│   ├── templates/
│   │   ├── index.html             # Listado de empleados
│   │   └── form.html              # Formulario de alta y edición
│   ├── application.properties     # Configuración de Spring y conexión a MySQL
│   └── messages.properties        # Mensajes de conversión
├── mvnw                           # Maven Wrapper para macOS/Linux
├── mvnw.cmd                       # Maven Wrapper para Windows
└── pom.xml                        # Dependencias y configuración de Maven
```

## Arquitectura

La aplicación sigue el patrón MVC. El navegador realiza solicitudes HTTP al controlador; este coordina el modelo de la vista y delega las operaciones al servicio. El servicio contiene la lógica del CRUD y utiliza el repositorio para acceder a MySQL mediante JPA/Hibernate. Thymeleaf procesa las plantillas y devuelve HTML al navegador.

```mermaid
flowchart LR
    Navegador -->|HTTP| EmpleadoController
    EmpleadoController --> EmpleadoService
    EmpleadoService --> EmpleadoRepository
    EmpleadoRepository -->|JPA / Hibernate| MySQL[(MySQL)]
    EmpleadoController -->|Modelo| Thymeleaf[Vistas Thymeleaf]
    Thymeleaf -->|HTML| Navegador
```

## Rutas de la aplicación

| Método | Ruta | Acción | Vista o resultado |
|---|---|---|---|
| GET | `/` | Mostrar el listado | `index.html` con `${empleados}` |
| GET | `/empleados/nuevo` | Mostrar formulario de alta | `form.html` con `${empleado}` nuevo |
| POST | `/empleados` | Crear con los campos `nombre` y `salario` | Redirige a `/`; si falla la validación, vuelve a `form.html` |
| GET | `/empleados/{id}/editar` | Mostrar formulario de edición | `form.html` con `${empleado}` existente |
| POST | `/empleados/{id}` | Actualizar con los campos `nombre` y `salario` | Redirige a `/`; si falla la validación, vuelve a `form.html` |
| POST | `/empleados/{id}/eliminar` | Eliminar un empleado | Redirige a `/` |
| POST | `/empleados/eliminar-multiple` | Eliminar los empleados seleccionados; recibe un parámetro `ids` por casilla marcada | Redirige a `/` |

Después de crear, editar o eliminar, el listado recibe un mensaje flash en `${mensaje}`. Los errores se muestran en `${error}`, por ejemplo, si no se seleccionó ningún empleado o si el ID solicitado no existe. Las rutas no deben cambiarse sin coordinarlo con @KERMITH79.

## Solución de problemas

| Mensaje o problema | Causa probable y solución |
|---|---|
| `Communications link failure` o `Connection refused` | MySQL está apagado. Inícialo desde XAMPP → **Manage Servers → MySQL Database → Start**. |
| `Access denied for user 'root'` | La contraseña o el usuario no coinciden. Define `DB_PASSWORD` y, si corresponde, `DB_USER` con las credenciales de tu instalación. |
| `Unknown database 'empleados_db'` o `Schema-validation: missing table [empleados]` | No se ejecutó el esquema. Ejecuta `database/schema.sql` y luego `database/data.sql`. |
| `Port 8080 was already in use` | Otra instancia ocupa el puerto. Detén la aplicación anterior o libera el puerto 8080 antes de volver a iniciar. |
| XAMPP y MySQL de Homebrew intentan usar el puerto 3306 en macOS | Solo un servidor puede usar ese puerto a la vez. Detén uno de ellos; por ejemplo, para detener Homebrew ejecuta `brew services stop mysql`. |

## Convenciones de trabajo

- Trabajar en una rama propia creada desde `main` actualizado y abrir un PR hacia `main` con `Closes #<número>` en la descripción.
- Documentar con Javadoc las clases y métodos públicos cuando sea necesario; añadir comentarios breves en HTML solo cuando algo no sea obvio.
- Mantener en español los textos visibles de la aplicación.
- No modificar archivos fuera de los indicados en el issue correspondiente sin avisar en el issue o en el PR.

## Capturas y reporte de la actividad

Las capturas finales se toman con los estilos de la interfaz ya aplicados y los datos de ejemplo cargados. Guardarlas como PNG, recortadas a la ventana del navegador y con estos nombres para mantener los enlaces de la documentación:

| Archivo | Contenido |
|---|---|
| `docs/capturas/listado.png` | Página inicial con los seis empleados |
| `docs/capturas/seleccion.png` | Algunas casillas seleccionadas |
| `docs/capturas/nuevo.png` | Formulario de alta vacío |
| `docs/capturas/validacion.png` | Formulario con errores de nombre vacío y salario negativo |
| `docs/capturas/editar.png` | Formulario de edición con datos |
| `docs/capturas/modal.png` | Modal de confirmación abierto |
| `docs/capturas/mensaje.png` | Listado con una alerta de éxito |

El reporte de la actividad se ubicará en `docs/reporte.md`. Antes de redactarlo, confirmar con el equipo si el profesor solicita un formato específico (por ejemplo, portada, PDF o plantilla). Como mínimo, documentar la portada, introducción, marco de trabajo, arquitectura y responsabilidades de las clases, base de datos, recorrido de las operaciones con capturas, distribución del trabajo y conclusiones.
