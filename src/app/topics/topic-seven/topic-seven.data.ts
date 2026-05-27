export type TopicSevenExample = {
  title: string;
  situation: string;
  decision: string;
  construction: string;
  lifecycleUse: string;
};

export type TopicSevenModule = {
  label: string;
  eyebrow: string;
  title: string;
  objective: string;
  paragraphs: string[];
  tools?: string[];
  notation?: string[];
  steps?: string[];
  examples?: TopicSevenExample[];
  closing: string;
};

export const TOPIC_SEVEN_MODULES: TopicSevenModule[] = [
  {
    label: 'Módulo 1',
    eyebrow: 'Fundamento',
    title: '¿Qué es **UML** y por qué sigue vigente en 2026?',
    objective:
      'Comprender UML como lenguaje estándar de modelado para visualizar, especificar, comunicar y documentar sistemas de software.',
    paragraphs: [
      '**UML** significa **Unified Modeling Language** o Lenguaje Unificado de Modelado. Es un lenguaje visual estandarizado por OMG para representar sistemas mediante diagramas con reglas, símbolos y relaciones comunes.',
      'UML no es una metodología de desarrollo ni obliga a trabajar en cascada. Es un lenguaje de modelado que puede usarse en enfoques ágiles, iterativos, DevOps, arquitectura empresarial, documentación técnica y análisis de sistemas heredados.',
      'Al 2026, la especificación vigente publicada por OMG sigue siendo **UML 2.5.1**. Por eso la clasificación actual se trabaja con diagramas estructurales y diagramas de comportamiento; dentro de estos últimos se distinguen los diagramas de interacción.',
      'Su valor principal es reducir ambigüedad: permite que analistas, desarrolladores, arquitectos, testers, clientes y docentes discutan el sistema con una representación compartida antes, durante y después de codificar.'
    ],
    tools: [
      '**Visualizar**: mostrar estructura, comportamiento, interacción o despliegue del sistema.',
      '**Especificar**: precisar reglas, responsabilidades, estados, flujos y contratos.',
      '**Construir**: orientar diseño, implementación, pruebas y revisión técnica.',
      '**Documentar**: dejar evidencia mantenible de decisiones relevantes del sistema.'
    ],
    steps: [
      'Elegir el diagrama según la pregunta que se quiere responder.',
      'Modelar solo el nivel de detalle necesario para decidir o comunicar.',
      'Mantener nombres consistentes con requisitos, código y pruebas.',
      'Actualizar el modelo cuando cambien decisiones importantes.',
      'Usar UML como apoyo a la conversación técnica, no como trámite decorativo.'
    ],
    examples: [
      {
        title: '**Sistema de matrícula académica**',
        situation:
          'El equipo necesita explicar quién usa el sistema, qué operaciones ejecuta y cómo se despliega.',
        decision:
          'Usar casos de uso para alcance, clases para dominio, secuencia para interacción y despliegue para infraestructura.',
        construction:
          'Cada diagrama responde una pregunta distinta y evita mezclar actores, datos, mensajes y servidores en una sola vista.',
        lifecycleUse:
          'Sirve en requisitos, análisis, diseño, implementación, pruebas, despliegue y mantenimiento.'
      }
    ],
    closing:
      'UML sirve cuando ayuda a pensar, decidir y comunicar mejor; no cuando se produce por cumplir un formato.'
  },
  {
    label: 'Módulo 2',
    eyebrow: 'Notación',
    title: '**Notaciones** esenciales de UML',
    objective:
      'Identificar los símbolos y relaciones más usados para leer y construir diagramas UML con criterio técnico.',
    paragraphs: [
      'La notación de UML define símbolos gráficos para representar elementos del sistema. Cada diagrama tiene símbolos propios, pero comparten conceptos como nombre, relación, dependencia, multiplicidad, visibilidad, estereotipo y restricción.',
      'La notación debe ser clara y consistente. Un diagrama con muchos símbolos correctos puede ser inútil si no responde una pregunta concreta o si muestra detalles irrelevantes para la audiencia.',
      'En proyectos reales se permite trabajar con modelos ligeros: no siempre se necesita usar toda la semántica formal de UML. Lo importante es no cambiar el significado básico de los símbolos.',
      'Las herramientas actuales permiten crear UML con editores visuales, texto tipo PlantUML o Mermaid, documentación viva y generación parcial desde código, pero el criterio de modelado sigue siendo humano.'
    ],
    notation: [
      '**Actor**: rol externo que interactúa con el sistema; puede ser persona, organización u otro sistema.',
      '**Caso de uso**: objetivo observable que un actor logra con ayuda del sistema.',
      '**Clase**: abstracción con atributos, operaciones y responsabilidades del dominio o del diseño.',
      '**Objeto**: instancia concreta de una clase en un momento específico.',
      '**Asociación**: vínculo estructural entre elementos; puede incluir multiplicidad y nombre de rol.',
      '**Generalización**: relación de herencia o especialización entre elementos.',
      '**Dependencia**: indica que un elemento usa o necesita a otro.',
      '**Composición y agregación**: relaciones todo-parte con distinto grado de pertenencia.',
      '**Mensaje**: comunicación entre participantes en un escenario de interacción.',
      '**Estado y transición**: condición estable de un objeto y cambio provocado por un evento.',
      '**Nodo y artefacto**: recurso físico o lógico de despliegue y pieza desplegable de software.',
      '**Estereotipo**: extensión semántica como <<service>>, <<entity>>, <<controller>> o <<device>>.'
    ],
    steps: [
      'Nombrar elementos con vocabulario del dominio.',
      'Indicar multiplicidades cuando ayuden a entender reglas de negocio.',
      'Evitar flechas sin significado claro.',
      'Usar notas o restricciones para reglas que no se expresan bien con símbolos.',
      'Separar vistas: estructura, comportamiento, interacción y despliegue.'
    ],
    closing:
      'La notación UML aporta precisión cuando se usa para aclarar significado, no para llenar el diagrama de símbolos.'
  },
  {
    label: 'Módulo 3',
    eyebrow: 'Clasificación',
    title: 'Clasificación actual de **diagramas UML**',
    objective:
      'Distinguir las familias de diagramas UML vigentes y saber qué pregunta responde cada una.',
    paragraphs: [
      'UML 2.5.1 organiza sus diagramas en dos grandes grupos: **diagramas estructurales** y **diagramas de comportamiento**. Los diagramas de interacción son una especialización de los de comportamiento.',
      'Los diagramas estructurales describen partes relativamente estables del sistema: clases, paquetes, componentes, nodos, objetos, perfiles y composición interna.',
      'Los diagramas de comportamiento describen acciones, flujos, estados, reglas de uso e interacciones en el tiempo.',
      'La clasificación evita un error frecuente: intentar explicar todo el sistema con un solo diagrama. En ingeniería, cada vista debe responder una pregunta específica.'
    ],
    tools: [
      '**Estructurales**: clase, objeto, paquete, componente, estructura compuesta, despliegue y perfil.',
      '**Comportamiento general**: casos de uso, actividad y máquina de estados.',
      '**Interacción**: secuencia, comunicación, vista general de interacción y tiempo.',
      '**Uso práctico**: escoger vistas según etapa, riesgo, audiencia y decisión pendiente.'
    ],
    examples: [
      {
        title: '**Elección por pregunta técnica**',
        situation:
          'El profesor pide explicar un sistema de biblioteca sin mezclar todos los detalles.',
        decision:
          'Usar casos de uso para alcance, clases para dominio, actividad para préstamo, estados para ejemplar y despliegue para infraestructura.',
        construction:
          'Cada vista se mantiene pequeña y conectada con una necesidad de análisis o diseño.',
        lifecycleUse:
          'Permite enseñar, validar requisitos, orientar diseño y preparar pruebas de aceptación.'
      }
    ],
    closing:
      'La clasificación de UML ayuda a elegir la vista correcta para la decisión correcta.'
  },
  {
    label: 'Módulo 4',
    eyebrow: 'Estructura',
    title: 'Diagramas **estructurales**: para qué sirve cada uno',
    objective:
      'Explicar los siete diagramas estructurales vigentes y su uso dentro del desarrollo de software.',
    paragraphs: [
      'Los diagramas estructurales muestran la organización estática del sistema. Son útiles cuando se necesita entender qué elementos existen, cómo se agrupan, qué relaciones tienen y dónde se despliegan.',
      'Se usan con fuerza en análisis del dominio, diseño de arquitectura, diseño detallado, integración, documentación técnica y mantenimiento.',
      'No todos los proyectos necesitan los siete diagramas. En sistemas pequeños bastan clase, componente y despliegue; en sistemas grandes pueden aparecer paquetes, perfiles y estructura compuesta.'
    ],
    tools: [
      '**Clase**: muestra clases, atributos, operaciones y relaciones. Sirve en análisis de dominio, diseño orientado a objetos, diseño de datos, revisión de responsabilidades y mantenimiento.',
      '**Objeto**: muestra instancias concretas y enlaces en un momento dado. Sirve para explicar ejemplos, validar reglas, depurar escenarios complejos y preparar pruebas.',
      '**Paquete**: agrupa elementos y dependencias entre grupos. Sirve para modularización, arquitectura, organización de repositorios y control de acoplamiento.',
      '**Componente**: muestra componentes, interfaces provistas/requeridas y dependencias. Sirve en diseño arquitectónico, integración, APIs, microservicios, bibliotecas y contratos técnicos.',
      '**Estructura compuesta**: muestra partes internas, puertos y conectores de un clasificador. Sirve en diseño detallado de componentes complejos, sistemas embebidos, simulación y arquitectura interna.',
      '**Despliegue**: muestra nodos, dispositivos, entornos, artefactos y conexiones. Sirve en arquitectura física, DevOps, nube, seguridad, operación, escalabilidad y planificación de ambientes.',
      '**Perfil**: define estereotipos y extensiones de UML para un dominio. Sirve en estándares internos, modelado especializado, arquitectura empresarial, sistemas regulados y líneas de producto.'
    ],
    steps: [
      'Usar clase u objeto cuando la pregunta sea sobre dominio e instancias.',
      'Usar paquete o componente cuando la pregunta sea sobre módulos y dependencias.',
      'Usar estructura compuesta cuando importe la arquitectura interna de una pieza.',
      'Usar despliegue cuando se deba explicar infraestructura, nodos o ambientes.',
      'Usar perfil solo cuando el proyecto necesite adaptar UML a un dominio específico.'
    ],
    closing:
      'Los diagramas estructurales responden qué existe, cómo se relaciona y dónde vive dentro del sistema.'
  },
  {
    label: 'Módulo 5',
    eyebrow: 'Comportamiento',
    title: 'Diagramas de **comportamiento e interacción**',
    objective:
      'Explicar los siete diagramas de comportamiento vigentes, incluyendo los cuatro de interacción.',
    paragraphs: [
      'Los diagramas de comportamiento muestran cómo actúa el sistema: objetivos de usuario, flujos de trabajo, estados, mensajes y restricciones temporales.',
      'Son especialmente útiles en requisitos, análisis, diseño de lógica, diseño de APIs, pruebas funcionales, automatización de casos de prueba y mantenimiento de procesos críticos.',
      'Los diagramas de interacción se enfocan en la comunicación entre participantes. Ayudan a razonar sobre orden de mensajes, colaboración, sincronización y tiempo.'
    ],
    tools: [
      '**Casos de uso**: muestra actores y objetivos del sistema. Sirve en elicitación, alcance, validación con stakeholders, historias de usuario y pruebas de aceptación.',
      '**Actividad**: muestra flujo de acciones, decisiones, paralelismo y objetos. Sirve en análisis de procesos, reglas de negocio, workflows, automatización y diseño de algoritmos de alto nivel.',
      '**Máquina de estados**: muestra estados, eventos y transiciones. Sirve en objetos con ciclo de vida fuerte, interfaces, pedidos, pagos, dispositivos, sesiones y manejo de errores.',
      '**Secuencia**: muestra mensajes ordenados en el tiempo entre participantes. Sirve en diseño de escenarios, APIs, lógica de servicios, integración, pruebas y revisión de responsabilidades.',
      '**Comunicación**: muestra participantes, enlaces y mensajes con énfasis estructural. Sirve para entender colaboración entre objetos o componentes cuando importa más la red que la línea temporal.',
      '**Vista general de interacción**: combina flujo de control con referencias a interacciones. Sirve para escenarios complejos, procesos con varios subflujos y diseño de orquestaciones.',
      '**Tiempo**: muestra cambios de estado o valor respecto al tiempo. Sirve en sistemas de tiempo real, IoT, multimedia, protocolos, rendimiento, sincronización y restricciones temporales.'
    ],
    steps: [
      'Usar casos de uso para conversar sobre objetivos y límites del sistema.',
      'Usar actividad para explicar procesos y decisiones.',
      'Usar estados cuando el comportamiento dependa del ciclo de vida de un objeto.',
      'Usar secuencia o comunicación para explicar colaboración entre partes.',
      'Usar tiempo cuando los segundos, eventos o duraciones cambien la corrección del sistema.'
    ],
    closing:
      'Los diagramas de comportamiento responden qué ocurre, en qué orden, bajo qué condición y con qué participantes.'
  },
  {
    label: 'Módulo 6',
    eyebrow: 'Ciclo de vida',
    title: 'Uso de UML en cada **etapa del desarrollo**',
    objective:
      'Relacionar cada tipo de diagrama UML con las etapas reales del ciclo de vida del software.',
    paragraphs: [
      'UML puede usarse durante todo el ciclo de vida, pero no con la misma intensidad. En etapas tempranas ayuda a explorar y validar; en diseño ayuda a decidir; en construcción guía implementación; en pruebas genera escenarios; en mantenimiento explica sistemas existentes.',
      'En 2026 se recomienda un uso ligero, trazable y actualizado. Un diagrama pequeño y vigente vale más que un documento grande que nadie mantiene.',
      'La etapa correcta depende del riesgo: si el mayor riesgo está en requisitos, convienen casos de uso y actividad; si está en arquitectura, componente y despliegue; si está en lógica compleja, secuencia, estados o tiempo.'
    ],
    tools: [
      '**Inicio y viabilidad**: casos de uso, actividad y despliegue preliminar para alcance, procesos e infraestructura estimada.',
      '**Elicitación y análisis**: casos de uso, actividad, clase conceptual, objeto y estados para entender dominio, reglas y escenarios.',
      '**Diseño arquitectónico**: paquete, componente, despliegue, perfil y estructura compuesta para módulos, contratos, tecnologías y restricciones.',
      '**Diseño detallado e implementación**: clase, secuencia, comunicación, estados y actividad para responsabilidades, métodos, APIs y flujos internos.',
      '**Pruebas y validación**: casos de uso, actividad, secuencia, estados y tiempo para derivar casos de prueba, escenarios alternos y condiciones límite.',
      '**Despliegue y operación**: despliegue, componente y tiempo para ambientes, nodos, monitoreo, latencia, disponibilidad y escalabilidad.',
      '**Mantenimiento y evolución**: paquete, componente, clase, secuencia y objeto para entender dependencias, impacto de cambios y comportamiento heredado.'
    ],
    examples: [
      {
        title: '**PWA del curso de ingeniería de software**',
        situation:
          'El curso crece por temas y necesita conservar navegación, contenido, manifest, cache e instalación.',
        decision:
          'Usar componente para módulos Angular, paquete para carpetas, despliegue para hosting/PWA y secuencia para instalación.',
        construction:
          'Los modelos ayudan a ubicar responsabilidades y a planear el cambio del tema 7 al tema 8 sin mezclar contenido.',
        lifecycleUse:
          'Se aplica en mantenimiento, extensión de contenido, pruebas de navegación, despliegue y documentación docente.'
      }
    ],
    closing:
      'UML aporta más cuando se conecta con decisiones reales del ciclo de vida: requisitos, diseño, construcción, pruebas, operación y evolución.'
  }
];

export const TOPIC_SEVEN_DIAGRAMS = [
  'Clase',
  'Objeto',
  'Paquete',
  'Componente',
  'Estructura compuesta',
  'Despliegue',
  'Perfil',
  'Casos de uso',
  'Actividad',
  'Estados',
  'Secuencia',
  'Comunicación',
  'Interacción',
  'Tiempo'
];
