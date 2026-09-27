# Requerimientos Funcionales - Sistema SEJ Consultora

Este documento contiene la matriz completa y oficial de los **Requerimientos Funcionales (RF-1 al RF-14)** del sistema para **SEJ Consultora**, junto con su estado de implementación y mapeo en la base de datos y la arquitectura de la aplicación.

---

## RF - 1: Gestión de Acceso al Sistema
El sistema deberá permitir el acceso seguro a la plataforma mediante registro público de clientes, validación de correo electrónico, inicio de sesión general para todos los usuarios, cierre de sesión y recuperación de contraseña. Luego del inicio de sesión, el sistema deberá identificar el perfil asignado al usuario y redirigirlo al panel correspondiente, mostrando únicamente los módulos y funcionalidades habilitados para dicho perfil.

* **RF - 1.1 Restricción público de clientes:** El sistema no deberá permitir que usuarios externos o clientes se registren desde la página web pública. Todos los usuarios operativos deberán ser creados internamente por un usuario con permisos habilitado para evitar saturación de la base de datos o cuenta no autorizadas.
* **RF - 1.2 Creación inicial del titular:** El sistema deberá contar con un usuario inicial con acceso total (titular de la consultora), creado por configuración interna del sistema, comando o carga inicial segura, para evitar que cualquier persona pueda registrarse con permisos administrativos.
* **RF - 1.3 Validar correo único:** El sistema deberá validar que el correo electrónico ingresado al dar de alta un colaborador no esté registrado previamente en el sistema.
* **RF - 1.4 Asignación y envío de contraseña temporal:** El sistema deberá enviar un correo electrónico con una contraseña temporal asignada al usuario interno creado por un administrador. El colaborador deberá cambiarla obligatoriamente en su primer inicio de sesión.
* **RF - 1.5 Inicio de sesión general:** El sistema deberá permitir el inicio de sesión de todos los usuarios internos registrados mediante correo electrónico y contraseña, validar las credenciales ingresadas antes de permitir el acceso y redirigir al usuario a su panel correspondiente luego de iniciar sesión correctamente.
* **RF - 1.6 Mostrar error de acceso:** El sistema deberá mostrar un mensaje de error cuando el correo electrónico o la contraseña sean incorrectos.
* **RF - 1.7 Cerrar sesión:** El sistema deberá permitir cerrar sesión de forma segura, destruyendo la sesión o invalidando los identificadores de autenticación activos.
* **RF - 1.8 Recuperar contraseña:** El sistema deberá permitir recuperar o restablecer la contraseña de un usuario registrado mediante el envío de un enlace de recuperación al correo electrónico del usuario. Luego, el usuario deberá poder cambiar su contraseña mediante el enlace recibido.
* **RF - 1.9 Mostrar módulos habilitados:** El sistema deberá identificar el perfil asignado al usuario luego del inicio de sesión y mostrar únicamente los módulos y funcionalidades habilitados para dicho perfil.

---

## RF - 2: Gestión de Perfiles, Módulos y Permisos
El sistema deberá permitir administrar perfiles, módulos y permisos de la plataforma. A través de este módulo se podrán crear módulos, asociar funcionalidades, crear perfiles, configurar permisos y asignar perfiles a los especialistas de cada área o sede.

