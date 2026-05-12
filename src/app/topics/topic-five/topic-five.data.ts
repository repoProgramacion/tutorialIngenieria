export type TopicFiveExample = {
  title: string;
  situation: string;
  analysis: string;
  result: string;
};

export type TopicFiveModule = {
  label: string;
  eyebrow: string;
  title: string;
  objective: string;
  paragraphs: string[];
  checklist?: string[];
  examples?: TopicFiveExample[];
  prompt?: string;
  note?: string;
  closing: string;
};

export type TopicFiveWorkshopStep = {
  step: string;
  action: string;
  example: string;
};

export type TopicFiveChecklistItem = {
  criterion: string;
  question: string;
};

export const TOPIC_FIVE_MODULES: TopicFiveModule[] = [
  {
    label: 'Módulo 1',
    eyebrow: 'Panorama',
    title: 'Análisis de requisitos: de la **visión clásica** al **enfoque 2026**',
    objective:
      'Entender qué se conserva del **análisis clásico** y qué cambió en la **práctica moderna** según la literatura base de **ingeniería de requisitos**.',
    paragraphs: [
      'La **visión clásica**, asociada a autores como Karl Wiegers e Ian Sommerville, presenta el **análisis de requisitos** como la actividad donde se limpian, negocian, clasifican y refinan los hallazgos de la **elicitación** hasta producir una **especificación clara** y útil para **diseño, construcción y pruebas**.',
      'Ese núcleo sigue vigente en 2026: todavía hay que **detectar conflictos, organizar requisitos, asignar prioridad y verificar calidad**. Lo que cambió es el medio de trabajo. El análisis ya no ocurre solo sobre entrevistas transcritas y documentos estáticos; ahora también se apoya en **telemetría, prototipos navegables, repositorios colaborativos** y **asistencia de IA**.',
      'Desde el estándar **ISO/IEC/IEEE 29148**, el valor del análisis no está en producir texto por producirlo, sino en obtener requisitos **necesarios, claros, consistentes, verificables y trazables**. En términos prácticos, el analista traduce **intención humana** en **decisiones ingenieriles defendibles**.',
      'Por eso, en un curso moderno no conviene enseñar el análisis como una **fase burocrática**. Debe enseñarse como un **proceso iterativo** de **reducción de ambigüedad**, **negociación de restricciones** y **preparación de evidencia** para desarrollo y prueba.'
    ],
    checklist: [
      'Recibir **insumos de la elicitación**: entrevistas, observación, normativa, sistemas legados y feedback.',
      'Detectar **contradicciones, vacíos y términos vagos**.',
      'Reexpresar necesidades en **requisitos verificables**.',
      'Conectar cada requisito con **valor de negocio, riesgo y prueba futura**.',
      'Mantener el análisis vivo mientras el producto evoluciona.'
    ],
    examples: [
      {
        title: '**Ejemplo inicial**',
        situation:
          'Un cliente dice: "Quiero que el sistema de pedidos sea rápido, fácil y moderno".',
        analysis:
          'Eso todavía no sirve para construir. El análisis debe convertir "**rápido**" en **tiempo de respuesta**, "**fácil**" en **criterios de usabilidad** y "**moderno**" en algo observable o descartarlo por ambiguo.',
        result:
          'Resultado analizado: "El sistema debe mostrar el resumen del pedido en menos de **2 segundos** para el **95% de las consultas** y permitir confirmar una compra en máximo **3 pasos**".'
      }
    ],
    closing:
      'Analizar requisitos no es redactar bonito: es **reducir incertidumbre** hasta que el equipo pueda **diseñar, programar y probar sin adivinar**.'
  },
  {
    label: 'Módulo 2',
    eyebrow: 'Paso A',
    title: 'Conciliación y **resolución de conflictos**',
    objective:
      'Aprender a **negociar requisitos opuestos** entre **stakeholders** usando criterios de **valor, costo, riesgo** y **trade-offs explícitos**.',
    paragraphs: [
      'Sommerville insiste en que cuando múltiples **stakeholders** participan, los conflictos son inevitables. El análisis no puede fingir que todos quieren lo mismo; debe hacer visibles las **tensiones** y llevarlas a **decisión**.',
      'Aquí el analista actúa como **mediador técnico**. No responde con un "sí" automático ni con un "no se puede" vacío. Lo correcto es presentar **alternativas** con consecuencias medibles en **rendimiento, costo, complejidad, seguridad o tiempo**.',
      'La lógica de negociación **win-win** de Barry Boehm sigue siendo útil: identificar qué necesita ganar cada actor, cuáles son los **puntos no negociables**, qué opciones existen y qué acuerdo deja satisfechos los **intereses críticos**.',
      'En 2026 esto mejora con **prototipos, simulaciones y datos**. La discusión deja de ser puramente opinativa cuando el equipo puede mostrar que una pantalla única tarda **8 segundos** en cargar, mientras una secuencia de **3 pasos** responde en menos de **1 segundo**.'
    ],
    checklist: [
      'Identificar qué **stakeholder** pide cada requisito.',
      'Distinguir **conflicto real** de **malentendido semántico**.',
      'Cuantificar el **trade-off**: tiempo, costo, riesgo, seguridad, desempeño o cumplimiento legal.',
      'Proponer **opciones comparables**, no respuestas absolutas.',
      'Registrar el **acuerdo** y el **requisito resultante**.'
    ],
    examples: [
      {
        title: '**Caso ventas vs. DBA**',
        situation:
          'Ventas pide una sola pantalla con toda la información. El DBA pide dividir el proceso en varios pasos para evitar carga pesada.',
        analysis:
          'El conflicto no se resuelve por autoridad sino por **evidencia**. Se modelan las dos opciones, se mide **tiempo de carga** y se explica impacto en **experiencia y operación**.',
        result:
          'Requisito negociado: "El sistema mostrará un resumen ejecutivo en la pantalla inicial en menos de **1 segundo** y cargará el detalle completo bajo demanda, por secciones".'
      },
      {
        title: '**Caso seguridad vs. usabilidad**',
        situation:
          'El área de seguridad exige autenticación multifactor en cada acceso. Operaciones considera que eso frena el trabajo diario.',
        analysis:
          'El analista segmenta por **riesgo** y **contexto de uso**, en lugar de aplicar una regla uniforme.',
        result:
          'Requisito negociado: "El sistema solicitará MFA al iniciar sesión desde dispositivos nuevos, accesos remotos o acciones críticas; no en cada consulta interna de bajo riesgo".'
      }
    ],
    closing:
      'Un conflicto bien analizado se convierte en **requisito negociado**; un conflicto ignorado termina como **defecto, retraso o rechazo del sistema**.'
  },
  {
    label: 'Módulo 3',
    eyebrow: 'Paso B',
    title: 'Clasificación y **taxonomía del requisito**',
    objective:
      'Ordenar los requisitos en **categorías útiles** para **diseño, validación** y **gestión del alcance**.',
    paragraphs: [
      'Después de negociar, el siguiente trabajo es **ordenar**. Un conjunto de requisitos sin clasificación obliga al equipo a mezclar **comportamiento, calidad, reglas externas** y **limitaciones de proyecto** como si fueran lo mismo.',
      'La taxonomía mínima que debe dominar un estudiante distingue **requisitos funcionales, no funcionales y restricciones**. Esta separación es fundamental porque cada tipo de requisito impacta **decisiones técnicas diferentes**.',
      'Los **requisitos funcionales** expresan lo que el sistema debe hacer: registrar ventas, calcular descuentos, validar cédulas, emitir reportes. Los **no funcionales** describen cómo debe comportarse: tiempo de respuesta, seguridad, disponibilidad, accesibilidad, escalabilidad. Las **restricciones** delimitan el espacio de solución: presupuesto, plataforma, norma legal, arquitectura impuesta o fecha de salida.',
      'Clasificar bien no es actividad cosmética. Ayuda a **detectar omisiones**. Un equipo que solo documenta funciones suele olvidar **rendimiento, privacidad, auditoría, trazabilidad** o **restricciones regulatorias**.'
    ],
    checklist: [
      'Separar **comportamiento del sistema** de **atributos de calidad**.',
      'Aislar **restricciones externas** que no son negociables.',
      'Asignar **identificadores únicos por tipo**: por ejemplo RF, RNF y RES.',
      'Revisar si la clasificación deja huecos en **seguridad, rendimiento, legalidad o mantenimiento**.'
    ],
    examples: [
      {
        title: '**Sistema de pagos**',
        situation:
          'Se recibe el enunciado: "El sistema procesa pagos seguros desde celular".',
        analysis:
          'La frase mezcla **función y calidad**. Se descompone para volverla útil.',
        result:
          '**RF-01**: El sistema debe permitir pagar pedidos con tarjeta y billetera digital. **RNF-03**: El pago debe confirmarse en menos de **3 segundos** en el **95% de las transacciones**. **RES-02**: La app debe funcionar en **Android 10 o superior**.'
      }
    ],
    closing:
      'Clasificar requisitos es darle **estructura al problema** antes de imponerle estructura a la solución.'
  },
  {
    label: 'Módulo 4',
    eyebrow: 'Paso C',
    title: 'Priorización con MoSCoW',
    objective:
      'Tomar **decisiones de alcance** usando **prioridad explícita** y no intuición dispersa del equipo.',
    paragraphs: [
      'Todo proyecto tiene restricciones de **tiempo, presupuesto y capacidad**. Por eso el análisis también prioriza. Si todo se marca como urgente, en realidad nada está priorizado.',
      'La técnica **MoSCoW** organiza el alcance en **Must have, Should have, Could have y Won’t have**. Su valor no está en la etiqueta sino en forzar conversación seria sobre qué hace viable la versión actual.',
      '**Must have** significa que sin ese requisito el producto no cumple su propósito esencial o incumple una obligación crítica. **Should have** es importante pero admite una solución temporal. **Could have** es deseable si hay capacidad. **Won’t have** deja constancia de que algo fue considerado y se pospone conscientemente.',
      'La priorización madura debe mirar **impacto de negocio, riesgo, dependencia técnica, costo de implementación** y **valor para el usuario**. En equipos modernos, esta decisión suele combinar **juicio experto** con **datos de uso** y restricciones regulatorias.'
    ],
    checklist: [
      'Definir primero el **objetivo mínimo de la versión**.',
      'Clasificar cada requisito con **criterio de negocio y riesgo**.',
      'Revisar dependencias: un **Could have** no puede bloquear un **Must have**.',
      'Registrar por qué algo quedó fuera para evitar **discusiones circulares**.'
    ],
    examples: [
      {
        title: '**MVP de tienda virtual**',
        situation:
          'El equipo tiene 6 semanas para liberar una primera versión.',
        analysis:
          'Se prioriza por **capacidad operativa** y **valor inmediato**.',
        result:
          '**Must**: registro, catálogo, carrito, pago y confirmación. **Should**: historial de pedidos. **Could**: recomendaciones personalizadas. **Won’t**: programa de puntos en esta versión.'
      }
    ],
    closing:
      'Priorizar bien protege la **entrega**; priorizar mal convierte el proyecto en una **promesa imposible**.'
  },
  {
    label: 'Módulo 5',
    eyebrow: 'Paso D',
    title: 'Verificación de calidad del requisito según **IEEE 29148**',
    objective:
      'Aplicar **criterios de calidad** para decidir si un requisito está listo para **especificación, desarrollo y prueba**.',
    paragraphs: [
      'Un requisito analizado debe pasar un **filtro de calidad**. El estándar **ISO/IEC/IEEE 29148** insiste en atributos como **necesidad, ausencia de ambigüedad, completitud, consistencia, factibilidad, verificabilidad, trazabilidad** y **posibilidad de modificación**.',
      '**Necesario** significa que el requisito aporta valor real o satisface una obligación. **No ambiguo** significa que solo admite una interpretación razonable. **Completo** exige que no falten actor, acción, condición o criterio medible. **Consistente** implica que no contradice otros requisitos.',
      '**Verificable** significa que el equipo puede diseñar una prueba, inspección, demostración o análisis para confirmar cumplimiento. **Factible** exige que exista viabilidad técnica, económica y temporal. **Trazable** implica conectar el requisito con su origen, diseño, código y pruebas. **Modificable** exige que pueda actualizarse sin perder integridad documental.',
      'Este es el punto donde un estudiante deja de escribir **deseos vagos** y empieza a producir **artefactos de ingeniería**. Si no se puede **probar, rastrear o sostener técnicamente**, todavía no está listo.'
    ],
    checklist: [
      '¿Es realmente **necesario** para el negocio, el usuario o la norma?',
      '¿Evita palabras vagas como **rápido, fácil, bonito, óptimo o intuitivo**?',
      '¿Tiene **condiciones, alcance y criterio medible**?',
      '¿Contradice otro requisito existente?',
      '¿Se puede probar con un **caso de prueba concreto**?',
      '¿Tiene **código único** y **fuente identificable**?',
      '¿Es viable con la **tecnología, el presupuesto y el calendario**?',
      '¿Puede encontrarse y modificarse sin desordenar el **repositorio de requisitos**?'
    ],
    examples: [
      {
        title: '**Requisito malo**',
        situation:
          '"El sistema debe ser rápido y seguro".',
        analysis:
          'Es **ambiguo**, **incompleto** y **difícil de probar**. No define cuánto es rápido ni qué controles expresan seguridad.',
        result:
          'Versión corregida: "El sistema debe responder consultas de saldo en menos de **2 segundos** para el **95% de las solicitudes autenticadas** y bloquear la cuenta tras **3 intentos fallidos en 5 minutos**".'
      }
    ],
    note:
      'Una práctica docente útil es pedir al estudiante que marque cada requisito con un **semáforo IEEE**: verde si cumple, amarillo si requiere ajuste, rojo si no es verificable.',
    closing:
      'La **calidad del requisito** determina la **calidad de las pruebas**, y la calidad de las pruebas condiciona la confianza sobre el sistema.'
  },
  {
    label: 'Módulo 6',
    eyebrow: '2026',
    title: 'Análisis **aumentado y predictivo**',
    objective:
      'Incorporar **prácticas contemporáneas** de análisis asistido por **IA**, **prototipos funcionales**, **ética** y **conocimiento de dominio**.',
    paragraphs: [
      'La frontera actual del análisis no elimina la base clásica; la amplifica. Hoy es razonable usar **modelos de lenguaje** para extraer **borradores de requisitos**, detectar **ambigüedades**, sugerir **conflictos** y señalar posibles **omisiones**. El rol del ingeniero no desaparece: se desplaza hacia **auditoría, refinamiento y validación**.',
      'Otra tendencia fuerte es reemplazar parte del documento estático por **prototipos operables, flujos navegables** y **gemelos digitales livianos**. El cliente entiende mejor cuando interactúa con una **representación funcional** que cuando recibe solo un PDF.',
      'También se volvió obligatorio ampliar el análisis no funcional hacia **privacidad por diseño, explicabilidad, sesgo, transparencia, impacto social** y **cumplimiento normativo**, especialmente cuando el sistema usa **datos personales** o **modelos de IA**.',
      'Finalmente, los **catálogos sectoriales** y **bases de conocimiento del dominio** ayudan a detectar **requisitos omitidos**. En retail, por ejemplo, un sistema puede advertir que si se habló de inventario también conviene revisar **punto de reorden, mermas, auditoría** y **depreciación**.'
    ],
    checklist: [
      'Usar **IA** para proponer borradores, nunca para aprobar requisitos sin **revisión humana**.',
      'Validar requisitos con **prototipos**, no solo con texto.',
      'Añadir **privacidad, ética y sesgo** como parte explícita del análisis.',
      'Comparar lo pedido por el cliente con **patrones estándar del dominio** para hallar **omisiones**.'
    ],
    examples: [
      {
        title: '**Análisis con LLM**',
        situation:
          'Se tienen audios de WhatsApp y notas sueltas de una entrevista con un tendero.',
        analysis:
          'El analista transcribe, pide al modelo **clasificar requisitos**, marcar **ambigüedades** y sugerir **huecos**. Luego corrige y valida manualmente con el stakeholder.',
        result:
          'Se descubre que el cliente pidió ventas e inventario, pero omitió **requisitos clave** de **alertas de reabastecimiento** y **control de cambios de precio**.'
      },
      {
        title: '**Ética y privacidad**',
        situation:
          'Un sistema almacena cédulas y recomienda productos según historial y ubicación.',
        analysis:
          'El análisis 2026 no se limita a funcionalidad. Debe revisar **minimización de datos, consentimiento, retención, acceso indebido** y posibles **sesgos por zona geográfica**.',
        result:
          'Se agregan requisitos de **privacidad por defecto**, **anonimización para analítica** y **revisión periódica de sesgo** en recomendaciones.'
      }
    ],
    prompt:
      'Actúa como Ingeniero de Requisitos Senior alineado con ISO/IEC/IEEE 29148. Analiza este texto crudo, extrae requisitos, clasifícalos en funcionales, no funcionales y restricciones, detecta ambigüedades, posibles conflictos, riesgos éticos y requisitos omitidos. Devuelve una tabla con identificador, tipo, redacción sugerida, evidencia de origen y criterio de prueba.',
    note:
      'Estas prácticas representan una **dirección contemporánea** de la disciplina; no sustituyen la **negociación con stakeholders** ni la **responsabilidad profesional del analista**.',
    closing:
      'En 2026, el mejor analista no es quien más texto produce, sino quien mejor combina **criterio humano, evidencia, dominio** y **herramientas inteligentes**.'
  }
];

