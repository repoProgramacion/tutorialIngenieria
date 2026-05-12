import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, computed, signal } from '@angular/core';
import {
  TOPIC_FIVE_IEEE_CHECKLIST,
  TOPIC_FIVE_MODULES,
  TOPIC_FIVE_PRACTICE_CASE,
  TOPIC_FIVE_WORKSHOP,
  TopicFiveModule
} from './topic-five.data';

@Component({
  selector: 'app-topic-five',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './topic-five.component.html',
  styleUrls: ['../topic-one/topic-one.component.css', './topic-five.component.css']
})
export class TopicFiveComponent {
  @ViewChild('moduleStage') private moduleStage?: ElementRef<HTMLElement>;

  readonly modules = TOPIC_FIVE_MODULES;
  readonly workshop = TOPIC_FIVE_WORKSHOP;
  readonly ieeeChecklist = TOPIC_FIVE_IEEE_CHECKLIST;
  readonly practiceCase = TOPIC_FIVE_PRACTICE_CASE;
  readonly activeModuleIndex = signal(0);
  readonly activeModule = computed(() => this.modules[this.activeModuleIndex()]);
  readonly moduleProgress = computed(
    () => `${((this.activeModuleIndex() + 1) / this.modules.length) * 100}%`
  );
  readonly moduleMeta = computed(() => [
    {
      label: 'Fase',
      value: this.activeModule().eyebrow
    },
    {
      label: 'Módulo',
      value: `${this.activeModuleIndex() + 1} de ${this.modules.length}`
    },
    {
      label: 'Enfoque',
      value: this.moduleFocus(this.activeModule())
    }
  ]);

  selectModule(index: number): void {
    this.activeModuleIndex.set(index);
    this.scrollToActiveContent();
  }

  previousModule(): void {
    this.activeModuleIndex.update((index) => (index > 0 ? index - 1 : index));
    this.scrollToActiveContent();
  }

  nextModule(): void {
    this.activeModuleIndex.update((index) =>
      index < this.modules.length - 1 ? index + 1 : index
    );
    this.scrollToActiveContent();
  }

  trackByIndex(index: number): number {
    return index;
  }

  formatKeywords(text: string): string {
    const manual = text.replace(/\*\*(.*?)\*\*/g, '<span class="keyword">$1</span>');
    const terms = [
      'ISO/IEC/IEEE 29148',
      'IEEE 29148',
      'stakeholders',
      'win-win',
      'MoSCoW',
      'requisitos funcionales',
      'requisitos no funcionales',
      'restricciones',
      'verificable',
      'trazable',
      'factible',
      'ambigüedad',
      'ambigüedades',
      'privacidad por diseño',
      'sesgo',
      'gemelos digitales',
      'LLM',
      'IA',
      'trade-off'
    ];

    return terms.reduce(
      (content, term) =>
        content.replace(
          new RegExp(`(^|[^>])(${this.escapeRegExp(term)})(?![^<]*>)`, 'gi'),
          '$1<span class="keyword">$2</span>'
        ),
      manual
    );
  }

  formatLabel(text: string): string {
    return this.formatKeywords(text);
  }

  iconPath(
    icon: 'compass' | 'users' | 'folders' | 'layers' | 'shield' | 'spark'
  ): string {
    const icons = {
      compass:
        'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.9 6.5-2.3 6.1-6.1 2.3 2.3-6.1 6.1-2.3Zm-4 3.1a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z',
      users:
        'M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 2c-2.7 0-6 1.3-6 4v2h8v-2c0-1.2.4-2.3 1.1-3.2A8.9 8.9 0 0 0 8 14Zm8-1c-2.7 0-6 1.3-6 4v3h12v-3c0-2.7-3.3-4-6-4Z',
      folders:
        'M3 5h6l2 2h10v12H3V5Zm2 4v8h14V9H5Z',
      layers:
        'M12 3 2 8l10 5 10-5-10-5Zm-8 9 8 4 8-4v4l-8 4-8-4v-4Z',
      shield:
        'M12 2 3 6v6c0 5.5 3.8 9.7 9 11 5.2-1.3 9-5.5 9-11V6l-9-4Zm0 5a3 3 0 0 1 3 3c0 1.2-.7 2.3-1.7 2.8V15h-2v-2.2A3.2 3.2 0 0 1 9 10a3 3 0 0 1 3-3Zm0 10a1.2 1.2 0 1 1 0-2.4A1.2 1.2 0 0 1 12 17Z',
      spark:
        'm13 2 1.8 5.2L20 9l-5.2 1.8L13 16l-1.8-5.2L6 9l5.2-1.8L13 2Zm-7 12 1.2 3.3L10.5 18l-3.3 1.2L6 22l-1.2-2.8L1.5 18l3.3-.7L6 14Zm12 2 1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1 1-2.8Z'
    };

    return icons[icon];
  }

  moduleIcon(
    module: TopicFiveModule
  ): 'compass' | 'users' | 'folders' | 'layers' | 'shield' | 'spark' {
    if (module.eyebrow === 'Panorama') return 'compass';
    if (module.eyebrow === 'Paso A') return 'users';
    if (module.eyebrow === 'Paso B') return 'folders';
    if (module.eyebrow === 'Paso C') return 'layers';
    if (module.eyebrow === 'Paso D') return 'shield';
    return 'spark';
  }

  moduleFocus(module: TopicFiveModule): string {
    if (module.eyebrow === 'Panorama') return 'fundamento';
    if (module.eyebrow === 'Paso A') return 'negociación';
    if (module.eyebrow === 'Paso B') return 'estructura';
    if (module.eyebrow === 'Paso C') return 'alcance';
    if (module.eyebrow === 'Paso D') return 'calidad';
    return 'análisis aumentado';
  }

  exampleIcon(index: number): string {
    const icons = [
      'M12 3 4 7v5c0 4.6 3 8.8 8 10 5-1.2 8-5.4 8-10V7l-8-4Zm0 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm0 9c-1.7 0-3.2-.6-4.4-1.7.2-1.8 1.9-3.3 4.4-3.3s4.2 1.5 4.4 3.3A6.4 6.4 0 0 1 12 17Z',
      'M5 5h14v3H5V5Zm0 5h9v3H5v-3Zm0 5h14v3H5v-3Z',
      'M12 2 4 6v6c0 5 3.4 9.5 8 10 4.6-.5 8-5 8-10V6l-8-4Z'
    ];

    return icons[index % icons.length];
  }

  private escapeRegExp(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  private scrollToActiveContent(): void {
    if (typeof window === 'undefined' || !window.matchMedia('(max-width: 720px)').matches) {
      return;
    }

    requestAnimationFrame(() => {
      this.moduleStage?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}