* **RF - 2.1 Crear y administrar módulos:** El sistema deberá permitir crear indicando nombre, descripción y estado, consultar, modificar y deshabilitar módulos.
* **RF - 2.2 Consultar funcionalidades disponibles:** El sistema deberá permitir consultar el listado de funcionalidades disponibles del sistema.
* **RF - 2.3 Asignar funcionalidades a módulos:** El sistema deberá permitir asociar o quitar funcionalidades a un módulo, definiendo qué acciones formarán parte de cada módulo.
* **RF - 2.4 Crear y administrar perfiles:** El sistema deberá permitir crear indicando nombre, descripción y estado, consultar, modificar y deshabilitar perfiles de usuario.
* **RF - 2.5 Crear perfiles personalizados:** El sistema deberá permitir crear perfiles personalizados según las necesidades de la consultora, como Titular, Contador de Área, Especialista Externo, Responsable de Sede u otros definidos por la administración.
* **RF - 2.6 Asignar módulos a perfiles:** El sistema deberá permitir asignar módulos a un perfil, definiendo a qué partes del sistema podrá acceder un usuario que tenga dicho perfil asignado.
* **RF - 2.7 Configurar permisos por módulo:** El sistema deberá permitir seleccionar y configurar los permisos de cada módulo para un perfil determinado.
* **RF - 2.8 Asignar perfiles a usuarios:** El sistema deberá permitir asignar o cambiar el perfil de un usuario registrado, según las necesidades operativas del estudio.
* **RF - 2.9 Validar permisos de acceso:** El sistema deberá validar los permisos del perfil cada vez que un usuario intente ingresar a un módulo o realizar una acción.
* **RF - 2.10 Mostrar menú según perfil:** El sistema deberá mostrar en el menú principal únicamente los módulos y opciones habilitadas para el perfil del usuario que inició sesión.
* **RF - 2.12 Proteger perfiles en uso:** El sistema deberá impedir la eliminación directa de perfiles que estén asignados a usuarios, permitiendo en su lugar deshabilitarlos o reasignar esos usuarios a otro perfil.

---

## RF - 3: Gestión de Usuarios
El sistema deberá permitir administrar los usuarios registrados en la plataforma, pudiendo consultar sus datos, modificar información, cambiar su estado y gestionar sus perfiles.

* **RF - 3.1 Consultar usuarios:** El sistema deberá permitir consultar el listado de todos los usuarios registrados en el sistema.
* **RF - 3.2 Buscar y filtrar usuarios:** El sistema deberá permitir buscar o filtrar usuarios por nombre, apellido, estado, perfil, área técnica asignada o sede provincial.
* **RF - 3.3 Modificar datos de usuarios:** El sistema deberá permitir modificar los datos básicos de un usuario registrado, como nombre, apellido, número de celular, matrícula o correo electrónico, según los permisos habilitados.
* **RF - 3.4 Activar o deshabilitar usuarios:** El sistema deberá permitir activar o deshabilitar usuarios sin eliminar su historial dentro del sistema.
* **RF - 3.5 Consultar detalle de usuario:** El sistema deberá permitir visualizar el detalle de un usuario, incluyendo sus datos personales, estado de cuenta, perfil asignado, área técnica y sede a la que pertenece.
* **RF - 3.6 Cambiar perfil asignado:** El sistema deberá permitir cambiar el perfil asignado a un usuario, siempre que quien realice la acción tenga permisos habilitados para hacerlo.
* **RF - 3.7 Registrar usuarios internos:** El sistema deberá permitir crear usuarios internos vinculados a un área o sede provincial. Al crear el usuario, el sistema deberá generar una contraseña temporal y enviársela por correo electrónico para que la modifique en su primer acceso.
* **RF - 3.8 Mantener historial del usuario:** El sistema deberá conservar el historial relacionado con un usuario, como auditorías, informes emitidos, clientes dados de alta o presentaciones realizadas, aunque el usuario esté deshabilitado.

---

## RF - 4: Página Pública e Información Institucional
El sistema deberá contar con una página pública visible para todos los usuarios y visitantes, donde se muestre la información general de SEJ Consultora, sus áreas de atención, sedes provinciales, procedimiento de servicios y medios de contacto.

