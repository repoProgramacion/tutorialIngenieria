import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, computed, signal } from '@angular/core';
import { SlideSection } from '../../models/course.models';
import { TOPIC_THREE_SLIDES } from './topic-three.data';

@Component({
  selector: 'app-topic-three',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './topic-three.component.html',
  styleUrls: ['../topic-one/topic-one.component.css', './topic-three.component.css']
})
export class TopicThreeComponent {
  @ViewChild('slideStage') private slideStage?: ElementRef<HTMLElement>;

  readonly slideSections = TOPIC_THREE_SLIDES;
  readonly activeSlideIndex = signal(0);

  readonly activeSlide = computed(() => this.slideSections[this.activeSlideIndex()]);
  readonly slideProgress = computed(
    () => `${((this.activeSlideIndex() + 1) / this.slideSections.length) * 100}%`
  );

  selectSlide(index: number): void {
    this.activeSlideIndex.set(index);
    this.scrollToActiveContent();
  }

  previousSlide(): void {
    this.activeSlideIndex.update((index) => (index > 0 ? index - 1 : index));
    this.scrollToActiveContent();
  }

  nextSlide(): void {
    this.activeSlideIndex.update((index) =>
      index < this.slideSections.length - 1 ? index + 1 : index
    );
    this.scrollToActiveContent();
  }

  trackBySlide(index: number): number {
    return index;
  }

  formatKeywords(text: string): string {
    return text.replace(/\*\*(.*?)\*\*/g, '<span class="keyword">$1</span>');
  }

  parseNarrativeSection(text: string): { title: string; body: string } {
    const match = text.match(/^\*\*(.+?):\*\*\s*(.*)$/s);

    if (!match) {
      return {
        title: '',
        body: this.formatKeywords(text)
      };
    }

    return {
      title: match[1],
      body: this.formatKeywords(match[2])
    };
  }

  iconPath(icon: SlideSection['icon']): string {
    const icons: Record<string, string> = {
      layers:
        'M12 3 2 8l10 5 10-5-10-5Zm-8 9 8 4 8-4v4l-8 4-8-4v-4Zm0 5 8 4 8-4v4l-8 4-8-4v-4Z',
      team:
        'M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 2c-2.7 0-6 1.3-6 4v2h8v-2c0-1.2.4-2.3 1.1-3.2A8.9 8.9 0 0 0 8 14Zm8-1c-2.7 0-6 1.3-6 4v3h12v-3c0-2.7-3.3-4-6-4Z',
      workflow:
        'M7 4h10v4H7V4Zm-4 6h10v4H3v-4Zm8 6h10v4H11v-4Zm6-5V9h2v2h-2Zm-6 6v-2h2v2h-2Zm2-9V6h2v2h-2Z',
      orbit:
        'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-6c2.7 0 5 4.5 5 10s-2.3 10-5 10-5-4.5-5-10 2.3-10 5-10Zm0 0c5.5 0 10 2.3 10 5s-4.5 5-10 5S2 9.7 2 7s4.5-5 10-5Zm0 10c5.5 0 10 2.3 10 5s-4.5 5-10 5S2 19.7 2 17s4.5-5 10-5Z',
      spark:
        'm13 2 1.8 5.2L20 9l-5.2 1.8L13 16l-1.8-5.2L6 9l5.2-1.8L13 2Zm-7 12 1.2 3.3L10.5 18l-3.3 1.2L6 22l-1.2-2.8L1.5 18l3.3-.7L6 14Zm12 2 1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1 1-2.8Z'
    };

    return icons[icon] ?? icons['layers'];
  }

  private scrollToActiveContent(): void {
    if (typeof window === 'undefined' || !window.matchMedia('(max-width: 720px)').matches) {
      return;
    }

    requestAnimationFrame(() => {
      this.slideStage?.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  }
}