export const TOPIC_FIVE_WORKSHOP: TopicFiveWorkshopStep[] = [
  {
    step: 'Paso 1. **Recolectar insumos**',
    action:
      'Tomar entrevista, audio, chat, formulario o documento base y separar **afirmaciones, deseos, restricciones** y **dudas**.',
    example:
      'Texto crudo: "Quiero una app **rápida** para vender, que **no se caiga**, funcione en **celulares viejos** y recomiende productos".'
  },
  {
    step: 'Paso 2. **Detectar ambigüedades**',
    action:
      'Subrayar **términos vagos**, **supuestos ocultos** y frases que todavía no pueden probarse.',
    example:
      'Ambiguos: "**rápida**", "**no se caiga**", "**celulares viejos**". Falta traducirlos a **métricas y contexto**.'
  },
  {
    step: 'Paso 3. **Separar por tipo**',
    action:
      'Clasificar en **funcionales, no funcionales** y **restricciones**.',
    example:
      '**Funcional**: recomendar productos. **No funcional**: responder en menos de **2 segundos**. **Restricción**: soportar **Android 10+**.'
  },
  {
    step: 'Paso 4. **Negociar conflictos**',
    action:
      'Comparar **expectativas opuestas** y proponer **alternativas** con **consecuencias técnicas**.',
    example:
      'Si se exige una sola vista con todo el inventario, validar el impacto sobre **tiempo de carga** y **experiencia real**.'
  },
  {
    step: 'Paso 5. **Priorizar**',
    action:
      'Aplicar **MoSCoW** según **valor, riesgo** y **dependencia**.',
    example:
      '**Must**: registrar venta. **Should**: histórico. **Could**: recomendaciones IA. **Won’t**: panel avanzado de marketing para esta versión.'
  },
  {
    step: 'Paso 6. **Verificar calidad IEEE**',
    action:
      'Revisar **necesidad, claridad, consistencia, verificabilidad, factibilidad, trazabilidad** y **modificabilidad**.',
    example:
      '**RF-01** y **RNF-02** solo pasan si se pueden probar con **caso de uso**, **criterio de aceptación** o **prueba de rendimiento**.'
  }
];

