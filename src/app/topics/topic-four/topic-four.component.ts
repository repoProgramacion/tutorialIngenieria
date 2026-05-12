import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, computed, signal } from '@angular/core';
import { TOPIC_FOUR_MODULES, TopicFourModule } from './topic-four.data';

@Component({
  selector: 'app-topic-four',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './topic-four.component.html',
  styleUrls: ['../topic-one/topic-one.component.css', './topic-four.component.css']
})
export class TopicFourComponent {
  @ViewChild('moduleStage') private moduleStage?: ElementRef<HTMLElement>;

  readonly modules = TOPIC_FOUR_MODULES;
  readonly activeModuleIndex = signal(0);
  readonly activeModule = computed(() => this.modules[this.activeModuleIndex()]);
  readonly moduleProgress = computed(
    () => `${((this.activeModuleIndex() + 1) / this.modules.length) * 100}%`
  );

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

  iconPath(icon: 'book' | 'target' | 'group' | 'scenario' | 'spark'): string {
    const icons = {
      book: 'M5 4.5A2.5 2.5 0 0 1 7.5 2H20v18H7.5A2.5 2.5 0 0 0 5 22V4.5ZM7 4h11v14H7.5A4.5 4.5 0 0 0 7 18.03V4Zm-2 1v13a2 2 0 1 1 2 2H4V5h1Z',
      target:
        'M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7V3Zm1 0v4h4v2h-6V3h2Zm4.95 1.64 1.41 1.41-6.01 6.01-2.12.71.71-2.12 6.01-6.01Z',
      group:
        'M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 2c-2.7 0-6 1.3-6 4v2h8v-2c0-1.2.4-2.3 1.1-3.2A8.9 8.9 0 0 0 8 14Zm8-1c-2.7 0-6 1.3-6 4v3h12v-3c0-2.7-3.3-4-6-4Z',
      scenario:
        'M4 4h16v12H7l-3 3V4Zm3 3v2h10V7H7Zm0 4v2h7v-2H7Z',
      spark:
        'm13 2 1.8 5.2L20 9l-5.2 1.8L13 16l-1.8-5.2L6 9l5.2-1.8L13 2Zm-7 12 1.2 3.3L10.5 18l-3.3 1.2L6 22l-1.2-2.8L1.5 18l3.3-.7L6 14Zm12 2 1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1 1-2.8Z'
    };

    return icons[icon];
  }

  moduleIcon(module: TopicFourModule): 'book' | 'target' | 'group' | 'scenario' | 'spark' {
    if (module.eyebrow === 'Fundamento') return 'book';
    if (module.eyebrow === 'Elicitación') return 'target';
    if (module.eyebrow === 'Tradicionales' || module.eyebrow === 'Colaborativas') return 'group';
    if (module.eyebrow === 'Escenarios') return 'scenario';
    return 'spark';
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
