export type TopicSixExample = {
  title: string;
  situation: string;
  notation: string;
  construction: string;
  lifecycleUse: string;
};

export type TopicSixModule = {
  label: string;
  eyebrow: string;
  title: string;
  objective: string;
  paragraphs: string[];
  tools?: string[];
  notation?: string[];
  steps?: string[];
  examples?: TopicSixExample[];
  closing: string;
};

export const TOPIC_SIX_STAGES = [
  'Validación de requisitos',
  'Gestión de requisitos',
  'Revisiones',
  'Prototipos',
  'Casos de prueba',
  'Trazabilidad',
  'Control de cambios',
  'Priorización continua'
];

export const TOPIC_SIX_MODULES: TopicSixModule[] = [
  {
    label: 'Módulo 1',
    eyebrow: 'Panorama',
    title: 'Validación y gestión dentro de la **ingeniería de requisitos**',
    objective:
      'Ubicar las dos etapas posteriores al análisis: **validar** que los requisitos sean correctos y **gestionarlos** cuando cambian.',
    paragraphs: [
      'Después de elicitar y analizar requisitos, el equipo todavía no debe asumir que el documento está listo. La **validación de requisitos** busca confirmar que lo especificado representa lo que los stakeholders realmente necesitan y que puede ser aceptado como base de desarrollo.',
      'La **gestión de requisitos** empieza cuando esos requisitos deben mantenerse vivos: se versionan, se priorizan, se trazan, se negocian ante cambios y se conectan con diseño, código, pruebas y entregas.',
      'Estas dos etapas son críticas porque los requisitos no fallan solo por estar mal escritos. También fallan cuando nadie los confirma con usuarios reales, cuando cambian sin control o cuando se pierde la relación entre una necesidad y lo que finalmente se construye.',
      'En un proceso moderno, validar y gestionar no son actividades de cierre. Son prácticas continuas durante el ciclo de vida del producto.'
    ],
    tools: [
      '**Validación**: revisiones, inspecciones, walkthroughs, prototipos, casos de prueba de aceptación y validación con usuarios.',
      '**Gestión**: línea base, control de cambios, trazabilidad, priorización continua, versionamiento y tableros de seguimiento.',
      '**Artefactos**: matriz de trazabilidad, backlog, criterios de aceptación, registro de cambios, historias de usuario y especificación SRS.',
      '**Herramientas**: Jira, Azure DevOps, GitHub Issues, Trello, Notion, Confluence, Jama, DOORS o repositorios con Markdown.'
    ],
    steps: [
      'Cerrar el análisis con requisitos claros, verificables y priorizados.',
      'Validar con stakeholders que el requisito representa la necesidad correcta.',
      'Crear una línea base aprobada para evitar cambios informales.',
      'Gestionar solicitudes de cambio con impacto, decisión y versión.',
      'Mantener trazabilidad desde necesidad hasta prueba y entrega.'
    ],
    examples: [
      {
        title: '**Sistema de citas médicas**',
        situation:
          'El analista documenta que el paciente puede cancelar citas hasta 24 horas antes.',
        notation:
          'Se revisa el requisito con recepción, médicos y pacientes; luego se conecta con caso de prueba y regla de negocio.',
        construction:
          'Durante la validación se descubre que urgencias requiere una excepción. En gestión se registra el cambio, impacto y versión aprobada.',
        lifecycleUse:
          'Se usa al final del análisis, durante diseño y pruebas, y cada vez que cambian reglas operativas o legales.'
      }
    ],
    closing:
      'Validar evita construir el sistema equivocado; gestionar evita que el sistema correcto se desordene mientras evoluciona.'
  },
  {
    label: 'Módulo 2',
    eyebrow: 'Validación',
    title: '¿Qué es la **validación de requisitos** y por qué importa?',
    objective:
      'Comprender la validación como confirmación de **corrección, completitud, consistencia y aceptación** de los requisitos.',
    paragraphs: [
      'La **validación de requisitos** responde una pregunta central: ¿estos requisitos describen el sistema que los stakeholders necesitan y aceptarán? No basta con que estén bien redactados; deben ser correctos frente al problema real.',
      'Validar es diferente de verificar. La verificación pregunta si el requisito cumple reglas de calidad documental. La validación pregunta si el requisito correcto fue capturado para el negocio, el usuario, la operación y el contexto.',
      'Es importante porque un requisito mal validado puede pasar a diseño, código y pruebas sin que nadie note el error hasta la entrega. En ese punto, corregirlo cuesta más y puede afectar arquitectura, contrato, presupuesto y confianza del cliente.',
      'La validación reduce riesgo, mejora alineación con stakeholders y transforma requisitos en compromisos aceptados.'
    ],
    notation: [
      'Correcto: representa una necesidad real.',
      'Completo: no omite condiciones, excepciones ni actores relevantes.',
      'Consistente: no contradice otros requisitos.',
      'Factible: puede implementarse con recursos y restricciones actuales.',
      'Aceptable: el stakeholder confirma que satisface su expectativa.'
    ],
    steps: [
      'Seleccionar requisitos críticos o ambiguos para revisar primero.',
      'Invitar stakeholders con conocimiento de negocio, operación y uso final.',
      'Leer cada requisito junto con su origen y criterio de aceptación.',
      'Preguntar qué pasaría si se implementa literalmente.',
      'Registrar correcciones, dudas, decisiones y responsables.'
    ],
    examples: [
      {
        title: '**Cancelación de pedidos**',
        situation:
          'Un requisito dice: "El cliente podrá cancelar pedidos antes del envío".',
        notation:
          'La validación pregunta qué significa antes del envío, quién confirma el estado y qué ocurre si ya se generó factura.',
        construction:
          'Se ajusta a: "El cliente podrá cancelar pedidos mientras el estado sea Pendiente o Preparación y antes de emitir factura".',
        lifecycleUse:
          'Se usa antes de diseño y pruebas de aceptación para evitar reglas incompletas.'
      }
    ],
    closing:
      'Un requisito validado no solo está escrito: está entendido, aceptado y defendido por quienes lo necesitan.'
  },
  {
    label: 'Módulo 3',
    eyebrow: 'Técnicas',
    title: 'Técnicas para **validar requisitos**',
    objective:
      'Aplicar técnicas prácticas de validación según el tipo de requisito y el perfil de los stakeholders.',
    paragraphs: [
      'No existe una sola técnica universal. La validación debe combinar conversación, evidencia, simulación y prueba temprana según la complejidad del requisito.',
      'Las **revisiones** reúnen analistas, usuarios y equipo técnico para leer requisitos y detectar errores. Las **inspecciones** son más formales: usan roles, listas de chequeo y registro de defectos.',
      'Los **prototipos** permiten validar experiencia, flujo y comprensión visual. Los **casos de prueba de aceptación** convierten requisitos en escenarios comprobables antes de programar.',
      'Los **walkthroughs** recorren paso a paso un escenario de uso. Son útiles cuando el proceso tiene decisiones, excepciones o coordinación entre áreas.'
    ],
    tools: [
      '**Revisión informal**: rápida, útil para requisitos de bajo riesgo.',
      '**Inspección formal**: adecuada para requisitos críticos, legales o costosos.',
      '**Prototipado**: valida interfaz, flujo, navegación y expectativas de usuario.',
      '**Casos de prueba de aceptación**: validan comportamiento observable.',
      '**Walkthrough de escenarios**: descubre excepciones y reglas ocultas.'
    ],
    steps: [
      'Elegir técnica según riesgo: a mayor riesgo, mayor formalidad.',
      'Preparar entrada: requisito, fuente, prioridad y criterio de aceptación.',
      'Ejecutar la sesión con foco en defectos, no en culpas.',
      'Clasificar hallazgos: ambigüedad, omisión, conflicto, inviabilidad o cambio.',
      'Actualizar el requisito y pedir aprobación de la nueva versión.'
    ],
    examples: [
      {
        title: '**Prototipo de registro**',
        situation:
          'El usuario dice que el registro debe ser rápido, pero no se conoce el flujo esperado.',
        notation:
          'Se crea un prototipo con campos mínimos, validaciones y mensajes de error.',
        construction:
          'En la revisión, usuarios piden registro con correo y recuperación de contraseña; se elimina un campo innecesario.',
        lifecycleUse:
          'Se usa en análisis y diseño de experiencia antes de construir formularios definitivos.'
      }
    ],
    closing:
      'La técnica correcta convierte opiniones dispersas en evidencia concreta para mejorar requisitos.'
  },
  {
    label: 'Módulo 4',
    eyebrow: 'Gestión',
    title: '¿Qué es la **gestión de requisitos**?',
    objective:
      'Entender cómo se controlan requisitos aprobados cuando aparecen cambios, versiones, dependencias y entregas.',
    paragraphs: [
      'La **gestión de requisitos** es el conjunto de actividades que permite organizar, versionar, priorizar, rastrear y controlar los requisitos durante todo el proyecto o producto.',
      'Su propósito no es congelar el cambio. Su propósito es impedir que el cambio ocurra de manera invisible. Un cambio válido debe tener razón, impacto, responsable, decisión y versión.',
      'Gestionar requisitos incluye mantener una línea base, controlar solicitudes de cambio, sostener trazabilidad y asegurar que cada requisito aprobado tenga relación con diseño, implementación y pruebas.',
      'En enfoques ágiles, la gestión aparece en el backlog, historias de usuario, criterios de aceptación, refinamiento, priorización y definición de listo. En enfoques más formales, aparece en SRS, matrices y comités de cambio.'
    ],
    notation: [
      'Identificador: código único del requisito.',
      'Estado: propuesto, aprobado, cambiado, descartado, implementado o validado.',
      'Versión: historial de cambios del requisito.',
      'Prioridad: valor relativo para planificar entregas.',
      'Trazabilidad: vínculo con origen, diseño, código, prueba y release.'
    ],
    steps: [
      'Asignar identificadores únicos y estados claros.',
      'Definir una línea base de requisitos aprobados.',
      'Registrar cada cambio como solicitud evaluable.',
      'Analizar impacto en alcance, costo, tiempo, riesgo, diseño y pruebas.',
      'Actualizar trazabilidad y comunicar la decisión al equipo.'
    ],
    examples: [
      {
        title: '**Cambio en reporte de ventas**',
        situation:
          'Después de aprobar el alcance, gerencia pide exportar reportes también a Excel.',
        notation:
          'Se registra solicitud CR-04, requisito afectado RF-12, prioridad, impacto y decisión.',
        construction:
          'El equipo estima esfuerzo, revisa dependencia con librería de exportación y mueve el cambio a la siguiente iteración.',
        lifecycleUse:
          'Se usa durante planificación, construcción, pruebas de regresión y liberación.'
      }
    ],
    closing:
      'Gestionar requisitos es mantener control técnico y de negocio sin negar que el producto cambia.'
  },
  {
    label: 'Módulo 5',
    eyebrow: 'Trazabilidad',
    title: 'Trazabilidad, línea base y **control de cambios**',
    objective:
      'Construir una gestión mínima que conecte requisitos con decisiones, pruebas y versiones.',
    paragraphs: [
      'La **trazabilidad** permite seguir un requisito desde su origen hasta su implementación y prueba. Responde: ¿quién lo pidió, por qué existe, dónde se diseñó, dónde se implementó y cómo se prueba?',
      'La **línea base** es una versión aprobada del conjunto de requisitos. No significa que nunca cambiará; significa que cualquier modificación posterior debe ser controlada.',
      'El **control de cambios** evalúa solicitudes nuevas o modificaciones. Debe analizar impacto antes de aprobarlas, porque un cambio pequeño en texto puede producir grandes cambios en diseño, pruebas o contrato.',
      'Sin trazabilidad, los equipos no saben qué se rompe cuando algo cambia. Sin línea base, cada conversación reabre el alcance. Sin control de cambios, el proyecto pierde gobierno.'
    ],
    tools: [
      '**Matriz de trazabilidad**: requisito, origen, diseño, código, prueba y estado.',
      '**Registro de cambios**: código, descripción, solicitante, impacto, decisión y versión.',
      '**Backlog priorizado**: historias, criterios, estimación y release.',
      '**Historial de versiones**: evidencia de qué cambió y cuándo.'
    ],
    steps: [
      'Crear una matriz simple desde el inicio, no al final.',
      'Conectar cada requisito con al menos una fuente y una prueba.',
      'Congelar una línea base cuando el alcance de una entrega queda aprobado.',
      'Registrar cambios con impacto antes de implementarlos.',
      'Revisar trazabilidad antes de liberar.'
    ],
    examples: [
      {
        title: '**Matriz mínima**',
        situation:
          'RF-08 permite recuperar contraseña por correo.',
        notation:
          'Origen: entrevista con soporte. Diseño: pantalla Recuperar clave. Prueba: CP-08. Estado: aprobado.',
        construction:
          'Cuando seguridad pide doble factor, se identifica que RF-08, diseño y CP-08 deben actualizarse juntos.',
        lifecycleUse:
          'Se usa en auditoría, pruebas de regresión, mantenimiento y gestión de versiones.'
      }
    ],
    closing:
      'La trazabilidad convierte los requisitos en una red controlada de decisiones, no en una lista suelta.'
  },
  {
    label: 'Módulo 6',
    eyebrow: 'Tutorial',
    title: 'Cómo ejecutar un ciclo completo de **validación y gestión**',
    objective:
      'Seguir una guía práctica para aplicar estas etapas en un proyecto académico o real.',
    paragraphs: [
      'Un ciclo completo empieza tomando requisitos analizados y priorizados. Luego se validan con stakeholders mediante revisión, prototipo o prueba de aceptación. Lo corregido se aprueba como línea base.',
      'Después, cada requisito se registra con código, estado, prioridad, versión y trazas. Si aparece un cambio, no se modifica silenciosamente: se crea una solicitud, se analiza impacto y se decide.',
      'La gestión continúa durante implementación y pruebas. Cada entrega debe revisar qué requisitos se implementaron, cuáles cambiaron, cuáles siguen pendientes y qué pruebas demuestran cumplimiento.',
      'Este tutorial puede aplicarse con una hoja de cálculo, un tablero Kanban o una herramienta profesional. Lo importante es mantener disciplina, evidencia y comunicación.'
    ],
    tools: [
      '**Entrada**: requisitos analizados, stakeholders identificados y prioridades.',
      '**Validación**: sesión de revisión, prototipo o criterios de aceptación.',
      '**Gestión**: tablero, matriz de trazabilidad y registro de cambios.',
      '**Salida**: requisitos aprobados, cambios controlados y pruebas asociadas.'
    ],
    steps: [
      'Preparar una tabla con ID, requisito, tipo, prioridad, fuente y criterio de aceptación.',
      'Validar cada requisito con el stakeholder responsable.',
      'Corregir ambigüedades, omisiones y conflictos detectados.',
      'Aprobar línea base para la entrega actual.',
      'Crear matriz de trazabilidad hacia diseño, código y pruebas.',
      'Gestionar cambios con solicitud, impacto, decisión y versión.',
      'Revisar estado antes de cada entrega.'
    ],
    examples: [
      {
        title: '**Proyecto de inventario**',
        situation:
          'El equipo define requisitos para registrar productos, controlar stock y generar alertas.',
        notation:
          'RF-01 registrar producto, RF-02 actualizar stock, RNF-01 responder consultas en menos de 2 segundos.',
        construction:
          'Se valida con el dueño del negocio, se corrige la regla de stock mínimo y se crea trazabilidad con pruebas CP-01, CP-02 y CP-03.',
        lifecycleUse:
          'Se usa desde cierre de análisis hasta pruebas, entrega y mantenimiento evolutivo.'
      }
    ],
    closing:
      'El resultado esperado no es más papeleo: es menos incertidumbre, menos retrabajo y más control sobre lo que se entrega.'
  }
];
