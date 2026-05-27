import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, computed, signal } from '@angular/core';
import { TOPIC_SEVEN_DIAGRAMS, TOPIC_SEVEN_MODULES, TopicSevenModule } from './topic-seven.data';

type TopicSevenIcon = 'model' | 'uml' | 'flow' | 'structure' | 'sequence' | 'deploy' | 'tools';

@Component({
  selector: 'app-topic-seven',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './topic-seven.component.html',
  styleUrls: ['../topic-one/topic-one.component.css', '../topic-five/topic-five.component.css', './topic-seven.component.css']
})
export class TopicSevenComponent {
  @ViewChild('moduleStage') private moduleStage?: ElementRef<HTMLElement>;

  readonly modules = TOPIC_SEVEN_MODULES;
  readonly diagrams = TOPIC_SEVEN_DIAGRAMS;
  readonly activeModuleIndex = signal(0);
  readonly activeModule = computed(() => this.modules[this.activeModuleIndex()]);
  readonly moduleProgress = computed(
    () => `${((this.activeModuleIndex() + 1) / this.modules.length) * 100}%`
  );
  readonly moduleMeta = computed(() => [
    {
      label: 'Tema',
      value: 'UML'
    },
    {
      label: 'Módulo',
      value: `${this.activeModuleIndex() + 1} de ${this.modules.length}`
    },
    {
      label: 'Vista',
      value: this.activeModule().eyebrow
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
    return text.replace(/\*\*(.*?)\*\*/g, '<span class="keyword">$1</span>');
  }

  iconPath(icon: TopicSevenIcon): string {
    const icons: Record<TopicSevenIcon, string> = {
      model:
        'M4 4h7v7H4V4Zm2 2v3h3V6H6Zm7-2h7v7h-7V4Zm2 2v3h3V6h-3ZM4 13h7v7H4v-7Zm2 2v3h3v-3H6Zm10-2 5 3.5-5 3.5-5-3.5 5-3.5Zm0 2.4-1.9 1.1 1.9 1.1 1.9-1.1-1.9-1.1Z',
      uml:
        'M5 4h14v4H5V4Zm2 2v1h10V6H7Zm-3 6h6v6H4v-6Zm2 2v2h2v-2H6Zm8-2h6v6h-6v-6Zm2 2v2h2v-2h-2Zm-5-4h2v3h-2v-3Zm-4 0h10v2H7v-2Z',
      flow:
        'M12 2a3 3 0 0 1 1 5.8V10h4a3 3 0 0 1 3 3v1.2a3 3 0 1 1-2 0V13a1 1 0 0 0-1-1h-4v2.2a3 3 0 1 1-2 0V12H7a1 1 0 0 0-1 1v1.2a3 3 0 1 1-2 0V13a3 3 0 0 1 3-3h4V7.8A3 3 0 0 1 12 2Z',
      structure:
        'M4 4h16v5H4V4Zm2 2v1h12V6H6Zm-1 6h6v8H5v-8Zm2 2v4h2v-4H7Zm6-2h6v8h-6v-8Zm2 2v4h2v-4h-2Z',
      sequence:
        'M5 3h4v4H5V3Zm10 0h4v4h-4V3ZM7 9h1v12H7V9Zm10 0h1v12h-1V9Zm-7 3h5v2h-5v-2Zm5 4h-5v-2h5v2Z',
      deploy:
        'M4 4h16v6H4V4Zm2 2v2h12V6H6Zm-1 8h6v6H5v-6Zm2 2v2h2v-2H7Zm8-2h4v2h-4v2h4v2h-6v-6h2Zm-3-5h2v4h-2V9Z',
      tools:
        'M20 7.5a5.5 5.5 0 0 1-7.1 5.3l-6.2 6.2a2.2 2.2 0 0 1-3.1-3.1l6.2-6.2A5.5 5.5 0 0 1 16.5 3l-3 3 2.5 2.5 4-1Z'
    };

    return icons[icon];
  }

  moduleIcon(module: TopicSevenModule): TopicSevenIcon {
    if (module.eyebrow === 'Fundamento') return 'uml';
    if (module.eyebrow === 'Notación') return 'model';
    if (module.eyebrow === 'Clasificación') return 'flow';
    if (module.eyebrow === 'Estructura') return 'structure';
    if (module.eyebrow === 'Comportamiento') return 'sequence';
    if (module.eyebrow === 'Ciclo de vida') return 'deploy';
    return 'tools';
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
