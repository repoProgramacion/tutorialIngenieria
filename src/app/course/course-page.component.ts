import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { CourseTopic, SupportCard } from '../models/course.models';
import { TopicOneComponent } from '../topics/topic-one/topic-one.component';
import { TopicFiveComponent } from '../topics/topic-five/topic-five.component';
import { TopicFourComponent } from '../topics/topic-four/topic-four.component';
import { TopicThreeComponent } from '../topics/topic-three/topic-three.component';
import { TopicTwoComponent } from '../topics/topic-two/topic-two.component';
import { TopicSixComponent } from '../topics/topic-six/topic-six.component';
import { TopicSevenComponent } from '../topics/topic-seven/topic-seven.component';
import { TopicEightComponent } from '../topics/topic-eight/topic-eight.component';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
};

@Component({
  selector: 'app-course-page',
  standalone: true,
  imports: [
    CommonModule,
    TopicOneComponent,
    TopicTwoComponent,
    TopicThreeComponent,
    TopicFourComponent,
    TopicFiveComponent,
    TopicSixComponent,
    TopicSevenComponent,
    TopicEightComponent
  ],
  templateUrl: './course-page.component.html',
  styleUrl: './course-page.component.css'
})
export class CoursePageComponent {
  readonly courseTitle = 'Ingeniería de Software';
  readonly professor = 'Arle Morales Ortiz';
  readonly activeTopicSlug = signal('analisis-requisitos');
  readonly canInstall = signal(false);
  readonly isStandalone = signal(false);
  readonly isMobileTopicsOpen = signal(false);
  readonly activeTopic = computed(
    () => this.topics.find((topic) => topic.slug === this.activeTopicSlug()) ?? this.topics[0]
  );

  private deferredInstallPrompt: BeforeInstallPromptEvent | null = null;

