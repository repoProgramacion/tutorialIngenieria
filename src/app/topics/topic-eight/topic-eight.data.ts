export type TopicEightExample = {
  title: string;
  situation: string;
  decision: string;
  construction: string;
  lifecycleUse: string;
};

export type TopicEightModule = {
  label: string;
  eyebrow: string;
  title: string;
  objective: string;
  paragraphs: string[];
  tools?: string[];
  notation?: string[];
  steps?: string[];
  examples?: TopicEightExample[];
  closing: string;
};

export const TOPIC_EIGHT_MODULES: TopicEightModule[] = [
  {
    label: 'Módulo 1',
    eyebrow: 'Fundamento',
    title: '¿Qué es el **diseño del sistema**?',
    objective:
      'Entender el diseño como la transformación de requisitos validados en una solución técnica construible.',
    paragraphs: [
      'El **diseño del sistema** define cómo se organizará la solución para cumplir requisitos funcionales y atributos de calidad. No es solo dibujar pantallas ni escoger tecnología: es decidir estructura, responsabilidades, interfaces, datos y restricciones.',
      'Después del análisis de requisitos, el equipo necesita convertir necesidades en componentes, flujos, contratos y decisiones técnicas. Un buen diseño reduce incertidumbre antes de que el costo del cambio quede atrapado en código.',
      'Diseñar exige trabajar con trade-offs. Una decisión que mejora rendimiento puede aumentar complejidad; una que mejora seguridad puede afectar usabilidad; una que acelera entrega puede comprometer mantenibilidad.',
      'En 2026 el diseño también considera nube, servicios externos, automatización, IA asistiva, privacidad, sostenibilidad, telemetría y operación continua.'
    ],
    tools: [
      '**Diseño conceptual**: entidades, reglas de negocio, límites y vocabulario del dominio.',
      '**Diseño lógico**: módulos, capas, servicios, interfaces y responsabilidades.',
      '**Diseño físico**: infraestructura, despliegue, almacenamiento, redes y dependencias externas.',
      '**Diseño de experiencia**: navegación, interacción, accesibilidad y respuesta ante errores.'
    ],
    steps: [
      'Partir de requisitos priorizados y restricciones reales.',
      'Identificar decisiones que afectan arquitectura, datos, seguridad y operación.',
      'Separar responsabilidades para evitar módulos con demasiadas razones de cambio.',
      'Definir interfaces claras entre partes del sistema.',
      'Validar el diseño con escenarios críticos antes de construir.'
    ],
    examples: [
      {
        title: '**PWA académica del curso**',
        situation:
          'El curso debe funcionar en navegador, poder instalarse y conservar contenido básico para uso rápido.',
        decision:
          'Separar navegación, contenido por tema, configuración PWA, manifiesto, iconos y cache del service worker.',
        construction:
          'El componente principal coordina temas; cada tema concentra su contenido; el manifest define instalación; el service worker cachea recursos.',
        lifecycleUse:
          'Sirve para diseño inicial, mantenimiento por temas, pruebas de instalación y ajustes de despliegue.'
      }
    ],
    closing:
      'Diseñar es decidir con evidencia antes de construir; por eso conecta requisitos, arquitectura, implementación y operación.'
  },
  {
    label: 'Módulo 2',
    eyebrow: 'Arquitectura',
    title: 'Estructura, **capas** y responsabilidades',
    objective:
      'Organizar el sistema en partes con responsabilidades claras y dependencias controladas.',
    paragraphs: [
      'La arquitectura define la forma principal del sistema: qué partes existen, cómo se comunican y qué restricciones gobiernan su evolución.',
      'Una división por capas separa presentación, lógica de aplicación, dominio, acceso a datos e infraestructura. No todos los sistemas necesitan las mismas capas, pero todos necesitan límites comprensibles.',
      'La modularidad evita que un cambio pequeño se propague por todo el sistema. Para lograrlo, cada módulo debe tener una responsabilidad clara, una interfaz estable y bajo acoplamiento con otros módulos.',
      'Patrones como arquitectura en capas, cliente-servidor, MVC, microservicios, event-driven o hexagonal son opciones de diseño. Se eligen según contexto, no por moda.'
    ],
    tools: [
      '**Alta cohesión**: cada parte agrupa elementos que cambian por razones similares.',
      '**Bajo acoplamiento**: una parte conoce lo mínimo necesario de las demás.',
      '**Contratos explícitos**: APIs, eventos, tipos de datos y errores esperados.',
      '**Decisiones registradas**: ADR o notas técnicas para explicar por qué se eligió una alternativa.'
    ],
    steps: [
      'Dibujar el contexto del sistema y sus actores externos.',
      'Identificar módulos principales y sus responsabilidades.',
      'Definir dependencias permitidas entre módulos.',
      'Revisar escenarios de cambio para detectar acoplamiento innecesario.',
      'Documentar decisiones arquitectónicas relevantes.'
    ],
    examples: [
      {
        title: '**Sistema de matrícula**',
        situation:
          'Estudiantes consultan asignaturas, validan cupos y registran matrícula.',
        decision:
          'Separar interfaz web, servicio de matrícula, reglas académicas, catálogo de cursos y persistencia.',
        construction:
          'La UI no calcula reglas académicas; consulta un servicio que centraliza validaciones y registra cambios.',
        lifecycleUse:
          'Permite modificar reglas, escalar consultas y probar matrícula sin reescribir la interfaz.'
      }
    ],
    closing:
      'La arquitectura no busca dividir por dividir: busca que las decisiones importantes sean visibles, defendibles y mantenibles.'
  },
  {
    label: 'Módulo 3',
    eyebrow: 'Datos',
    title: 'Diseño de **datos**, estados e interfaces',
    objective:
      'Definir cómo el sistema representa información, cambios de estado y comunicación entre componentes.',
    paragraphs: [
      'El diseño de datos traduce conceptos del dominio en estructuras persistentes, modelos de intercambio y reglas de consistencia.',
      'Un sistema también debe definir estados: borrador, pendiente, aprobado, rechazado, vencido o archivado. Los estados ordenan reglas y evitan comportamientos ambiguos.',
      'Las interfaces establecen cómo se comunican las partes: endpoints HTTP, eventos, mensajes, funciones, contratos de componentes o archivos de intercambio.',
      'Un contrato débil genera errores difíciles de rastrear. Por eso conviene definir datos obligatorios, formatos, códigos de error, validaciones y compatibilidad.'
    ],
    tools: [
      '**Modelo de dominio**: conceptos principales y reglas del negocio.',
      '**Modelo de persistencia**: tablas, documentos, índices, relaciones y restricciones.',
      '**Modelo de intercambio**: DTO, JSON, eventos, comandos o respuestas de API.',
      '**Máquina de estados**: estados válidos y transiciones permitidas.'
    ],
    steps: [
      'Extraer entidades y reglas desde requisitos validados.',
      'Separar datos internos de datos expuestos por interfaces.',
      'Definir estados y transiciones antes de codificar condicionales dispersas.',
      'Diseñar validaciones cerca del límite donde entra la información.',
      'Probar contratos con escenarios normales, alternos y de error.'
    ],
    examples: [
      {
        title: '**Gestión de préstamos**',
        situation:
          'Un préstamo puede pasar por solicitado, aprobado, entregado, devuelto o vencido.',
        decision:
          'Representar estados explícitos y limitar transiciones para impedir inconsistencias.',
        construction:
          'La API acepta solicitudes de cambio de estado y valida reglas antes de persistir la transición.',
        lifecycleUse:
          'Facilita pruebas, auditoría, mantenimiento y explicación del comportamiento a usuarios.'
      }
    ],
    closing:
      'Cuando datos, estados e interfaces quedan claros, el sistema se vuelve más fácil de probar, integrar y evolucionar.'
  },
  {
    label: 'Módulo 4',
    eyebrow: 'Calidad',
    title: 'Diseño orientado a **atributos de calidad**',
    objective:
      'Relacionar decisiones de diseño con seguridad, rendimiento, usabilidad, mantenibilidad y escalabilidad.',
    paragraphs: [
      'Los atributos de calidad son propiedades observables del sistema. No se agregan al final: se diseñan desde el principio.',
      'La seguridad puede requerir autenticación, autorización, cifrado, validación de entradas y registro de auditoría. El rendimiento puede exigir cache, paginación, procesamiento asíncrono o índices.',
      'La mantenibilidad depende de modularidad, nombres claros, pruebas, documentación útil y baja duplicación. La usabilidad exige flujos comprensibles, accesibilidad y mensajes de error accionables.',
      'No existe diseño perfecto para todos los atributos. El trabajo profesional consiste en priorizar, medir y justificar trade-offs.'
    ],
    tools: [
      '**Escenarios de calidad**: estímulo, contexto, respuesta esperada y métrica.',
      '**Tácticas arquitectónicas**: cache, redundancia, colas, validación, circuit breaker o separación de responsabilidades.',
      '**Presupuestos técnicos**: límites de tiempo de respuesta, tamaño, consumo o costo.',
      '**Pruebas tempranas**: prototipos, pruebas de carga, accesibilidad, seguridad y mantenibilidad.'
    ],
    steps: [
      'Convertir atributos generales en escenarios medibles.',
      'Identificar tácticas de diseño para cada atributo prioritario.',
      'Evaluar impactos secundarios de cada táctica.',
      'Definir métricas mínimas de aceptación.',
      'Revisar el diseño con escenarios de fallo y crecimiento.'
    ],
    examples: [
      {
        title: '**Consulta masiva de notas**',
        situation:
          'Muchos estudiantes consultan calificaciones al cierre del semestre.',
        decision:
          'Priorizar rendimiento y disponibilidad usando cache, paginación y monitoreo.',
        construction:
          'Las consultas frecuentes se cachean; las respuestas se paginan; los errores se registran para operación.',
        lifecycleUse:
          'Ayuda a probar carga, ajustar infraestructura y sostener el servicio en momentos críticos.'
      }
    ],
    closing:
      'Diseñar calidad significa convertir expectativas vagas en decisiones técnicas observables y evaluables.'
  },
  {
    label: 'Módulo 5',
    eyebrow: 'UX',
    title: 'Diseño de **interacción** y experiencia',
    objective:
      'Conectar procesos del sistema con flujos de usuario claros, accesibles y recuperables.',
    paragraphs: [
      'El diseño del sistema también incluye cómo las personas interactúan con la solución. Un flujo confuso puede hacer fallar una funcionalidad técnicamente correcta.',
      'La experiencia debe reflejar tareas reales: buscar, comparar, registrar, corregir, confirmar, cancelar, recuperar y consultar estado.',
      'Los errores hacen parte del diseño. El sistema debe prevenir errores cuando sea posible y ayudar a recuperarse cuando ocurren.',
      'La accesibilidad, la legibilidad, la navegación móvil y el rendimiento percibido son decisiones de diseño, no detalles cosméticos.'
    ],
    tools: [
      '**Flujos de usuario**: pasos necesarios para completar una tarea.',
      '**Wireframes**: estructura de pantallas sin distraerse con estética final.',
      '**Estados de interfaz**: vacío, cargando, error, éxito, bloqueado y sin conexión.',
      '**Criterios de accesibilidad**: contraste, foco, etiquetas, teclado y tamaños táctiles.'
    ],
    steps: [
      'Definir tareas principales y frecuencia de uso.',
      'Eliminar pasos que no aportan valor o seguridad.',
      'Diseñar estados alternos antes de implementar.',
      'Validar el flujo con usuarios o escenarios representativos.',
      'Ajustar texto, navegación y respuesta visual para reducir ambigüedad.'
    ],
    examples: [
      {
        title: '**Instalación de una PWA**',
        situation:
          'El usuario puede abrir el curso desde navegador o instalarlo como aplicación.',
        decision:
          'Mostrar acción de instalación solo cuando el navegador realmente la permita.',
        construction:
          'La UI escucha beforeinstallprompt, conserva el evento y presenta el botón de instalación en contexto.',
        lifecycleUse:
          'Mejora adopción, evita botones inútiles y permite probar comportamiento móvil y escritorio.'
      }
    ],
    closing:
      'Un sistema bien diseñado guía al usuario por la tarea real, no solo expone funciones disponibles.'
  },
  {
    label: 'Módulo 6',
    eyebrow: 'Operación',
    title: 'Diseño para **despliegue**, observabilidad y evolución',
    objective:
      'Preparar el sistema para instalarse, actualizarse, monitorearse y cambiar sin perder control.',
    paragraphs: [
      'El diseño no termina cuando el código compila. Un sistema real necesita desplegarse, actualizarse, monitorearse y recuperarse de fallos.',
      'El despliegue define ambientes, artefactos, configuración, secretos, dominios, CDN, contenedores, service workers o pipelines según el caso.',
      'La observabilidad permite saber qué está ocurriendo: logs, métricas, trazas, eventos de error y señales de uso.',
      'La evolución exige compatibilidad, migraciones, versionamiento y una estrategia para retirar decisiones antiguas sin romper usuarios.'
    ],
    tools: [
      '**Ambientes**: desarrollo, pruebas, staging y producción.',
      '**Configuración externa**: variables, secretos y endpoints por ambiente.',
      '**Monitoreo**: disponibilidad, errores, latencia, consumo y eventos de usuario.',
      '**Versionamiento**: cambios compatibles, migraciones y comunicación de actualizaciones.'
    ],
    steps: [
      'Definir cómo se construye y publica el sistema.',
      'Separar configuración de código fuente.',
      'Determinar qué señales operativas se necesitan desde el inicio.',
      'Planear actualización, reversión y manejo de cache.',
      'Registrar decisiones que afecten operación y mantenimiento.'
    ],
    examples: [
      {
        title: '**Actualización del curso instalado**',
        situation:
          'Un estudiante instala la PWA y luego el profesor publica nuevos temas.',
        decision:
          'Configurar service worker y manifest para cachear assets y detectar actualizaciones sin romper navegación.',
        construction:
          'Los archivos principales se prefetchean; iconos y recursos se cachean; el manifest mantiene identidad e instalación.',
        lifecycleUse:
          'Permite operar el curso como aplicación, revisar cache y sostener acceso rápido en clase.'
      }
    ],
    closing:
      'Diseñar para operar evita que el sistema dependa de intervenciones manuales y sorpresas en producción.'
  }
];

export const TOPIC_EIGHT_DIAGRAMS = [
  'Contexto',
  'Capas',
  'Componentes',
  'Interfaces',
  'Datos',
  'Estados',
  'UX',
  'Despliegue'
];