* **RF - 4.1 Información general de la consultora:** El sistema deberá mostrar información de la consultora que contiene la reseña histórica, la visión, la misión, y los principios funcionales de la página de inicio.
* **RF - 4.2 Organigrama interactivo:** El sistema deberá mostrar de forma interactiva el organigrama de la consultora separado por áreas, jurisdicciones y autoridades.
* **RF - 4.3 Mostrar sedes provinciales:** El sistema deberá exhibir las distintas jurisdicciones de Argentina con sus datos de contacto directo de las otras sedes.
* **RF - 4.4 Guía de atención:** El sistema deberá contar con un tutorial visual en secuencia que guíe al usuario en el proceso de atención.
* **RF - 4.5 Catálogo de servicios y áreas:** El sistema deberá mostrar las áreas, paquetes y servicios de atención disponibles, explicando el alcance de los mismos según el manual de procedimiento de cada área.
* **RF - 4.6 Administración contenido público:** El sistema deberá permitir que un usuario con permisos modifique la información visible en la página pública tanto descripciones, datos de las sedes, contactos e imágenes.

---

## RF - 5: Gestión de Admisión y Solicitudes de Contacto
El sistema deberá permitir rellenar formularios digitalmente de consultas de clientes potenciales dentro de la plataforma web, validando los campos de datos.

* **RF - 5.1 Formulario de contacto:** El sistema deberá disponer de un formulario web donde ingrese nombre, apellido, teléfono, correo electrónico, servicio de interés y motivo a consultar.
* **RF - 5.2 Validación de CUIT/CUIL:** El sistema deberá validar el formato del CUIT o CUIL ingresado para impedir envíos masivos o registros falsos.
* **RF - 5.3 Bandeja de solicitudes:** El sistema deberá registrar y listar las solicitudes recibidas en una bandeja de entrada para que los profesionales revisen la situación antes de la primera consulta.
* **RF - 5.4 Notificación de solicitud:** El sistema deberá enviar un correo electrónico de confirmación al cliente que está solicitando un servicio, para avisar que su solicitud fue revisada y se informará de los pasos siguientes.
* **RF - 5.5 Transformación de solicitud a cliente:** El sistema deberá permitir que un usuario con permisos convierta los datos de esa solicitud en un registro de un cliente, sin volver a pedir los datos.

---

## RF - 6: Gestión de Información de Clientes y Legajos Fiscales
El sistema deberá administrar la información y antecedentes de los clientes que reciben asesoramiento o servicios clasificados por régimen y plan contratado.

* **RF - 6.1 Registrar cliente por régimen:** El sistema deberá registrar clientes clasificándolos según su condición fiscal: Monotributista, Responsable Inscripto, Sociedad o Entidad sin fines de lucro.
* **RF - 6.2 Asignación de profesional:** El sistema deberá asociar cada cliente con un especialista titular responsable de la atención y controles.
* **RF - 6.3 Registro de clientes potenciales y entrevista:** El sistema deberá registrar prospectos, definiendo fechas de charlas, visitas y cotizaciones entregadas.
* **RF - 6.4 Registrar bajas de cliente:** El sistema deberá registrar la baja de un cliente dejando el motivo y clasificándolo en una lista de exclusión sin eliminar su historial.
* **RF - 6.5 Consultar y filtrar cartera de clientes:** El sistema deberá consultar la lista de clientes a través de filtro por CUIT, razón social, régimen tributario, estado y profesional asignado.
* **RF - 6.6 Consultar clientes por plan contratado:** El sistema deberá clasificar a los clientes según el tipo de plan contratado, para definir la prioridad y frecuencia de los controles.

---

## RF - 7: Gestión de Servicios, Paquetes y Honorarios
El sistema deberá controlar los servicios profesionales, la configuración de los paquetes de atención y la actualización periódica de los honorarios.

* **RF - 7.1 Registrar servicios por área técnica:** El sistema deberá registrar, dar de baja y modificar los servicios que se brindan dentro de cada área.
* **RF - 7.2 Configurar paquetes de atención:** El sistema deberá permitir configurar la cantidad de servicios que se ofrecerán en los planes estándar, premium o módulos especiales para auditorías, asentando alcance y tareas comprendidas.
* **RF - 7.3 Actualización de honorarios:** El sistema deberá permitir modificar/actualizar los aranceles de servicios prestados y paquetes en base a las resoluciones periódicas del Consejo Profesional de Ciencias Económicas (CPCE).
* **RF - 7.4 Registrar presupuestos emitidos:** El sistema deberá permitir generar y almacenar cotizaciones y propuestas de honorarios entregadas a los clientes antes de aceptar el servicio.

