import { SlideSection } from '../../models/course.models';

export const TOPIC_THREE_SLIDES: SlideSection[] = [
  {
    label: 'Módulo 1',
    eyebrow: 'Contexto',
    icon: 'layers',
    title: 'El paradigma del sistema sociotécnico',
    objective:
      'Comprender que el software debe analizarse como parte de un ecosistema donde interactúan tecnología, personas, procesos y regulación.',
    narrative: [
      '**Definición conceptual:** Un sistema sociotécnico es un ecosistema donde convergen elementos de **hardware**, **software**, **personas**, **procesos** y **regulaciones institucionales**. La teoría de sistemas modernos establece que el éxito de un software no se mide por su compilación exitosa, sino por su armonía con el entorno humano que lo rodea.',
      '**Explicación teórica (Sociología académica y pedagogía):** Históricamente, la enseñanza de la programación sufre de **determinismo tecnológico**: la creencia de que, si el código es eficiente, el problema está resuelto. La sociología académica moderna, junto con publicaciones recientes en **IEEE Software** sobre ética y transformación digital, promueve el **constructivismo social de la tecnología**. Esto significa que el software y la sociedad se moldean mutuamente.',
      '**Implicación formativa:** Cuando los jóvenes universitarios comienzan a programar, ven el software como un ente aislado. Deben comprender que introducir un nuevo sistema en una organización altera el equilibrio de poder, cambia las rutinas diarias de los trabajadores y puede generar resistencia psicológica.',
      '**Ejemplo práctico:** Imagina que tus estudiantes desarrollan una plataforma para la gestión de exámenes de Estado, similares a las pruebas de la CNSC o el ICFES.',
      '**Visión puramente técnica:** Un servidor en la nube con un backend que procesa archivos XML en milisegundos usando un entorno de ejecución rápido como **Bun**, conectado a una base de datos.',
      '**Visión sociotécnica:** Entender que el sistema será operado por profesores de zonas rurales con mala conexión a internet, lo cual introduce una restricción de infraestructura; que los estudiantes estarán bajo altos niveles de ansiedad, lo cual afecta la psicología del usuario; y que existen estrictas leyes de protección de datos de menores, lo cual incorpora regulación gubernamental. El software falla si no contempla este ecosistema, por muy limpio que esté el código.'
    ],
    bullets: [
      '**Hardware, software, personas, procesos y regulación** forman un mismo sistema de valor.',
      '**Determinismo tecnológico** reduce el problema a eficiencia del código e ignora el contexto humano.',
      '**Constructivismo social de la tecnología** explica que el software transforma la organización y también es transformado por ella.',
      'Un sistema técnicamente correcto puede fracasar si desconoce infraestructura, emociones del usuario y obligaciones legales.'
    ],
    summaryLine:
      'El software no vive aislado: funciona dentro de un sistema sociotécnico que condiciona su adopción, su valor y su estabilidad.',
    reflectionQuestion:
      '¿Qué cambia en el diseño de un sistema cuando se consideran las condiciones reales de las personas que lo usarán?',
    practicalNote: {
      title: 'Aplicación del concepto',
      description:
        'Una plataforma para gestión de exámenes puede estar bien construida técnicamente y aun así fallar si no contempla docentes en zonas rurales, estudiantes bajo presión y regulación estricta sobre datos de menores.',
      reference: 'Caso representativo de análisis sociotécnico aplicado a entornos educativos.'
    }
  },
  {
    label: 'Módulo 2',
    eyebrow: 'Stakeholders',
    icon: 'team',
    title: 'La sociología de los stakeholders',
    objective:
      'Explicar quiénes son las partes interesadas y por qué comprender sus tensiones es esencial para definir correctamente el sistema.',
    narrative: [
      '**Definición conceptual:** Un stakeholder, o parte interesada, es cualquier individuo, grupo u organización que puede afectar, ser afectado por, o percibir que es afectado por el desarrollo o la operación del software, con base en el estándar **ISO/IEC/IEEE 29148**.',
      '**Explicación teórica (Psicología y dinámicas de poder):** En la ingeniería de requisitos pura, a menudo se asume que el cliente sabe lo que quiere. La psicología muestra lo contrario: existe el **conocimiento tácito**, es decir, los usuarios saben hacer su trabajo, pero no saben explicar cómo lo hacen paso a paso. Además, la sociología de las organizaciones enseña a mapear el **poder** y el **interés**.',
      '**Implicación profesional:** Los desarrolladores deben actuar como etnógrafos. Deben lidiar con la **disonancia cognitiva** de los stakeholders, como ocurre cuando gerentes que piden automatización total conviven con empleados que temen ser reemplazados por inteligencia artificial. La ingeniería de software moderna en 2026 exige **empatía estructurada**: no se trata solo de escuchar al cliente, sino de decodificar sus miedos, sus metas y sus contradicciones.',
      '**Ejemplo práctico:** En la creación de un simulador transaccional concurrente, por ejemplo un sistema de apuestas con múltiples hilos de ejecución:',
      '**Patrocinador (El dueño):** Quiere que el sistema maximice las transacciones por segundo para aumentar la rentabilidad.',
      '**Usuario final (El cajero):** Quiere que la interfaz sea a prueba de errores porque, si se equivoca, le descuentan dinero de su salario.',
      '**Auditor (Regulador):** Exige que cada hilo de ejecución deje un rastro criptográfico inmutable.',
      '**Conclusión operativa:** El ingeniero debe conciliar estas fuerzas sociológicas, que a menudo entran en conflicto, antes de escribir la primera línea de código.'
    ],
    bullets: [
      '**Conocimiento tácito**: el usuario domina su trabajo, pero no siempre sabe verbalizarlo con precisión técnica.',
      '**Poder e interés**: cada stakeholder influye de manera distinta en el sistema y en sus prioridades.',
      '**Empatía estructurada**: comprender contradicciones humanas es parte del análisis riguroso de requisitos.',
      'La conciliación entre negocio, operación y regulación debe ocurrir antes del diseño detallado y de la codificación.'
    ],
    summaryLine:
      'Los stakeholders no solo piden funciones: expresan intereses, riesgos y relaciones de poder que deben convertirse en requisitos claros.',
    reflectionQuestion:
      '¿Qué problema aparece cuando el equipo solo escucha al patrocinador y no al usuario final ni al regulador?',
    practicalNote: {
      title: 'Escenario de conflicto entre actores',
      description:
        'En un simulador transaccional concurrente, el dueño exige más transacciones por segundo, el cajero quiere una interfaz a prueba de errores y el auditor necesita un rastro criptográfico inmutable.',
      reference: 'Ejemplo de tensiones simultáneas entre negocio, operación y control.'
    }
  },
  {
    label: 'Módulo 3',
    eyebrow: 'Requisitos',
    icon: 'workflow',
    title: 'La naturaleza del requisito',
    objective:
      'Mostrar la transición entre deseo informal y requisito verificable, como núcleo del trabajo de análisis.',
    narrative: [
      '**Definición conceptual:** Un requisito es una condición o capacidad que debe poseer un sistema para satisfacer un contrato, un estándar o una necesidad humana, y que debe ser **verificable**. Es el puente de traducción entre el lenguaje natural, ambiguo y emocional, y el lenguaje formal, lógico y estructurado.',
      '**Explicación teórica (Ingeniería y didáctica):** El salto cognitivo más difícil para un estudiante es dejar de pensar en deseos y empezar a escribir requisitos. Un deseo es: "Quiero que la aplicación sea segura". Un requisito es: "El sistema debe bloquear la cuenta del usuario tras tres intentos fallidos de inicio de sesión en un lapso de 5 minutos".',
      '**Implicación formativa:** Desde la didáctica, se debe enseñar que el requisito es el **contrato de la verdad**. Si no se puede probar, no es un requisito de ingeniería, sino una simple opinión. Aquí entra la filosofía de la **refutabilidad**; un buen ingeniero formula requisitos de manera que no dejen margen a la libre interpretación.',
      '**Ejemplo práctico:**',
      '**El deseo del cliente (Lenguaje natural):** "Necesito que el sistema de matrículas no se caiga cuando todos los estudiantes entren al mismo tiempo".',
      '**La transición al requisito (Lenguaje de ingeniería):** "La capa del Controlador de la arquitectura debe ser capaz de procesar 5.000 peticiones concurrentes de lectura hacia el Repositorio en menos de 2 segundos sin degradación del servicio".'
    ],
    bullets: [
      '**Deseo**: expresa intención, pero no garantiza precisión ni verificabilidad.',
      '**Requisito**: traduce la intención a una condición comprobable y técnicamente evaluable.',
      '**Contrato de la verdad**: solo lo que puede probarse entra en el terreno de la ingeniería rigurosa.',
      'La refutabilidad protege al proyecto contra ambigüedad, opiniones abiertas y lecturas contradictorias.'
    ],
    summaryLine:
      'La diferencia entre hablar de deseos y hablar de requisitos define la calidad del análisis y la posibilidad real de verificar el software.',
    reflectionQuestion:
      '¿Cómo transformarías una petición ambigua del cliente en un requisito que pueda someterse a prueba?',
    practicalNote: {
      title: 'Transición ejemplificada',
      description:
        'El deseo “que el sistema de matrículas no se caiga cuando todos entren al mismo tiempo” se traduce en un requisito de concurrencia con capacidad verificable de procesamiento y tiempo de respuesta.',
      reference: 'Caso típico para enseñar el paso de lenguaje informal a criterio técnico medible.'
    }
  },
  {
    label: 'Módulo 4',
    eyebrow: 'Taxonomía',
    icon: 'orbit',
    title: 'Generalidades y clasificación de requisitos',
    objective:
      'Organizar los requisitos según su nivel de abstracción para conectar estrategia, necesidades humanas y diseño técnico.',
    narrative: [
      '**Definición conceptual:** Es la **jerarquización estructural** de las necesidades del software. Con base en los modelos de **Karl Wiegers** y las actualizaciones de la literatura ágil e **IEEE**, los requisitos no son una lista plana, sino un árbol de dependencias que va desde la estrategia de negocio hasta el diseño técnico.',
      '**Explicación teórica (Taxonomía y arquitectura):** Para que un estudiante comprenda cómo estructurar el software, por ejemplo entender por qué es útil una arquitectura **N-Capas** o aplicar principios **SOLID**, primero debe comprender la taxonomía de los requisitos. La estructura del problema dicta la estructura de la solución, en coherencia con la **Ley de Conway**.',
      '**Requisitos de negocio:** Representan el por qué. Expresan los objetivos financieros o estratégicos de la organización, por ejemplo reducir el tiempo de calificación en un 30%.',
      '**Requisitos de usuario o stakeholder:** Representan el qué desde la perspectiva humana. Se refieren a las tareas que el usuario necesita completar, por ejemplo que el profesor pueda exportar un archivo XML compatible con Moodle.',
      '**Requisitos funcionales:** Representan el qué desde la perspectiva del sistema. Describen comportamientos explícitos, cálculos y flujos de datos, por ejemplo que el sistema genere una etiqueta <question> por cada ítem evaluativo.',
      '**Requisitos no funcionales (Atributos de calidad):** Representan el cómo o qué tan bien. Aquí reside la verdadera ingeniería.',
      '**Rendimiento:** Se enfoca en tiempos de respuesta.',
      '**Seguridad:** Se enfoca en encriptación y accesos.',
      '**Mantenibilidad:** Tiene especial valor académico. Si un requisito establece que el sistema debe ser fácilmente actualizable a nuevas normativas, esto obliga al estudiante a no acoplar el código y a usar patrones como **Inyección de Dependencias**.',
      '**Sostenibilidad (Tendencia 2026):** Se enfoca en la eficiencia energética del código y en algoritmos verdes.',
      '**Reglas de negocio:** Son políticas corporativas o leyes inmutables que restringen el software, por ejemplo que la escala de calificación estatal vaya de 0 a 500 puntos.'
    ],
    bullets: [
      '**Jerarquización estructural**: los requisitos se conectan en niveles y no como una lista desordenada.',
      '**Taxonomía antes de arquitectura**: entender el problema permite estructurar correctamente la solución.',
      '**Negocio, usuario, función y calidad**: cada nivel responde a una pregunta distinta del sistema.',
      '**Mantenibilidad y sostenibilidad** ya aparecen como exigencias de diseño, no como detalles secundarios.',
      '**Reglas de negocio** limitan lo que el software puede o no puede hacer dentro de un marco institucional.'
    ],
    summaryLine:
      'La taxonomía de requisitos ordena el problema y evita diseñar soluciones técnicas desconectadas del propósito real del sistema.',
    reflectionQuestion:
      '¿Qué riesgo aparece si el equipo documenta funciones pero no distingue objetivos de negocio, atributos de calidad y reglas de negocio?',
    practicalNote: {
      title: 'Clave académica de diseño',
      description:
        'Si un requisito exige que el sistema sea fácilmente actualizable frente a nuevas normativas, el diseño no puede quedar fuertemente acoplado; eso obliga a modularidad, abstracciones y dependencias bien gestionadas.',
      reference: 'Relación directa entre taxonomía de requisitos y decisiones de arquitectura desacoplada.'
    }
  },
  {
    label: 'Módulo 5',
    eyebrow: '2026',
    icon: 'spark',
    title: 'Enfoque 2026 en requisitos',
    objective:
      'Sintetizar las tendencias que redefinen el análisis de requisitos en el contexto contemporáneo.',
    narrative: [
      '**Hiper-personalización (El software que muta):**',
      '**En simple:** Antes, diseñábamos una talla única para todos. Ahora, gracias a la **Inteligencia Artificial**, el software adapta sus funciones y su interfaz según quién lo esté usando y en qué momento.',
      '**El ejemplo en clase:** Imagina una plataforma educativa. Si la usa un experto, el sistema le muestra atajos de teclado y paneles complejos; si la usa un novato, la IA oculta la complejidad y le muestra un tutorial paso a paso. El requisito ya no es rígido, como "la pantalla tendrá 3 botones", sino adaptable, como "el sistema ajustará la carga cognitiva de la interfaz según el nivel de experiencia del usuario".',
      '**Ética y sostenibilidad (Ingeniería con consciencia):**',
      '**En simple:** Ya no basta con que el código compile y funcione rápido. Ahora debemos garantizar que no discrimine a nadie y que cuide el medio ambiente. Es pasar del qué hace al qué impacto tiene.',
      '**El ejemplo en clase:** Si se diseña un algoritmo para precalificar simulacros de pruebas tipo ICFES o CNSC, un requisito ético innegociable es asegurar que el modelo no tenga sesgos que penalicen a estudiantes de ciertas regiones por su vocabulario local.',
      '**Sostenibilidad (Green Software):** Optar por arquitecturas o entornos de ejecución eficientes, por ejemplo justificar el uso de **Bun** por su menor sobrecarga frente a otras alternativas, no responde solo a la velocidad. También se convierte en un requisito explícito para reducir ciclos de CPU y, por ende, disminuir el consumo eléctrico y la huella de carbono de los servidores en la nube.',
      '**Continuous Discovery (El producto vivo):**',
      '**En simple:** La idea de que el software se termina y se entrega desapareció. En lugar de hacer entrevistas iniciales eternas, se lanza una versión básica y se observa cómo la usa la gente para saber qué construir después.',
      '**El ejemplo en clase:** En lugar de preguntarle al usuario qué funciones quiere en el futuro, el ingeniero implanta **telemetría**, es decir, sensores de datos en el código. Si los datos muestran que el 90% de los usuarios ignora una función, o que la aplicación se vuelve lenta los viernes a las 5 PM, esa información automática dicta los nuevos requisitos. Los datos hablan más fuerte que las entrevistas.',
      '**Co-creación con IA (El analista acompañado):**',
      '**En simple:** El ingeniero ya no se sienta solo frente a una página en blanco a adivinar qué podría salir mal. Usa la inteligencia artificial como un compañero de debate o como sparring.',
      '**El ejemplo en clase:** Si un estudiante está levantando los requisitos para un sistema complejo de concurrencia, como un simulador de hilos en Java, no confía solo en su imaginación. Le dice a un modelo de lenguaje: "Actúa como un auditor estricto y dime 5 escenarios extremos, edge cases, donde mi sistema de persistencia de datos podría fallar". La IA le ayuda a descubrir requisitos de seguridad o rendimiento que el estudiante habría pasado por alto.'
    ],
    bullets: [
      '**Hiper-personalización** convierte los requisitos en reglas adaptativas según contexto y experiencia del usuario.',
      '**Ética** obliga a prevenir sesgos y efectos discriminatorios en algoritmos y decisiones automatizadas.',
      '**Sostenibilidad** lleva la eficiencia energética y la huella de carbono al terreno explícito de los requisitos.',
      '**Continuous discovery** reemplaza supuestos estáticos por aprendizaje continuo basado en telemetría y uso real.',
      '**Co-creación con IA** fortalece el análisis al revelar escenarios extremos, riesgos y restricciones que pueden pasar inadvertidos.'
    ],
    summaryLine:
      'En 2026, analizar requisitos significa diseñar para adaptación, responsabilidad, aprendizaje continuo y apoyo inteligente en la toma de decisiones.',
    reflectionQuestion:
      '¿Cuál de estas tendencias cambia más la forma clásica de levantar requisitos y por qué?',
    practicalNote: {
      title: 'Aplicación didáctica',
      description:
        'En una plataforma educativa, el sistema puede ajustar la carga cognitiva según experiencia; usar telemetría para descubrir fricciones; y apoyarse en IA para explorar escenarios extremos que el analista no detectó a primera vista.',
      reference: 'Síntesis de prácticas modernas de análisis adaptativo, responsable y asistido.'
    },
    callout:
      'El análisis de requisitos en 2026 ya no termina con una entrevista inicial: continúa con observación, adaptación y validación permanente.'
  }
];
