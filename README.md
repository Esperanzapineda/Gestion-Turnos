# Sistema de Gestión de Turnos Bancarios

Este proyecto es una aplicación web full-stack diseñada para gestionar la reserva de turnos en una entidad bancaria. Permite a los clientes registrarse, iniciar sesión y administrar sus citas de manera eficiente, respetando las reglas de negocio como horarios de atención y políticas de cancelación.

---

## ✨ Características Principales

-   **Registro de Usuarios**: Sistema de registro para nuevos clientes con validación de edad (solo mayores de 18 años).
-   **Autenticación Segura**: Inicio de sesión con nombre de usuario y contraseña. Las contraseñas se almacenan de forma encriptada.
-   **Gestión de Turnos**:
    -   Agendar nuevos turnos dentro del horario laboral (Lunes a Viernes, de 8:00 am a 4:00 pm).
    -   Visualizar un listado de turnos pasados y futuros.
    -   Cancelar turnos existentes con al menos un día de antelación.
-   **Validaciones de Negocio**:
    -   Límite de **máximo 2 turnos por día** por usuario.
    -   Restricción para agendar turnos durante los fines de semana.
    -   Los turnos cancelados no pueden ser reprogramados.

---

## 🛠️ Tecnologías Utilizadas

-   **Frontend**: React, CSS Modules
-   **Backend**: Node.js, Express.js
-   **Librerías destacadas**: Axios, React Router, Day.js

---

## 🚀 Cómo Empezar

Sigue estos pasos para configurar y ejecutar el proyecto en tu entorno local.

### Prerrequisitos

Asegúrate de tener instalado lo siguiente:
-   [Node.js](https://nodejs.org/) (v16 o superior)
-   [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)

### Instalación y Ejecución

1.  **Clona el repositorio**
    ```bash
    git clone https://github.com/tu-usuario/PM3-Esperanzapineda.git
    cd PM3-Esperanzapineda
    ```

2.  **Configura y ejecuta el Backend**
    ```bash
    cd back
    npm install
    # (Opcional) Crea un archivo .env si necesitas variables de entorno personalizadas
    npm start
    ```
    El servidor backend se ejecutará en `http://localhost:3000`.

3.  **Configura y ejecuta el Frontend**
    ```bash
    cd ../front
    npm install
    npm start
    ```
    La aplicación de React se abrirá en tu navegador, generalmente en `http://localhost:5173`.

---

## 📋 Historias de Usuario

### 1. Registro obligatorio

El sistema debe permitir que los usuarios se registren proporcionando:

- Nombre completo
- Fecha de nacimiento
- Nombre de usuario
- Contraseña

**Restricción:** Solo los usuarios **mayores de 18 años** pueden registrarse.

#### 1.1 Criterios de aceptación: Validación de edad
- El formulario de registro debe solicitar la **fecha de nacimiento**.
- El programa debe **calcular la edad del usuario**.
- Si el usuario es **menor de 18 años**, el registro debe ser rechazado.

---

### 2. Autenticación requerida

Después del registro, el usuario debe **iniciar sesión** con su nombre de usuario y contraseña para acceder a las funcionalidades de turnos.

Los usuarios **no autenticados** no pueden ver ni agendar turnos.

#### 2.1 Criterios de aceptación: Registro seguro
- El sistema debe validar que el **usuario no esté registrado previamente**.
- Las **contraseñas deben almacenarse encriptadas**.

---

### 3. Agendamiento de turnos

Un usuario autenticado podrá:

- Agendar **máximo 2 turnos por día**
- **No reprogramar turnos cancelados**
- Agendar turnos solo dentro del horario de atención:  
  **8:00 am a 4:00 pm (lunes a viernes)**

#### 3.1 Criterios de aceptación: Inicio de sesión
- Validación del usuario con **nombre de usuario y contraseña**.
- Si las credenciales son incorrectas, se muestra un **mensaje de error**.
- El usuario solo puede agendar turnos **entre las 8:00 am y 4:00 pm**.
- El sistema debe **bloquear turnos en fines de semana** y mostrar mensaje de error si se intenta agendar fuera del horario o días hábiles.

---

### 4. Cancelación de turnos

Los usuarios pueden **cancelar turnos** con al menos **un día de anticipación**.

**Restricción:** Un turno cancelado **no puede ser reprogramado**.

#### 4.1 Criterios de aceptación: Control de acceso
- Las rutas de agendar o cancelar turnos deben estar **protegidas**.
- Los usuarios **no registrados** no deben acceder a estas rutas.
- No se permite cancelar citas el mismo día de la cita.
- La cancelación solo se permite **un día antes**.

---

### 5. Visualización de turnos reservados

Un usuario autenticado puede ver el listado de sus turnos.

#### 5.1 Criterios de aceptación
- Se debe mostrar la **lista de turnos pasados y futuros**.
- Cada turno debe mostrar:
  - Fecha
  - Hora
  - Opción de cancelar (si todavía es posible hacerlo)

---

### 6. Restricción de agendamiento para fines de semana

No se deben permitir turnos en fines de semana.

#### 6.1 Criterios de aceptación
- Los días **sábado y domingo** **no deben aparecer** como opción en los calendarios de reserva.