---

## RF - 8: Gestión de Sedes Provinciales
El sistema deberá administrar las sedes de las jurisdicciones físicas para organizar al personal.

* **RF - 8.1 Registrar sedes:** El sistema deberá permitir la creación de nuevas sedes operativas dentro de la página ingresando el nombre, provincia y teléfono de contacto.
* **RF - 8.2 Consultar sedes:** El sistema deberá mostrar la lista de las jurisdicciones actuales.
* **RF - 8.3 Modificar y deshabilitar sedes:** El sistema deberá actualizar los datos de contacto o cambio de estado mediante una baja lógica que proteja los datos.
* **RF - 8.4 Vincular especialistas:** El sistema deberá asociar de forma persistente cada sede provincial con los usuarios y profesionales que prestan servicios en ella.

---

## RF - 9: Gestión de Áreas
El sistema deberá administrar los departamentos para categorizar al personal y servicios.

* **RF - 9.1 Registrar áreas:** El sistema deberá dar de alta nuevas áreas ingresando su nombre, descripción y estado.
* **RF - 9.2 Consultar áreas:** El sistema deberá mostrar el catálogo de áreas disponibles dentro de la consultora.
* **RF - 9.3 Modificar y deshabilitar áreas:** El sistema deberá permitir editar la descripción y deshabilitar y reactivar de forma lógica las áreas.
* **RF - 9.4 Integración con catálogos:** El sistema deberá vincular las áreas con los especialistas asignados incluyendo servicios y aranceles configurados.

---

## RF - 11: Gestión de Calendario Fiscal y Seguimiento de Vencimientos
El sistema deberá registrar y monitorear los vencimientos de los clientes, las fechas de entrega de documentación y las revisiones según la categoría contratada.

* **RF - 11.1 Configurar calendario de vencimientos:** El sistema deberá ingresar las fechas límite de vencimiento y los plazos definidos para que los clientes entreguen la documentación respaldatoria.
* **RF - 11.2 Configuración de control de presentación de documentos:** El sistema deberá ordenar las tareas de control de forma semanal, quincenal y mensual para clientes según el plan contratado.
* **RF - 11.3 Priorización de tareas por plan:** El sistema deberá dar prioridad a las tareas y al procesamiento de información de los clientes con pack premium sobre los clientes con pack estándar.
* **RF - 11.4 Seguimiento de servicios acotados:** El sistema deberá registrar y controlar el avance de trabajos puntuales desde su contratación hasta su cierre.

---

## RF - 12: Gestión de Reportes Técnicos y Control Fiscal
El sistema deberá generar diagnósticos, reportes de gestión y dictámenes profesionales.

* **RF - 12.1 Generar reportes de control fiscal:** El sistema, a través de formularios, deberá generar reportes de la situación fiscal de los clientes trimestral o semestralmente.
* **RF - 12.2 Exportar informes en formato PDF:** El sistema deberá permitir exportar los informes de control fiscal y dictámenes en archivos PDF.
* **RF - 12.3 Reportes de rentabilidad para sociedades:** El sistema deberá consolidar ingresos, egresos y márgenes mensuales para la toma de decisiones en clientes societarios.
* **RF - 12.4 Observaciones profesionales:** El sistema permitirá dejar en todo informe emitido una observación profesional señalando desvíos, riesgos de multas, etc.

---

## RF - 13: Archivero Digital
El sistema deberá contar con un almacenamiento digital de la documentación legal de cada cliente.

