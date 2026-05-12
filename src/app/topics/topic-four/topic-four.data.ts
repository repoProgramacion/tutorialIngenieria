export type TopicFourTechnique = {
  number: number;
  name: string;
  description: string;
  context: string;
  tools: string;
};

export type TopicFourModule = {
  label: string;
  eyebrow: string;
  title: string;
  objective: string;
  paragraphs?: string[];
  checklist?: string[];
  note?: string;
  techniques?: TopicFourTechnique[];
  closing?: string;
};

export const TOPIC_FOUR_MODULES: TopicFourModule[] = [
  {
    label: 'Módulo 1',
    eyebrow: 'Fundamento',
    title: 'Ingeniería de **requisitos de software**',
    objective:
      'Presentar la **definición, propósito y criticidad** de la **ingeniería de requisitos** dentro del **ciclo de vida del software**.',
    paragraphs: [
      'La **ingeniería de requisitos** es la disciplina dentro de la ingeniería de software encargada de **descubrir, analizar, documentar, validar y gestionar** los requisitos de un sistema. Su objetivo es entender qué necesita realmente el cliente y los usuarios, y traducir esas necesidades en **especificaciones claras, completas y consistentes** que sirvan como base para el diseño y desarrollo del software.',
      'Es considerada una de las **fases más críticas** del ciclo de vida del software, porque los errores cometidos aquí se propagan y son mucho más costosos de corregir en etapas posteriores.',
      'Se compone tradicionalmente de cinco actividades: **elicitación, análisis, especificación, validación** y **gestión de requisitos**.'
    ],
    closing:
      'La **calidad del producto** empieza por la calidad de lo que se entiende y se documenta antes de construir.'
  },
  {
    label: 'Módulo 2',
    eyebrow: 'Elicitación',
    title: 'La **Fase de Elicitación**',
    objective:
      'Explicar qué ocurre en la **primera actividad** de la ingeniería de requisitos y qué debe lograrse antes de pasar al **análisis** y la **especificación**.',
    paragraphs: [
      'La **elicitación** (también llamada **educción** o **captura de requisitos**) es la primera actividad y consiste en **descubrir y extraer** los requisitos del sistema interactuando con las partes interesadas (**stakeholders**): usuarios, clientes, expertos del dominio, gerentes, reguladores, etc.',
      'En esta fase se debe:'
    ],
    checklist: [
      'Identificar a los **stakeholders relevantes** y comprender sus **roles, intereses e influencia**.',
      'Comprender el **dominio del problema**, el **contexto organizacional** y los **procesos de negocio existentes**.',
      'Identificar las **fuentes de información** (personas, documentos, sistemas legados, normativas).',
      'Descubrir las **necesidades reales**, distinguiendo entre lo que los usuarios dicen que quieren, lo que realmente necesitan y lo que es factible.',
      'Detectar **requisitos funcionales** (qué debe hacer el sistema) y **no funcionales** (rendimiento, seguridad, usabilidad, etc.).',
      'Identificar **restricciones técnicas, legales, presupuestales y temporales**.',
      'Resolver **conflictos** entre los intereses de distintos stakeholders.',
      'Documentar de forma preliminar lo descubierto para llevarlo a las fases de **análisis** y **especificación**.'
    ],
    note:
      'Es una **fase iterativa**: rara vez se logra una elicitación completa en una sola ronda, ya que los requisitos suelen evolucionar conforme los stakeholders entienden mejor el sistema.'
  },
  {
    label: 'Módulo 3',
    eyebrow: 'Tradicionales',
    title: '**Técnicas Tradicionales**',
    objective:
      'Organizar las técnicas clásicas de elicitación con su descripción, contexto de aplicación y TIC de apoyo.',
    techniques: [
      {
        number: 1,
        name: '**Entrevistas**',
        description:
          'Conversaciones planificadas (estructuradas, semiestructuradas o abiertas) con stakeholders para conocer sus necesidades.',
        context:
          'Contexto: casi cualquier proyecto, especialmente al inicio. Útil cuando hay pocos stakeholders clave o se necesita información profunda.',
        tools:
          'TIC de apoyo: Microsoft Teams, Zoom o Google Meet con grabación; Otter.ai o Fireflies para transcripción automática; Notion o OneNote para tomar notas estructuradas.'
      },
      {
        number: 2,
        name: '**Cuestionarios y encuestas**',
        description:
          'Preguntas escritas distribuidas a muchos usuarios para obtener datos cuantitativos o cualitativos.',
        context:
          'Contexto: cuando hay muchos usuarios geográficamente dispersos y se buscan tendencias o validar hipótesis.',
        tools:
          'TIC de apoyo: Google Forms, Microsoft Forms, Typeform, SurveyMonkey, LimeSurvey.'
      },
      {
        number: 3,
        name: '**Análisis de documentación**',
        description:
          'Revisión de manuales, normativas, contratos, reportes existentes, formularios y documentos del sistema actual.',
        context:
          'Contexto: sistemas que reemplazan o integran procesos existentes; entornos altamente regulados (banca, salud, gobierno).',
        tools:
          'TIC de apoyo: gestores documentales como SharePoint, Confluence o Google Drive; herramientas de búsqueda y análisis de texto.'
      },
      {
        number: 4,
        name: '**Observación** (etnografía pasiva)',
        description:
          'El analista observa cómo trabajan los usuarios en su entorno real sin interferir.',
        context:
          'Contexto: procesos operativos donde los usuarios no logran articular lo que hacen (fábricas, hospitales, atención al cliente).',
        tools:
          'TIC de apoyo: software de grabación de pantalla como Loom o Camtasia; cámaras; herramientas de screen mining o task mining como Celonis.'
      },
      {
        number: 5,
        name: '**Introspección**',
        description:
          'El analista se basa en su experiencia y conocimiento previo para suponer requisitos.',
        context:
          'Contexto: solo como apoyo, nunca como fuente única; útil cuando el analista conoce muy bien el dominio.',
        tools:
          'TIC de apoyo: mapas mentales en XMind o MindMeister para organizar ideas.'
      }
    ],
    closing:
      'Las técnicas tradicionales siguen siendo útiles cuando el problema requiere comprensión profunda, contexto real y evidencia documental.'
  },
  {
    label: 'Módulo 4',
    eyebrow: 'Colaborativas',
    title: '**Técnicas Grupales y Colaborativas**',
    objective:
      'Mostrar técnicas orientadas a consenso, ideación y contraste de perspectivas entre múltiples stakeholders.',
    techniques: [
      {
        number: 6,
        name: 'Talleres JAD (Joint Application Development)',
        description:
          'Sesiones intensivas y estructuradas donde stakeholders, analistas y desarrolladores trabajan juntos para definir requisitos.',
        context:
          'Contexto: proyectos medianos o grandes donde se necesita consenso rápido entre múltiples áreas.',
        tools:
          'TIC de apoyo: Miro, Mural o FigJam para pizarras colaborativas; Confluence para documentar acuerdos.'
      },
      {
        number: 7,
        name: 'Brainstorming (Tormenta de ideas)',
        description: 'Generación libre de ideas en grupo, sin críticas iniciales.',
        context:
          'Contexto: fases tempranas, productos innovadores, exploración de alternativas.',
        tools: 'TIC de apoyo: Miro, Stormboard, Lucidspark, Jamboard.'
      },
      {
        number: 8,
        name: 'Focus Groups (Grupos focales)',
        description:
          'Discusiones moderadas con grupos representativos de usuarios para captar opiniones y percepciones.',
        context:
          'Contexto: productos orientados al consumidor final, validación de conceptos.',
        tools:
          'TIC de apoyo: plataformas de videollamada con sala de espera y grabación; herramientas de análisis cualitativo como NVivo o Atlas.ti.'
      },
      {
        number: 9,
        name: 'Técnica Delphi',
        description:
          'Consulta iterativa y anónima a expertos hasta lograr consenso.',
        context:
          'Contexto: proyectos con alta incertidumbre, sistemas estratégicos o de investigación.',
        tools:
          'TIC de apoyo: SurveyMonkey o Google Forms en rondas; Welphi (plataforma especializada).'
      }
    ]
  },
  {
    label: 'Módulo 5',
    eyebrow: 'Escenarios',
    title: '**Técnicas Basadas en Modelos y Escenarios**',
    objective:
      'Presentar técnicas que facilitan comprender interacción, flujo de uso y reacción del usuario frente a representaciones del sistema.',
    techniques: [
      {
        number: 10,
        name: 'Casos de uso y escenarios',
        description:
          'Descripción narrativa de cómo un actor interactúa con el sistema para lograr un objetivo.',
        context:
          'Contexto: sistemas con interacción usuario-sistema bien definida; útil con UML.',
        tools:
          'TIC de apoyo: Enterprise Architect, Visual Paradigm, StarUML, Lucidchart, draw.io.'
      },
      {
        number: 11,
        name: 'Prototipado',
        description:
          'Construcción de versiones preliminares (de baja o alta fidelidad) del sistema para que los usuarios reaccionen.',
        context:
          'Contexto: requisitos vagos, usuarios que no saben qué quieren hasta verlo, validación de UX.',
        tools:
          'TIC de apoyo: Figma, Adobe XD, Balsamiq, Axure, InVision, Sketch.'
      },
      {
        number: 12,
        name: 'Storyboarding',
        description:
          'Representación visual secuencial de la experiencia del usuario, similar a un cómic.',
        context:
          'Contexto: aplicaciones móviles, productos centrados en experiencia de usuario.',
        tools:
          'TIC de apoyo: Storyboard That, Miro, Figma con plugins, Boords.'
      }
    ]
  },
  {
    label: 'Módulo 6',
    eyebrow: 'Modernas',
    title: '**Técnicas Ágiles y Modernas**',
    objective:
      'Sintetizar enfoques contemporáneos de elicitación para productos iterativos, ecosistemas digitales y trabajo asistido por datos e IA.',
    techniques: [
      {
        number: 13,
        name: '**Historias de usuario** (User Stories)',
        description:
          'Descripciones cortas en formato "Como [rol], quiero [acción], para [beneficio]".',
        context:
          'Contexto: metodologías ágiles (Scrum, XP, Kanban); proyectos iterativos e incrementales.',
        tools:
          'TIC de apoyo: Jira, Azure DevOps, Trello, ClickUp, Linear, Monday.com.'
      },
      {
        number: 14,
        name: '**Personas y Mapas de Empatía**',
        description:
          'Creación de perfiles ficticios pero realistas de usuarios típicos para guiar el diseño.',
        context:
          'Contexto: productos digitales centrados en el usuario, UX research.',
        tools: 'TIC de apoyo: Xtensio, UXPressia, Miro, plantillas en Figma.'
      },
      {
        number: 15,
        name: '**Customer Journey Mapping**',
        description:
          'Mapeo del recorrido completo del usuario al interactuar con un producto o servicio, identificando puntos de dolor y oportunidades.',
        context:
          'Contexto: servicios digitales, transformación digital, mejora de experiencia cliente.',
        tools: 'TIC de apoyo: Smaply, UXPressia, Miro, Mural.'
      },
      {
        number: 16,
        name: '**Design Thinking**',
        description:
          'Enfoque iterativo centrado en el usuario que combina empatía, ideación, prototipado y prueba.',
        context:
          'Contexto: problemas complejos o mal definidos, innovación, productos nuevos.',
        tools: 'TIC de apoyo: Mural, Miro, FigJam para los talleres; Figma para prototipos.'
      },
      {
        number: 17,
        name: '**Event Storming**',
        description:
          'Técnica colaborativa donde se modelan procesos de negocio mediante notas adhesivas que representan eventos del dominio.',
        context:
          'Contexto: arquitecturas orientadas a eventos, microservicios, Domain-Driven Design.',
        tools:
          'TIC de apoyo: Miro, Mural (con plantillas de Event Storming), EventModeler.'
      },
      {
        number: 18,
        name: '**Etnografía digital y analítica de uso**',
        description:
          'Análisis de comportamiento real de los usuarios en sistemas existentes mediante datos de uso.',
        context:
          'Contexto: productos en producción, optimización basada en datos.',
        tools:
          'TIC de apoyo: Google Analytics, Hotjar, Mixpanel, Amplitude, FullStory.'
      },
      {
        number: 19,
        name: '**A/B Testing y experimentación**',
        description:
          'Probar variantes de funcionalidad con usuarios reales para descubrir qué requisitos generan más valor.',
        context:
          'Contexto: productos digitales en producción, growth y optimización continua.',
        tools:
          'TIC de apoyo: Optimizely, VWO, Google Optimize, LaunchDarkly.'
      },
      {
        number: 20,
        name: '**Crowdsourcing de requisitos**',
        description:
          'Recolección masiva de ideas y necesidades a través de comunidades de usuarios.',
        context:
          'Contexto: productos con grandes bases de usuarios, software libre, plataformas SaaS.',
        tools:
          'TIC de apoyo: UserVoice, Canny, Productboard, foros de Discourse, GitHub Discussions.'
      },
      {
        number: 21,
        name: '**Minería de procesos** (Process Mining)',
        description:
          'Descubrimiento automático de procesos a partir de logs de sistemas existentes.',
        context:
          'Contexto: organizaciones con sistemas ERP, CRM o BPM en uso; transformación digital.',
        tools:
          'TIC de apoyo: Celonis, Disco, ProM, UiPath Process Mining.'
      },
      {
        number: 22,
        name: '**Elicitación asistida por IA**',
        description:
          'Uso de modelos de lenguaje para analizar grandes volúmenes de documentación, transcripciones o tickets, y proponer requisitos o detectar inconsistencias.',
        context:
          'Contexto: proyectos con mucha información dispersa, análisis de feedback masivo, generación de borradores de historias de usuario.',
        tools:
          'TIC de apoyo: Claude, ChatGPT, Copilot; herramientas especializadas como IBM Watson, Jama Connect con IA, ScopeMaster.'
      },
      {
        number: 23,
        name: '**Realidad Virtual y Aumentada para elicitación**',
        description:
          'Inmersión de stakeholders en entornos simulados para entender mejor sus necesidades, especialmente en sistemas físicos o espaciales.',
        context:
          'Contexto: arquitectura, manufactura, capacitación, salud, gemelos digitales.',
        tools:
          'TIC de apoyo: Unity, Unreal Engine, Meta Quest, Microsoft HoloLens.'
      }
    ],
    closing:
      'Las técnicas modernas amplían la elicitación hacia evidencia continua, prototipos, analítica, colaboración intensiva e inteligencia artificial.'
  }
];