  constructor() {
    if (typeof window === 'undefined') {
      return;
    }

    const requestedTopic = new URL(window.location.href).searchParams.get('tema');
    if (requestedTopic && this.topics.some((topic) => topic.slug === requestedTopic && topic.status !== 'planned')) {
      this.activeTopicSlug.set(requestedTopic);
    }

    this.isStandalone.set(this.detectStandaloneMode());

    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      this.deferredInstallPrompt = event as BeforeInstallPromptEvent;
      this.canInstall.set(true);
    });

    window.addEventListener('appinstalled', () => {
      this.deferredInstallPrompt = null;
      this.canInstall.set(false);
      this.isStandalone.set(true);
    });
  }

  readonly topics: CourseTopic[] = [
    {
      id: 1,
      title: 'Introducción a la Ingeniería de Software',
      slug: 'introduccion-ingenieria-software',
      status: 'available',
      duration: 'Tema activo',
      summary: 'Fundamentos, contexto moderno y visión general de la disciplina.'
    },
    {
      id: 2,
      title: 'Calidad del software',
      slug: 'calidad-software',
      status: 'available',
      duration: 'Tema activo',
      summary: 'Principios, desafíos, atributos de calidad, IA asistiva y herramientas.'
    },
    {
      id: 3,
      title: 'Requisitos y stakeholders',
      slug: 'requisitos-stakeholders',
      status: 'available',
      duration: 'Tema activo',
      summary: 'Sistema sociotécnico, partes interesadas, requisitos y enfoque 2026.'
    },
    {
      id: 4,
      title: 'Elicitación de requisitos de software',
      slug: 'elicitacion-requisitos-software',
      status: 'available',
      duration: 'Tema activo',
      summary: 'Disciplina, fase de elicitación y técnicas tradicionales, colaborativas y modernas.'
    },
    {
      id: 5,
      title: 'Análisis de requisitos',
      slug: 'analisis-requisitos',
      status: 'available',
      duration: 'Tema activo',
      summary: 'Segunda fase de ingeniería de requisitos: negociación, clasificación, prioridad, calidad IEEE y análisis aumentado 2026.'
    },
    {
      id: 6,
      title: 'Validación y gestión de requisitos',
      slug: 'validacion-gestion-requisitos',
      status: 'available',
      duration: 'Tema activo',
      summary: 'Etapas posteriores al análisis: validación, técnicas, trazabilidad y control de cambios.'
    },
    {
      id: 7,
      title: 'Modelado de software y UML',
      slug: 'modelado-software-uml',
      status: 'available',
      duration: 'Tema activo',
      summary: 'Qué es UML, notaciones, clasificación vigente de diagramas y uso por etapa del desarrollo.'
    },
    {
      id: 8,
      title: 'Diseño del sistema',
      slug: 'diseno-sistema',
      status: 'available',
      duration: 'Tema activo',
      summary: 'Diseño de la solución, arquitectura, modularidad, interfaces, datos y atributos de calidad.'
    },
    {
      id: 9,
      title: 'Gestión de proyectos',
      slug: 'gestion-proyectos',
      status: 'planned',
      duration: 'Pendiente',
      summary: 'Planificación, seguimiento y coordinación del trabajo de desarrollo.'
    },
    {
      id: 10,
      title: 'DevOps y entrega continua',
      slug: 'devops-entrega',
      status: 'planned',
      duration: 'Pendiente',
      summary: 'Integración, despliegue y operación continua de productos de software.'
    },
    {
      id: 11,
      title: 'Seguridad de software',
      slug: 'seguridad-software',
      status: 'planned',
      duration: 'Pendiente',
      summary: 'Protección de aplicaciones, datos y servicios frente a riesgos.'
    },
    {
      id: 12,
      title: 'Datos e inteligencia artificial',
      slug: 'datos-ia',
      status: 'planned',
      duration: 'Pendiente',
      summary: 'Uso de datos y modelos inteligentes dentro de soluciones modernas.'
    },
    {
      id: 13,
      title: 'Ingeniería de plataformas',
      slug: 'ingenieria-plataformas',
      status: 'planned',
      duration: 'Pendiente',
      summary: 'Plataformas internas que aceleran desarrollo, operación y escalabilidad.'
    },
    {
      id: 14,
      title: 'Sostenibilidad y ética',
      slug: 'sostenibilidad-etica',
      status: 'planned',
      duration: 'Pendiente',
      summary: 'Impacto responsable del software en lo técnico, social y ambiental.'
    },
    {
      id: 15,
      title: 'Escalabilidad y resiliencia',
      slug: 'escalabilidad-resiliencia',
      status: 'planned',
      duration: 'Pendiente',
      summary: 'Capacidad del sistema para crecer, resistir y recuperarse.'
    }
  ];

  private readonly supportCardsByTopic: Record<string, SupportCard[]> = {
    'introduccion-ingenieria-software': [
      {
        title: 'Ruta del tutorial',
        icon: 'map',
        items: [
          'Naturaleza del software moderno.',
          'Evolución del software y ecosistema técnico.',
          'Resiliencia, sostenibilidad y áreas de dominio.',
          'Ciclo de vida moderno y roles del ingeniero de software en 2026.'
        ]
      },
      {
        title: 'Ideas fuerza',
        icon: 'spark',
        items: [
          'El software moderno ya no se entiende como código aislado, sino como sistema conectado y evolutivo.',
          'La calidad depende tanto del código como del ecosistema, la resiliencia y la capacidad de adaptación.',
          'La sostenibilidad, la escalabilidad y el ciclo de vida continuo ya son parte del pensamiento ingenieril.',
          'El ingeniero de software en 2026 participa en múltiples roles dentro de productos que nunca dejan de evolucionar.'
        ]
      },
      {
        title: 'Preguntas para clase',
        icon: 'question',
        items: [
          '¿Cómo cambió la naturaleza del software desde sus primeras etapas hasta el 2026?',
          '¿Qué riesgos aparecen cuando un sistema depende de APIs, librerías o modelos externos?',
          '¿Por qué hoy se habla del software como producto vivo y no solo como proyecto?',
          '¿En qué rol profesional o área de dominio te gustaría desempeñarte y por qué?'
        ]
      }
    ],
    'calidad-software': [
      {
        title: 'Ruta del tutorial',
        icon: 'map',
        items: [
          'Principios modernos de ingeniería de software.',
          'Desafíos técnicos, organizacionales y operativos.',
          'Atributos de calidad y trade-offs de diseño.',
          'IA asistiva y herramientas del proceso.'
        ]
      },
      {
        title: 'Ideas fuerza',
        icon: 'spark',
        items: [
          'La calidad no aparece al final: se incorpora desde requisitos, diseño, pruebas y operación.',
          'Los desafíos actuales combinan complejidad técnica, presión por velocidad y responsabilidad sociotécnica.',
          'Los atributos de calidad orientan decisiones de arquitectura, proceso y operación.',
          'La IA acelera tareas, pero no reemplaza la validación ni el criterio profesional.'
        ]
      },
      {
        title: 'Preguntas para clase',
        icon: 'question',
        items: [
          '¿Qué principio evitaría más errores en un proyecto con alta volatilidad de requisitos?',
          '¿Qué atributo de calidad es prioritario en tu dominio de interés y por qué?',
          '¿Qué riesgos aparecen cuando un equipo usa IA sin verificación técnica rigurosa?',
          '¿Qué herramienta introducirías primero para elevar calidad en un equipo pequeño?'
        ]
      }
    ],
    'elicitacion-requisitos-software': [
      {
        title: 'Ruta del tutorial',
        icon: 'map',
        items: [
          'Definición de ingeniería de requisitos y su criticidad.',
          'Fase de elicitación: propósito, actores y objetivos.',
          'Técnicas tradicionales y su contexto de aplicación.',
          'Técnicas colaborativas, basadas en escenarios y enfoques modernos con TIC de apoyo.'
        ]
      },
      {
        title: 'Ideas fuerza',
        icon: 'spark',
        items: [
          'La ingeniería de requisitos busca entender lo que clientes y usuarios realmente necesitan antes de diseñar o construir.',
          'La elicitación es iterativa: rara vez se completa correctamente en una sola ronda.',
          'Cada técnica de elicitación sirve mejor en un contexto distinto y debe apoyarse en herramientas adecuadas.',
          'Las TIC y la IA amplían la capacidad de descubrir, analizar, validar y priorizar requisitos con mayor evidencia.'
        ]
      },
      {
        title: 'Preguntas para clase',
        icon: 'question',
        items: [
          '¿Qué errores cuesta más corregir cuando se originan en la etapa de requisitos?',
          '¿Cómo cambia la técnica elegida según el número y tipo de stakeholders?',
          '¿Qué diferencia hay entre lo que un usuario dice que quiere y lo que realmente necesita?',
          '¿En qué casos conviene complementar entrevistas con analítica, prototipos o IA asistiva?'
        ]
      }
    ],
    'analisis-requisitos': [
      {
        title: 'Ruta del tutorial',
        icon: 'map',
        items: [
          'Cambio de paradigma entre análisis clásico y práctica 2026.',
          'Conciliación de conflictos entre stakeholders con enfoque win-win.',
          'Clasificación de requisitos, priorización MoSCoW y criterios IEEE 29148.',
          'Análisis aumentado con IA, prototipos, ética y detección de requisitos omitidos.'
        ]
      },
      {
        title: 'Ideas fuerza',
        icon: 'spark',
        items: [
          'El análisis sigue siendo el puente entre necesidades descubiertas y especificaciones construibles.',
          'Negociar y priorizar bien evita que el proyecto herede contradicciones imposibles de corregir tarde.',
          'Un requisito solo está listo cuando es claro, factible, verificable y trazable.',
          'La IA acelera el análisis, pero el juicio profesional sigue siendo humano y no delegable.'
        ]
      },
      {
        title: 'Preguntas para clase',
        icon: 'question',
        items: [
          '¿Qué conflicto entre stakeholders produciría más daño si no se negocia temprano?',
          '¿Qué diferencia práctica hay entre un requisito funcional, uno no funcional y una restricción?',
          '¿Por qué decir “rápido” o “fácil” todavía no constituye un requisito útil?',
          '¿Qué riesgos aparecen si un equipo acepta sugerencias de IA sin auditoría de dominio ni validación ética?'
        ]
      }
    ],
    'validacion-gestion-requisitos': [
      {
        title: 'Ruta del tutorial',
        icon: 'map',
        items: [
          'Qué es la validación de requisitos y cómo confirma necesidad, corrección y aceptación.',
          'Técnicas de validación: revisiones, inspecciones, prototipos, walkthroughs y pruebas de aceptación.',
          'Qué es la gestión de requisitos y cómo controla versiones, cambios, estados y prioridades.',
          'Trazabilidad, línea base, control de cambios y ciclo completo aplicable a proyectos reales.'
        ]
      },
      {
        title: 'Ideas fuerza',
        icon: 'spark',
        items: [
          'Validar requisitos evita construir una solución técnicamente correcta para un problema equivocado.',
          'Gestionar requisitos no bloquea el cambio: lo vuelve visible, evaluable y trazable.',
          'La trazabilidad conecta necesidad, diseño, código, prueba y entrega.',
          'Una línea base permite controlar el alcance sin perder capacidad de adaptación.'
        ]
      },
      {
        title: 'Preguntas para clase',
        icon: 'question',
        items: [
          '¿Qué diferencia práctica hay entre verificar y validar un requisito?',
          '¿Qué técnica usarías para validar un requisito ambiguo de experiencia de usuario?',
          '¿Qué riesgos aparecen si un cambio se implementa sin analizar impacto?',
          '¿Cómo demostrarías que un requisito aprobado sí llegó a prueba y entrega?'
        ]
      }
    ],
    'modelado-software-uml': [
      {
        title: 'Ruta del tutorial',
        icon: 'map',
        items: [
          'Qué es UML y por qué sigue vigente como lenguaje de modelado.',
          'Notaciones principales: actores, clases, relaciones, mensajes, estados y nodos.',
          'Clasificación actual: diagramas estructurales, de comportamiento e interacción.',
          'Para qué sirve cada diagrama y en qué etapa del desarrollo puede usarse.'
        ]
      },
      {
        title: 'Ideas fuerza',
        icon: 'spark',
        items: [
          'UML no es una metodología: es un lenguaje visual para comunicar modelos de software.',
          'Cada diagrama responde una pregunta distinta sobre estructura, comportamiento, interacción o despliegue.',
          'En 2026 conviene usar UML de forma ligera, trazable y conectada con decisiones reales.',
          'Un buen modelo ayuda a validar requisitos, diseñar, probar, desplegar y mantener el sistema.'
        ]
      },
      {
        title: 'Preguntas para clase',
        icon: 'question',
        items: [
          '¿Qué problema aparece cuando se intenta explicar todo el sistema con un solo diagrama?',
          '¿Qué diagrama usarías para validar alcance con un cliente y cuál para diseñar una API?',
          '¿En qué casos un diagrama de estados es más útil que uno de actividad?',
          '¿Cómo mantendrías UML actualizado en un proyecto ágil?'
        ]
      }
    ],
    'diseno-sistema': [
      {
        title: 'Ruta del tutorial',
        icon: 'map',
        items: [
          'Qué significa diseñar un sistema después de requisitos.',
          'Arquitectura, modularidad, responsabilidades e interfaces.',
          'Diseño de datos, servicios, interacción y despliegue.',
          'Trade-offs entre atributos de calidad: seguridad, rendimiento, mantenibilidad y escalabilidad.'
        ]
      },
      {
        title: 'Ideas fuerza',
        icon: 'spark',
        items: [
          'Diseñar es transformar requisitos en una solución construible, verificable y mantenible.',
          'La estructura del sistema debe expresar responsabilidades claras y dependencias controladas.',
          'Cada decisión de diseño favorece unos atributos de calidad y sacrifica otros.',
          'Un buen diseño permite cambiar, probar, desplegar y operar el sistema con menor fricción.'
        ]
      },
      {
        title: 'Preguntas para clase',
        icon: 'question',
        items: [
          '¿Qué decisiones de diseño conviene tomar antes de empezar a codificar?',
          '¿Cómo afecta una mala separación de responsabilidades al mantenimiento?',
          '¿Qué atributo de calidad priorizarías en una PWA académica y por qué?',
          '¿Qué evidencia usarías para defender una arquitectura frente a otra?'
        ]
      }
    ],
    'requisitos-stakeholders': [
      {
        title: 'Ruta del tutorial',
        icon: 'map',
        items: [
          'Sistema sociotécnico y contexto real del software.',
          'Stakeholders, poder, interés y conocimiento tácito.',
          'Naturaleza del requisito como enunciado verificable.',
          'Taxonomía de requisitos y tendencias 2026.'
        ]
      },
      {
        title: 'Puntos de énfasis',
        icon: 'spark',
        items: [
          'El software fracasa cuando ignora el entorno humano, operativo y regulatorio donde será usado.',
          'Un stakeholder no es solo quien pide funciones: también condiciona riesgos, restricciones y prioridades.',
          'Un requisito válido debe ser verificable; si no puede probarse, no alcanza nivel de ingeniería.',
          'En 2026, los requisitos evolucionan con telemetría, ética, sostenibilidad y co-creación con IA.'
        ]
      },
      {
        title: 'Preguntas para clase',
        icon: 'question',
        items: [
          '¿Qué diferencia práctica existe entre escuchar deseos y documentar requisitos?',
          '¿Qué conflicto entre stakeholders ves con más frecuencia en productos reales?',
          '¿Cómo cambia el análisis cuando el sistema debe adaptarse al nivel del usuario?',
          '¿Qué papel deben jugar la ética y la sostenibilidad dentro de un requisito no funcional?'
        ]
      }
    ]
  };

  readonly supportCards = computed<SupportCard[]>(
    () =>
      this.supportCardsByTopic[this.activeTopicSlug()] ??
      this.supportCardsByTopic['introduccion-ingenieria-software']
  );

  selectTopic(slug: string): void {
    this.activeTopicSlug.set(slug);
    this.isMobileTopicsOpen.set(false);
    this.scrollTopicStageIntoView();
  }

  toggleMobileTopics(): void {
    this.isMobileTopicsOpen.update((open) => !open);
  }

  closeMobileTopics(): void {
    this.isMobileTopicsOpen.set(false);
  }

  focusCurrentTopic(): void {
    this.scrollTopicStageIntoView();
  }

  async installApp(): Promise<void> {
    if (!this.deferredInstallPrompt) {
      return;
    }

    await this.deferredInstallPrompt.prompt();
    const choice = await this.deferredInstallPrompt.userChoice;

    if (choice.outcome === 'accepted') {
      this.canInstall.set(false);
    }

    this.deferredInstallPrompt = null;
  }

  trackByTopic(_: number, topic: CourseTopic): string {
    return topic.slug;
  }

  trackByCard(_: number, card: SupportCard): string {
    return card.title;
  }

  iconPath(icon: string): string {
    const icons: Record<string, string> = {
      map: 'M15 4.5 9 2 3 4.5v15L9 17l6 2.5 6-2.5v-15L15 4.5Zm0 2.2 4 1.7v9.8l-4 1.7V6.7Zm-10 1.7 4-1.7v13.2l-4 1.7V8.4Z',
      spark:
        'm13 2 1.8 5.2L20 9l-5.2 1.8L13 16l-1.8-5.2L6 9l5.2-1.8L13 2Zm-7 12 1.2 3.3L10.5 18l-3.3 1.2L6 22l-1.2-2.8L1.5 18l3.3-.7L6 14Z',
      question:
        'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1.7 8-.8.4c-.8.5-1.2 1-1.2 1.9v.7h-2v-.8c0-1.4.7-2.5 1.9-3.1l1-.6c.5-.3.8-.7.8-1.3 0-.9-.8-1.5-1.9-1.5-1.1 0-1.8.5-2 1.5H7.4c.2-2 1.9-3.4 4.3-3.4 2.5 0 4.1 1.3 4.1 3.4 0 1.3-.7 2.2-2.1 2.9ZM12 17a1.25 1.25 0 1 1 0-2.5A1.25 1.25 0 0 1 12 17Z'
    };

    return icons[icon] ?? icons['spark'];
  }

  private detectStandaloneMode(): boolean {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true
    );
  }

  private scrollTopicStageIntoView(): void {
    if (typeof document === 'undefined') {
      return;
    }

    requestAnimationFrame(() => {
      document.querySelector('.topic-stage')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  }
}