* **RF - 13.1 Estructura de archivero por cliente:** El sistema deberá agrupar en carpetas individuales por nombre de cliente, año y período mensual de liquidación.
* **RF - 13.2 Almacenamiento de documentación inicial del legajo:** El sistema permitirá agregar y reservar facturas de compra-venta, títulos, estatutos constitutivos y constancias de alta ante ARCA, ATP y municipios.
* **RF - 13.3 Almacenamiento de declaraciones juradas y pagos:** El sistema deberá archivar declaraciones juradas, volantes electrónicos de pagos (VEP) y comprobantes de transferencias bancarias de cada mes.
* **RF - 13.4 Gestión de plantillas de formularios oficiales:** El sistema tendrá a disposición modelos estandarizados de formularios de relevamientos, formatos de propuestas y modelos de control fiscal.
* **RF - 13.5 Control de documentación:** El sistema indicará si la carpeta mensual de un cliente cuenta con los documentos requeridos o faltantes.

---

## RF - 14: Gestión de Información de Especialistas
El sistema deberá administrar el perfil profesional y curricular de cada profesional de la consultora, posibilitando su edición desde el dashboard y su publicación en la landing page.

* **RF - 14.1 Perfil profesional autogestionable:** El sistema deberá permitir que cada profesional cargue su información profesional, incluyendo años de carrera, trayectoria laboral, posgrados y certificaciones desde su propio panel de usuario.
* **RF - 14.2 Registro de casos destacados y áreas fuertes:** El sistema deberá detallar casos de éxito o intervenciones relevantes resueltas del profesional para evidenciar experiencia técnica.
* **RF - 14.3 Etiquetado por especialidad técnica:** El sistema deberá asociar etiquetas de especialización al perfil del profesional para facilitar las búsquedas.
* **RF - 14.4 Aprobación del titular:** El sistema deberá mantener las actualizaciones curriculares en estado pendiente de aprobación hasta que el titular de la consultora las revise y autorice para su publicación en la landing page.
* **RF - 14.5 Directorio interactivo en landing page:** El sistema deberá presentar en la landing page el listado de especialistas validados, exhibiendo su trayectoria, credenciales y sede provincial de pertenencia.
* **RF - 14.6 Búsqueda y filtrado de profesionales:** El sistema deberá permitir a los visitantes filtrar el directorio por provincias o sede adherida, área técnica principal y etiquetas de especialización.
* **RF - 14.7 Solicitud de asesoramiento:** El sistema deberá posibilitar que el usuario, al consultar la ficha de un profesional en la página pública, derive su solicitud de contacto directamente a la bandeja de dicho profesional.
* **RF - 14.8 Mapeo de antigüedad y métricas del especialista:** El sistema deberá mostrar en el perfil los años de servicio dentro de la consultora y el resumen de intervenciones o auditorías desarrolladas.
* **RF - 14.9 Sincronización en tiempo real:** El sistema deberá mostrar automáticamente en la página pública y en el panel interno los datos curriculares una vez hayan recibido la confirmación del titular.

---

## Mapeo con la Base de Datos (PostgreSQL `sistemaConsultora`)

| Tabla | Modelos Eloquent | Módulos / RF Relacionados |
| :--- | :--- | :--- |
| `users` | `App\Models\User` | RF-1, RF-3, RF-14 |
| `perfiles` | `App\Models\Perfil` | RF-1, RF-2 |
| `modulos` | `App\Models\Modulo` | RF-2 |
| `funcionalidad` | `App\Models\Funcionalidad` | RF-2 |
| `permiso` | `App\Models\Permiso` | RF-2 |
| `perfil_permiso` | `App\Models\PerfilPermiso` | RF-2 |
| `usuario_perfil` | Pivote en `User` y `Perfil` | RF-1, RF-2, RF-3 |
| `sedes` | `App\Models\Sede` | RF-3, RF-8 |
| `areas` | `App\Models\Area` | RF-3, RF-9 |
| `solicitudes_contacto` | `App\Models\SolicitudContacto` | RF-5 |
| `clientes` | `App\Models\Cliente` | RF-5.5, RF-6 |
| `servicios` | Pendiente creación de Modelo | RF-7 |
| `paquetes_atencion` | Pendiente creación de Modelo | RF-7 |
| `presupuestos` | Pendiente creación de Modelo | RF-7.4 |
| `contenido_institucional` | Pendiente creación de Modelo | RF-4.6 |
