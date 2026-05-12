import { SlideSection } from '../../models/course.models';

export const TOPIC_TWO_SLIDES: SlideSection[] = [
  {
    label: 'Módulo 1',
    eyebrow: 'Principios 2026',
    icon: 'layers',
    title: 'Principios generales de la ingeniería de software al 2026',
    objective:
      'Comprender los principios que orientan la construcción de software útil, mantenible y confiable en el contexto actual.',
    narrative: [
      'A partir de la visión de autores como **Pressman**, **Sommerville**, **Grady Booch**, **Martin Fowler**, **Robert C. Martin** y **Mary Poppendieck**, puede consolidarse una idea central: la ingeniería de software moderna no consiste en producir más código, sino en construir sistemas que entreguen valor, puedan cambiar y mantengan calidad durante su vida útil.',
      '**1. Entender el problema antes de diseñar la solución**: Pressman y Sommerville insisten en que el software nace de una necesidad real. Si el equipo no comprende usuarios, contexto, restricciones y objetivos, puede construir técnicamente bien algo que no resuelve el problema correcto.',
      '**2. Diseñar para el cambio**: Booch y Fowler resaltan que el software útil cambia constantemente. Por eso se buscan arquitecturas simples, modulares y evolutivas, capaces de absorber nuevos requisitos sin destruir lo ya construido.',
      '**3. Mantener simplicidad intencional**: Robert C. Martin y Fowler defienden que la claridad del diseño y del código reduce errores, facilita mantenimiento y mejora la colaboración. La solución más valiosa no siempre es la más compleja, sino la que resuelve bien con la menor complejidad necesaria.',
      '**4. Construir calidad desde el inicio**: la calidad no debe aparecer solo al final con pruebas manuales. Debe incorporarse en requisitos, arquitectura, código, revisiones, pruebas automatizadas, seguridad, observabilidad y despliegue.',
      '**5. Trabajar de forma iterativa y con retroalimentación**: la visión ágil y lean, representada por autores como Mary Poppendieck, propone aprender rápido, entregar incrementos pequeños, medir resultados y corregir con base en evidencia.',
      '**6. Automatizar lo repetible y medir lo importante**: integración continua, pruebas automatizadas, análisis estático, despliegue automatizado y monitoreo reducen errores humanos. Las métricas ayudan a tomar decisiones sobre defectos, rendimiento, disponibilidad y deuda técnica.',
      '**7. Asumir responsabilidad sociotécnica**: en 2026, el software afecta personas, organizaciones, datos, infraestructura y medio ambiente. Por eso las decisiones deben considerar seguridad, privacidad, accesibilidad, sostenibilidad, operación cloud e impacto del uso de IA.'
    ],
    bullets: [
      '**Principio de valor**: primero se valida qué problema se resuelve y para quién; el código solo tiene sentido si produce valor real.',
      '**Principio de cambio**: todo sistema vivo cambia; por eso la arquitectura debe favorecer modularidad, bajo acoplamiento y evolución gradual.',
      '**Principio de simplicidad**: una solución clara, pequeña y comprensible suele ser más mantenible que una solución sofisticada pero frágil.',
      '**Principio de calidad incorporada**: probar, revisar, asegurar y observar el sistema es parte del desarrollo, no una fase decorativa al final.',
      '**Principio de evidencia**: las decisiones deben apoyarse en pruebas, métricas, retroalimentación de usuarios y comportamiento real en producción.',
      '**Principio de responsabilidad**: el ingeniero responde por seguridad, privacidad, sostenibilidad, accesibilidad y uso correcto de herramientas como IA.'
    ],
    summaryLine:
      'Los principios de ingeniería permiten pasar de escribir código a construir sistemas sostenibles, verificables y preparados para cambiar.',
    reflectionQuestion:
      '¿Qué principio evitaría más problemas en un proyecto donde el equipo cambia requisitos con frecuencia?',
    practicalNote: {
      title: 'Ejemplo práctico',
      description:
        'Un equipo que desarrolla una app de reservas aplica modularidad separando pagos, autenticación, disponibilidad y notificaciones. Así puede modificar un módulo sin romper todo el producto.',
      reference: 'Escenario común en productos web y móviles.'
    }
  },
  {
    label: 'Módulo 2',
    eyebrow: 'Desafíos',
    icon: 'orbit',
    title: 'Desafíos actuales de la ingeniería de software',
    objective:
      'Identificar los principales retos que enfrentan los equipos al construir y operar software contemporáneo.',
    narrative: [
      'Los desafíos actuales no se limitan a escribir más código. La ingeniería de software enfrenta retos distribuidos por áreas: requisitos, arquitectura, construcción, pruebas, operación, seguridad, datos, gestión, experiencia de usuario e inteligencia artificial.',
      '**1. Requisitos y producto**: el desafío es entender necesidades cambiantes, priorizar valor real y evitar construir funcionalidades que no resuelven problemas importantes. Es un reto de **alineación**, **comunicación** y **validación temprana**.',
      '**2. Arquitectura y diseño**: el desafío es manejar sistemas distribuidos, servicios cloud, integraciones, APIs, eventos y dependencias externas. Es un reto de **complejidad técnica**, **escalabilidad**, **resiliencia** y **evolución controlada**.',
      '**3. Construcción y mantenimiento**: el desafío es producir código claro sin aumentar deuda técnica. Es un reto de **mantenibilidad**, **estandarización**, **legibilidad**, **refactorización** y control del crecimiento del sistema.',
      '**4. Pruebas y aseguramiento de calidad**: el desafío es validar rápido sin perder profundidad. Es un reto de **automatización**, **cobertura inteligente**, **pruebas de regresión**, **datos de prueba** y detección temprana de defectos.',
      '**5. DevOps, operación y confiabilidad**: el desafío es desplegar con frecuencia y mantener sistemas disponibles. Es un reto de **CI/CD**, **observabilidad**, **monitoreo**, **recuperación ante fallos**, **rendimiento** y continuidad del servicio.',
      '**6. Seguridad y privacidad**: el desafío es proteger aplicaciones, identidades, datos y cadenas de suministro de software. Es un reto de **ciberseguridad**, **cumplimiento**, **gestión de vulnerabilidades**, **control de acceso** y protección de información sensible.',
      '**7. Datos e inteligencia artificial**: el desafío es trabajar con datos confiables, modelos cambiantes y automatización asistida. Es un reto de **calidad de datos**, **sesgos**, **trazabilidad**, **explicabilidad**, **data drift** y validación humana.',
      '**8. Gestión de equipos y proceso**: el desafío es coordinar personas, tiempos, herramientas y decisiones bajo incertidumbre. Es un reto de **colaboración**, **planificación adaptativa**, **gestión de deuda técnica** y equilibrio entre velocidad y calidad.',
      '**9. Experiencia de usuario, accesibilidad y sostenibilidad**: el desafío es construir software usable, inclusivo y eficiente. Es un reto de **usabilidad**, **accesibilidad**, **consumo responsable de recursos** e impacto social y ambiental.'
    ],
    bullets: [
      '**Tipo técnico**: complejidad arquitectónica, dependencias externas, escalabilidad, rendimiento y resiliencia.',
      '**Tipo de calidad**: mantenibilidad, pruebas, confiabilidad, seguridad, usabilidad y disponibilidad.',
      '**Tipo organizacional**: coordinación de equipos, comunicación con negocio, priorización y gestión de deuda técnica.',
      '**Tipo operativo**: despliegues frecuentes, monitoreo, incidentes, recuperación y continuidad del servicio.',
      '**Tipo ético y social**: privacidad, accesibilidad, sostenibilidad, sesgos en IA y responsabilidad sobre impactos reales.',
      '**Tipo estratégico**: decidir qué construir, qué no construir, cuándo modernizar y cómo equilibrar velocidad con calidad.'
    ],
    summaryLine:
      'El reto moderno no es solo construir software, sino sostener su calidad mientras cambia el entorno técnico, humano y de negocio.',
    reflectionQuestion:
      '¿Qué riesgo sería más grave para una empresa: entregar tarde o entregar rápido con baja calidad? ¿Por qué?',
    practicalNote: {
      title: 'Ejemplo práctico',
      description:
        'Una tienda en línea puede perder ventas si una API de pagos falla, si una dependencia trae una vulnerabilidad o si una entrega rápida introduce errores en el carrito de compras.',
      reference: 'Caso típico en sistemas transaccionales.'
    }
  },
  {
    label: 'Módulo 3',
    eyebrow: 'Atributos',
    icon: 'spark',
    title: 'Atributos de calidad y decisiones de ingeniería',
    objective:
      'Relacionar atributos de calidad con decisiones técnicas concretas de arquitectura, proceso y operación.',
    narrative: [
      'Los **atributos de calidad** describen qué tan bien se comporta un sistema más allá de cumplir funciones. Incluyen rendimiento, seguridad, mantenibilidad, usabilidad, confiabilidad, escalabilidad y disponibilidad.',
      'Cada atributo afecta decisiones de ingeniería. Si se prioriza seguridad, se diseñan controles de acceso y cifrado; si se prioriza rendimiento, se optimizan consultas, cachés e infraestructura; si se prioriza mantenibilidad, se cuida arquitectura, pruebas y claridad del código.',
      'La clave es reconocer que no todos los atributos pueden maximizarse al mismo tiempo. La ingeniería consiste en decidir compensaciones razonables según el contexto del producto.'
    ],
    bullets: [
      '**Rendimiento**: influye en algoritmos, consultas, caché, infraestructura y uso eficiente de recursos.',
      '**Seguridad**: exige autenticación, autorización, cifrado, validación de entradas y gestión de vulnerabilidades.',
      '**Mantenibilidad**: requiere bajo acoplamiento, pruebas automatizadas, documentación útil y diseño comprensible.',
      '**Disponibilidad y resiliencia**: impulsan redundancia, monitoreo, recuperación y tolerancia a fallos.',
      '**Usabilidad**: condiciona interfaz, accesibilidad, flujos de interacción y reducción de fricción para el usuario.'
    ],
    summaryLine:
      'La calidad no se agrega al final; se diseña desde las decisiones técnicas que sostienen el comportamiento del sistema.',
    reflectionQuestion:
      '¿Qué atributo de calidad priorizarías en una aplicación bancaria y cuál en una red social? Justifica la diferencia.',
    practicalNote: {
      title: 'Cómo se decide',
      description:
        'En salud digital, la seguridad y disponibilidad pesan más que una animación visual. En una app de entretenimiento, la experiencia, latencia y escalabilidad pueden dominar las decisiones.',
      reference: 'Comparación útil para discutir trade-offs de calidad.'
    }
  },
  {
    label: 'Módulo 4',
    eyebrow: 'IA asistiva',
    icon: 'brain',
    title: 'El rol de la inteligencia artificial: asistencia, no sustitución',
    objective:
      'Analizar cómo la IA apoya la ingeniería de software sin reemplazar la responsabilidad técnica y profesional del ingeniero.',
    narrative: [
      'La inteligencia artificial ya participa en actividades de ingeniería: sugiere código, explica errores, genera pruebas, revisa documentación, ayuda a explorar soluciones y acelera tareas repetitivas.',
      'Sin embargo, su rol debe entenderse como **asistencia**, no como sustitución. La IA no conoce por sí sola el contexto completo del negocio, las restricciones legales, los riesgos de seguridad ni las consecuencias humanas de una decisión técnica.',
      'El ingeniero sigue siendo responsable de validar, probar, razonar, documentar y decidir. Usar IA con criterio significa aumentar productividad sin delegar juicio profesional.'
    ],
    bullets: [
      '**Asistencia en codificación**: generación de borradores, refactorización, explicación de errores y apoyo en pruebas.',
      '**Riesgo de confianza excesiva**: código incorrecto, inseguro, desactualizado o no alineado con el dominio.',
      '**Responsabilidad humana**: revisar, probar, justificar decisiones y proteger datos sensibles.',
      '**Uso ético**: cuidar privacidad, propiedad intelectual, sesgos y trazabilidad del trabajo generado.',
      '**Mejor práctica**: tratar la IA como copiloto técnico, no como autoridad final.'
    ],
    summaryLine:
      'La IA acelera el trabajo de ingeniería, pero la calidad depende del criterio humano que valida, contextualiza y responde por el resultado.',
    reflectionQuestion:
      '¿Qué tareas de un proyecto sí delegarías parcialmente a una IA y cuáles no deberías delegar por responsabilidad profesional?',
    practicalNote: {
      title: 'Ejemplo práctico',
      description:
        'Un desarrollador puede pedir a una IA casos de prueba para una función, pero debe revisar entradas límite, reglas del negocio, seguridad y resultados antes de integrar el cambio.',
      reference: 'Práctica recomendable en flujos de desarrollo asistidos por IA.'
    }
  },
  {
    label: 'Módulo 5',
    eyebrow: 'Herramientas',
    icon: 'workflow',
    title: 'Herramientas del proceso de software',
    objective:
      'Reconocer herramientas modernas que agilizan desarrollo, colaboración, automatización y entrega de software.',
    narrative: [
      'Las herramientas modernas agilizan el desarrollo, la colaboración y la automatización de tareas, mejorando la calidad y la velocidad de entrega.',
      'No reemplazan el proceso ni el criterio técnico, pero permiten ejecutar mejores prácticas con menor fricción: versionar cambios, revisar código, automatizar pruebas, desplegar y operar sistemas en la nube.',
      'Elegir herramientas adecuadas también es una decisión de ingeniería porque afecta productividad, trazabilidad, seguridad, colaboración y capacidad de recuperación ante errores.'
    ],
    bullets: [
      '**Sistemas de versiones**: Git, GitHub y GitLab permiten trabajar en equipo, controlar cambios y revisar historial. Ejemplo: Git facilita colaboración y recuperación de versiones.',
      '**Editores e IDEs**: VSCode y WebStorm integran navegación, depuración, análisis y extensiones. Ejemplo: WebStorm facilita desarrollo JavaScript con herramientas integradas.',
      '**Automatización**: Jenkins y GitHub Actions ejecutan pruebas, análisis y despliegues automáticos. Ejemplo: Jenkins puede correr pruebas y publicar una versión sin intervención manual.',
      '**Plataformas cloud**: AWS y Azure ofrecen infraestructura, bases de datos, despliegue y alta disponibilidad. Ejemplo: Azure aloja aplicaciones empresariales con escalabilidad y continuidad.',
      '**Gestión y observabilidad**: tableros, logs, métricas y alertas ayudan a seguir trabajo, detectar fallos y tomar decisiones operativas.'
    ],
    summaryLine:
      'Las herramientas del proceso convierten buenas prácticas en trabajo repetible, colaborativo y medible.',
    reflectionQuestion:
      '¿Qué herramienta tendría mayor impacto inmediato en un equipo que todavía comparte archivos manualmente y no automatiza pruebas?',
    practicalNote: {
      title: 'Ruta mínima recomendada',
      description:
        'Un equipo pequeño puede iniciar con Git y GitHub para versionar, WebStorm o VSCode para desarrollar, GitHub Actions para probar automáticamente y Azure o AWS para desplegar con disponibilidad.',
      reference: 'Stack base para introducir prácticas modernas de ingeniería.'
    },
    callout:
      'La herramienta correcta no compensa un mal proceso, pero un buen proceso sin herramientas termina siendo lento, frágil y difícil de repetir.'
  }
];
