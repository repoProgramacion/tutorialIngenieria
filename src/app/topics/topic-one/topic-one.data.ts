import { SlideSection } from '../../models/course.models';

export const TOPIC_ONE_SLIDES: SlideSection[] = [
  {
    label: 'Módulo 1',
    eyebrow: 'Naturaleza',
    icon: 'layers',
    title: 'La naturaleza del software moderno',
    objective: 'Comprender que el software actual vive dentro de un ecosistema técnico, humano y operacional.',
    narrative: [
      'El software ya no debe explicarse solo como un conjunto de **instrucciones**. En 2026 se comporta como un organismo vivo que interactúa con **APIs**, **modelos**, **pipelines de datos** y **plataformas**.',
      'Esto cambia la forma de diseñarlo, mantenerlo y evaluarlo: ya no basta con escribir **código correcto**; hay que entender el sistema ampliado donde ese código habita.',
      'La **ingeniería de software** puede definirse como la disciplina que aplica principios **sistemáticos**, **técnicos** y **medibles** para construir, operar y evolucionar software útil, confiable y sostenible.'
    ],
    bullets: [
      'Concepto técnico central: el software moderno es un **sistema sociotécnico** que opera dentro de un ecosistema digital cambiante.',
      'Definición operativa: la ingeniería de software establece **métodos**, **restricciones** y **métricas** para que ese sistema funcione y evolucione.',
      'Consecuencia práctica: el foco ya no es solo el código; también importan **datos**, **modelos**, **plataformas** y **sostenibilidad**.'
    ],
    summaryLine: 'El software moderno debe entenderse como un sistema vivo, y la ingeniería de software es la disciplina que lo hace gobernable.',
    reflectionQuestion:
      '¿Qué cambia en tu forma de pensar el software cuando dejas de verlo como código aislado y empiezas a verlo como sistema vivo?',
    practicalNote: {
      title: 'Ejemplo práctico',
      description:
        'Una aplicación bancaria moderna no funciona solo con código interno: depende de autenticación, APIs de pagos, monitoreo, analítica y servicios en nube. Diseñar bien implica pensar todo ese sistema desde el inicio.',
      reference: 'Caso típico en banca digital y plataformas de servicios financieros.'
    }
  },
  {
    label: 'Módulo 2',
    eyebrow: 'Evolución',
    icon: 'brain',
    title: 'Evolución del software',
    objective:
      'Presentar, de forma didáctica, cómo ha evolucionado el software desde sus orígenes hasta el contexto moderno de servicios, datos e inteligencia artificial.',
    narrative: [
      'El software no nació como lo conocemos hoy. Al inicio fue una extensión directa del hardware: programas pequeños, altamente acoplados a máquinas específicas y creados para cálculo científico o control básico.',
      'Con el paso de las décadas, evolucionó hacia **software empresarial**, **sistemas operativos**, **interfaces gráficas**, **aplicaciones web**, **movilidad**, **cloud computing** y plataformas conectadas que operan de forma continua.',
      'En 2026, el software entra en una etapa donde combina servicios distribuidos, datos en tiempo real y, cada vez más, **IA** y automatización. Ya no se concibe solo como programa instalado, sino como producto vivo que evoluciona constantemente.'
    ],
    bullets: [
      '**1940-1960**: software inicial, cercano al hardware, orientado al cálculo y al control técnico.',
      '**1960-1980**: nacimiento de la ingeniería de software, sistemas operativos, lenguajes más estructurados y preocupación por la calidad y el mantenimiento.',
      '**1980-2000**: crecimiento del software personal y empresarial, interfaces gráficas y primeros sistemas distribuidos.',
      '**2000-2015**: auge de la web, servicios en línea, movilidad, software como servicio y desarrollo global.',
      '**2015-2026**: cloud, datos masivos, observabilidad, plataformas, ciberseguridad, resiliencia e integración de IA en productos y procesos.'
    ],
    summaryLine:
      'La evolución del software muestra un paso continuo desde programas aislados hacia ecosistemas inteligentes, conectados y en permanente cambio.',
    reflectionQuestion:
      '¿Qué etapa de la evolución del software explica mejor el tipo de sistemas que más usas hoy y por qué?',
    practicalNote: {
      title: 'Ejemplo práctico',
      description:
        'Si comparas un sistema de escritorio de los años noventa con una plataforma como Google Workspace o Microsoft 365, ves la evolución completa: de programas instalados localmente a servicios continuos, colaborativos y conectados en la nube.',
      reference: 'Ejemplo didáctico de evolución desde software local hacia software como servicio.'
    }
  },
  {
    label: 'Módulo 3',
    eyebrow: 'Ecosistema',
    icon: 'orbit',
    title: 'Ecosistema de software: concepto técnico en 2026',
    objective:
      'Explicar, de forma simple, qué es un ecosistema de software y por qué condiciona la estabilidad de cualquier sistema moderno.',
    narrative: [
      'Un **ecosistema de software** es el conjunto de piezas con las que una aplicación convive para funcionar: **APIs**, **librerías**, **bases de datos**, **servicios cloud**, **modelos de IA**, dispositivos y usuarios.',
      'Los expertos en ingeniería de software al 2026 coinciden en que el sistema real no es solo tu código; también es todo lo externo que puede cambiar, degradarse o fallar.',
      'Por eso, un software puede romperse aunque el repositorio no cambie: cambia una **API**, aparece una vulnerabilidad en una dependencia o un modelo pierde precisión por **data drift**.'
    ],
    bullets: [
      'Definición breve: ecosistema = entorno técnico completo donde vive el software.',
      'Concepto técnico: **ecosystem decay** es la pérdida de estabilidad causada por cambios externos al código propio.',
      '**Data drift**: ocurre cuando cambian los datos reales con los que opera el sistema y un modelo deja de comportarse como fue entrenado.',
      '**Software legacy**: es software heredado que sigue siendo crítico para la organización, pero que resulta difícil de cambiar, mantener o modernizar.',
      'Respuesta moderna: **observabilidad**, control de dependencias y monitoreo continuo del entorno.'
    ],
    summaryLine:
      'En 2026, entender el ecosistema es tan importante como entender el código, porque ambos determinan la calidad del sistema.',
    reflectionQuestion:
      '¿Qué riesgo externo podría afectar hoy a un sistema aunque su código interno no haya sido modificado?',
    practicalNote: {
      title: 'Cómo se aplica',
      description:
        'Una empresa que usa una API externa de pagos debe vigilar cambios de versión, tiempos de respuesta y errores. Si la dependencia falla, el sistema necesita alertas y planes de contingencia para no detener todo el servicio.',
      reference: 'Práctica común en comercio electrónico y plataformas transaccionales.'
    }
  },
  {
    label: 'Módulo 4',
    eyebrow: 'Resiliencia',
    icon: 'spark',
    title: 'Resiliencia del software',
    objective:
      'Explicar, de manera concreta, qué significa que un sistema sea resiliente y por qué esta capacidad es central en 2026.',
    narrative: [
      'La **resiliencia del software** es la capacidad de un sistema para seguir prestando servicio, o recuperarse rápidamente, cuando ocurre una falla, un pico de carga o un cambio inesperado en su entorno.',
      'En la ingeniería de software moderna no se asume que un sistema perfecto nunca falla. Se asume que las fallas ocurrirán y que el sistema debe estar preparado para resistirlas, degradarse con control o restaurarse con rapidez.',
      'Por eso, en 2026, resiliencia significa diseñar para la **continuidad**, la **recuperación** y el **aprendizaje operativo**, no solo para el funcionamiento ideal.'
    ],
    bullets: [
      'Idea 1: un sistema resiliente no depende de que todo salga bien; sabe responder cuando algo sale mal.',
      'Idea 2: resiliencia no es evitar todas las fallas, sino **detectar**, **aislar** y **recuperar** antes de afectar gravemente al usuario.',
      'Idea 3: observabilidad, redundancia, reintentos controlados y restauración rápida son mecanismos típicos de resiliencia.'
    ],
    summaryLine:
      'Un software resiliente no es el que nunca falla, sino el que resiste, se adapta y se recupera rápido.',
    reflectionQuestion:
      '¿Qué decisión de diseño haría más resiliente a un sistema que debe seguir funcionando ante fallas parciales?',
    practicalNote: {
      title: 'Ejemplo práctico',
      description:
        'Netflix aplica resiliencia diseñando servicios distribuidos que detectan fallas, aíslan componentes y mantienen la experiencia del usuario aun cuando una parte del sistema presenta problemas.',
      reference: 'Referencia frecuente en arquitectura de sistemas distribuidos y alta disponibilidad.'
    }
  },
  {
    label: 'Módulo 5',
    eyebrow: 'Sostenibilidad',
    icon: 'leaf',
    title: 'Por qué se habla de sostenibilidad en ingeniería de software',
    objective:
      'Explicar, con base en la ingeniería moderna, por qué la sostenibilidad ya forma parte de las decisiones de software.',
    narrative: [
      'Los libros más influyentes de la disciplina explican que el software moderno ya no se entrega y se olvida; se **opera**, se **mide** y se **evoluciona** continuamente. Esa visión, muy clara en el enfoque de producto de **Ian Sommerville**, cambia la pregunta técnica: no solo importa si el sistema funciona, sino cuánto cuesta sostenerlo en el tiempo.',
      'Hoy se habla de **sostenibilidad** porque el software consume energía de forma real: usa **centros de datos**, redes, almacenamiento, pipelines y, en muchos casos, modelos de IA con alto costo computacional. En otras palabras, las decisiones de diseño también tienen impacto económico y ambiental.',
      'Expertas como **Patricia Lago** y la corriente de **Green Software** sostienen que la sostenibilidad debe pensarse desde el diseño. Esto significa elegir soluciones que entreguen valor con menos desperdicio de cómputo, menos complejidad innecesaria y mejor uso de infraestructura.'
    ],
    bullets: [
      '**Sostenibilidad del software**: es la capacidad de un sistema para aportar valor a lo largo del tiempo sin generar costos técnicos, económicos y ambientales innecesarios.',
      '**Huella de carbono**: es el impacto ambiental asociado al consumo de energía que produce el software al ejecutarse en redes, dispositivos y centros de datos.',
      '**Deuda técnica**: es el costo futuro que aparece cuando hoy se toman atajos de diseño o implementación que luego vuelven más difícil mantener, mejorar o escalar el sistema.',
      'Idea clave 1: se habla de sostenibilidad porque el software moderno funciona de manera **continua** y sigue consumiendo recursos después del despliegue.',
      'Idea clave 2: rendimiento, consumo energético y uso eficiente de infraestructura también forman parte de la calidad del sistema.',
      'Idea clave 3: diseñar con sostenibilidad significa tomar decisiones que reduzcan desperdicio computacional, complejidad innecesaria y costo operativo.'
    ],
    summaryLine:
      'La sostenibilidad aparece en ingeniería de software porque los sistemas modernos consumen recursos de forma continua, y diseñarlos mejor también significa hacerlos más responsables.',
    reflectionQuestion:
      '¿Qué decisión técnica cotidiana podría reducir la huella de carbono de un sistema sin afectar su valor para el usuario?',
    practicalNote: {
      title: 'Cómo debe hacerse',
      description:
        'Aplicar sostenibilidad implica optimizar consultas, evitar procesos innecesarios, reducir consumo de infraestructura y controlar la deuda técnica para que el sistema no se vuelva costoso de operar y mantener.',
      reference: 'Práctica alineada con Green Software y diseño eficiente.'
    }
  },
  {
    label: 'Módulo 6',
    eyebrow: 'Dominios',
    icon: 'workflow',
    title: 'Áreas de dominio del software al 2026',
    objective:
      'Explicar cómo se estructuran hoy las principales áreas del software, partiendo de categorías clásicas y extendiéndolas al contexto moderno.',
    narrative: [
      'Una forma didáctica de entender el software en 2026 es clasificarlo por **dominios** o áreas de aplicación técnica. Esta clasificación ayuda a ver que no todo software cumple el mismo papel ni exige las mismas decisiones de ingeniería.',
      'Las categorías clásicas, presentes en libros de ingeniería de software, siguen siendo útiles: **software de sistema**, **software de aplicación**, **software científico e ingenieril**, **software embebido o de tiempo real** y **software de producto o de negocio**.',
      'En la práctica moderna, esas áreas se amplían con dominios muy visibles en 2026, como **software web y cloud**, **software móvil**, **software basado en datos e IA**, **software para ciberseguridad**, **plataformas digitales** y **software multimedia o de entretenimiento**.'
    ],
    bullets: [
      '**Software de sistema**: administra recursos, ejecución e infraestructura para que otros programas funcionen.',
      '**Software de aplicación**: resuelve tareas directas del usuario o del negocio, como banca, salud o comercio.',
      '**Software científico e ingenieril**: soporta cálculo, simulación, análisis numérico y modelado técnico.',
      '**Software embebido o de tiempo real**: controla dispositivos, sensores y respuestas donde el tiempo de reacción importa.',
      '**Software de negocio o producto**: organiza procesos empresariales, operaciones y servicios digitales continuos.',
      '**Software web/cloud y móvil**: entrega servicios conectados, distribuidos y accesibles desde navegador, nube o dispositivos móviles.',
      '**Software de datos, IA, plataformas, ciberseguridad y multimedia**: analiza información, automatiza decisiones, habilita ecosistemas, protege activos digitales y soporta experiencias interactivas.'
    ],
    summaryLine:
      'En 2026, el software se organiza en múltiples áreas de dominio, desde sistema y aplicación hasta IA, cloud, seguridad y plataformas conectadas.',
    reflectionQuestion:
      '¿En cuál de estas áreas de dominio te interesaría trabajar y qué tipo de problemas te gustaría resolver?',
    practicalNote: {
      title: 'Ejemplo práctico',
      description:
        'Un vehículo usa software embebido, un banco usa software de aplicación y negocio, una empresa de streaming opera con software cloud y de datos, y un laboratorio usa software científico. Cada dominio resuelve problemas distintos.',
      reference: 'Comparación útil para diferenciar áreas de dominio del software.'
    }
  },
  {
    label: 'Módulo 7',
    eyebrow: 'Ciclo de vida',
    icon: 'team',
    title: 'Ciclo de vida del desarrollo de software moderno al 2026',
    objective:
      'Explicar cómo se entiende hoy el ciclo de vida del software desde la ingeniería moderna, conectando proceso, metodología y herramientas.',
    narrative: [
      'El **ciclo de vida del software** es el recorrido completo que sigue un sistema desde que surge una necesidad hasta que se diseña, se construye, se usa, se mantiene y, eventualmente, se retira o se reemplaza.',
      'En la visión moderna de la ingeniería de software, ese ciclo puede resumirse así: **necesidad**, **análisis**, **diseño**, **construcción**, **pruebas**, **despliegue**, **operación**, **mantenimiento**, **evolución** y, si llega el caso, **retiro**. La diferencia es que hoy estas etapas no siempre ocurren como bloques rígidos, sino como un flujo continuo.',
      'Autores como **Pressman** explican el proceso mediante actividades marco; **Sommerville** enfatiza que el software moderno se desarrolla como un **producto vivo** que cambia continuamente; y marcos profesionales como **SWEBOK** e **ISO/IEC/IEEE 12207** organizan ese ciclo de vida como un conjunto de procesos técnicos, de gestión y soporte.',
      'Por eso, en 2026, se dice que el software ya no es solo un proyecto con fecha de cierre, sino un **producto** que nunca termina del todo: cambian los usuarios, cambian las reglas del negocio, cambian las amenazas, cambian las plataformas y el sistema debe seguir adaptándose.'
    ],
    bullets: [
      '**Proceso**: es la estructura general del trabajo. En Pressman, esto se expresa con actividades como comunicación, planificación, modelado, construcción y despliegue.',
      '**Metodología**: es la forma concreta de organizar ese proceso. Aquí entran enfoques como Scrum, Kanban, XP o esquemas continuos de entrega.',
      '**Herramientas**: son los medios técnicos que permiten ejecutar el trabajo. Ejemplos: Git, CI/CD, pruebas automatizadas, observabilidad, gestión de tareas y apoyo con IA.',
      '**Software escalable**: es aquel que puede crecer en usuarios, datos o transacciones sin perder estabilidad ni rendimiento de forma crítica.',
      '**Retiro del software**: es la etapa en la que un sistema se reemplaza, se apaga o se migra porque ya no conviene mantenerlo o porque fue superado por otra solución.',
      'Idea moderna: hoy el ciclo de vida no termina al desplegar; sigue con monitoreo, retroalimentación, mantenimiento, escalabilidad, evolución y, cuando corresponde, retiro.'
    ],
    summaryLine:
      'En 2026, el ciclo de vida del software es continuo y se entiende mejor distinguiendo proceso, metodología y herramientas dentro de una evolución permanente del producto.',
    reflectionQuestion:
      '¿Por qué crees que una organización gana más pensando su software como producto vivo que como proyecto con fecha de cierre?',
    practicalNote: {
      title: 'Cómo se entiende hoy',
      description:
        'En una aplicación como Spotify, el ciclo de vida no termina cuando se publica una versión. El producto sigue recibiendo mejoras, correcciones, pruebas, monitoreo, escalado y cambios continuos según el uso real.',
      reference: 'Ejemplo de software entendido como producto vivo.'
    }
  },
  {
    label: 'Módulo 8',
    eyebrow: 'Roles 2026',
    icon: 'globe',
    title: 'Roles de un ingeniero de software en el 2026',
    objective:
      'Mostrar, de forma breve, los principales roles de desempeño profesional que hoy puede asumir un ingeniero de software.',
    narrative: [
      'En 2026, un ingeniero de software ya no se limita a escribir código. Su desempeño profesional puede moverse entre diseño, construcción, operación, calidad, seguridad, datos, plataforma y liderazgo técnico.',
      'Esto ocurre porque el software moderno es más amplio: incluye productos digitales, servicios distribuidos, plataformas cloud, automatización, datos y sistemas asistidos por IA.',
      'Por eso, hablar de roles no significa hablar de cargos cerrados, sino de funciones de responsabilidad que un profesional puede asumir según el contexto de la organización.'
    ],
    bullets: [
      '**Desarrollador o software engineer**: implementa soluciones, mantiene código y colabora en decisiones técnicas.',
      '**Arquitecto de software**: define estructura, integraciones, calidad y decisiones de diseño de alto impacto.',
      '**Ingeniero QA o de pruebas**: asegura calidad mediante pruebas, automatización y validación del comportamiento.',
      '**DevOps, SRE o ingeniero de plataforma**: automatiza despliegues, operación, confiabilidad e infraestructura.',
      '**Ingeniero de seguridad**: protege aplicaciones, datos, identidades y flujo seguro del ciclo de vida.',
      '**Ingeniero de datos, ML o IA aplicada**: construye pipelines, modelos y soluciones basadas en datos.',
      '**Product engineer, líder técnico o engineering manager**: conecta tecnología con producto, estrategia, equipo y entrega de valor.'
    ],
    summaryLine:
      'El ingeniero de software en 2026 puede desempeñarse en múltiples roles, pero todos comparten una base común de diseño, calidad, operación y evolución del software.',
    reflectionQuestion:
      '¿Qué rol profesional te atrae más hoy y qué capacidades necesitarías desarrollar para desempeñarlo bien?',
    practicalNote: {
      title: 'Ejemplo práctico',
      description:
        'En una empresa tecnológica, una misma persona puede empezar como desarrollador, luego asumir funciones de arquitectura, automatización, calidad o liderazgo técnico según el crecimiento del producto y del equipo.',
      reference: 'Escenario común en equipos modernos de ingeniería de software.'
    }
  }
];