export const TOPIC_FIVE_IEEE_CHECKLIST: TopicFiveChecklistItem[] = [
  {
    criterion: '**Necesario**',
    question: '¿Este requisito aporta **valor real** o cumple una **obligación concreta**?'
  },
  {
    criterion: '**No ambiguo**',
    question: '¿Solo admite una **interpretación razonable**?'
  },
  {
    criterion: '**Completo**',
    question: '¿Incluye **actor, acción, condición** y **criterio relevante**?'
  },
  {
    criterion: '**Consistente**',
    question: '¿No contradice otro **requisito** o **restricción**?'
  },
  {
    criterion: '**Verificable**',
    question: '¿Puede diseñarse una **prueba** o **criterio de aceptación claro**?'
  },
  {
    criterion: '**Trazable**',
    question: '¿Tiene **identificador** y **origen rastreable**?'
  },
  {
    criterion: '**Factible**',
    question: '¿Es viable con la **tecnología, tiempo y presupuesto** disponibles?'
  },
  {
    criterion: '**Modificable**',
    question: '¿Puede actualizarse sin desordenar la **estructura del análisis**?'
  }
];

export const TOPIC_FIVE_PRACTICE_CASE = {
  title: 'Caso de práctica para clase',
  rawInput:
    'Doña Bety necesita un sistema para su tienda. Quiere ver todo **fácil**, vender **rápido**, manejar inventario, recomendar productos, guardar cédulas de los clientes y que **no falle** cuando haya mucha gente comprando al mismo tiempo.',
  tasks: [
    'Extraer al menos **3 requisitos funcionales**.',
    'Extraer al menos **3 requisitos no funcionales**.',
    'Identificar **2 restricciones**.',
    'Marcar **3 ambigüedades** del texto original.',
    'Proponer una **priorización MoSCoW** para una primera versión.',
    'Añadir un **requisito ético o de privacidad** alineado con 2026.'
  ],
  expectedFocus:
    'El estudiante debe demostrar que sabe convertir **lenguaje natural difuso** en **requisitos verificables y priorizados**, sin olvidar **privacidad, rendimiento** y **factibilidad**.'
};
