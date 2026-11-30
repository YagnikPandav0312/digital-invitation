import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ornate-heading',
  template: `
    <div class="ornate-heading d-flex align-items-center justify-content-center gap-2 gap-sm-3">
      <span class="ornate-ornament d-inline-flex align-items-center" aria-hidden="true">
        <span class="ornate-line"></span>
        <svg class="ornate-fleuron" width="18" height="14" viewBox="0 0 18 14" fill="none">
          <path
            d="M1 7H9M9 7C10.4 4.1 12.8 2.4 15.6 2C14.7 4.4 12.9 6 10.2 6.6M9 7C10.4 9.9 12.8 11.6 15.6 12C14.7 9.6 12.9 8 10.2 7.4M10.2 7C12.6 5.7 15.1 5.9 17 7C15.1 8.1 12.6 8.3 10.2 7Z"
            stroke="currentColor"
            stroke-width="1.35"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>

      @if (level() === 'h3') {
        <h3 class="h3 font-display fw-bold mb-0 text-center">{{ title() }}</h3>
      } @else {
        <h2 class="section-heading font-display fw-bold mb-0 text-center">{{ title() }}</h2>
      }

      <span class="ornate-ornament ornate-ornament-right d-inline-flex align-items-center" aria-hidden="true">
        <span class="ornate-line"></span>
        <svg class="ornate-fleuron" width="18" height="14" viewBox="0 0 18 14" fill="none">
          <path
            d="M1 7H9M9 7C10.4 4.1 12.8 2.4 15.6 2C14.7 4.4 12.9 6 10.2 6.6M9 7C10.4 9.9 12.8 11.6 15.6 12C14.7 9.6 12.9 8 10.2 7.4M10.2 7C12.6 5.7 15.1 5.9 17 7C15.1 8.1 12.6 8.3 10.2 7Z"
            stroke="currentColor"
            stroke-width="1.35"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </div>
  `,
  styles: `
    .ornate-ornament {
      color: #ebb07a;
      flex-shrink: 0;
    }

    .ornate-ornament-right {
      transform: scaleX(-1);
    }

    .ornate-line {
      width: clamp(24px, 6vw, 72px);
      height: 1.5px;
      background: #ebb07a;
      border-radius: 999px;
      margin-right: -1px;
    }
  `,
})
export class OrnateHeading {
  readonly title = input.required<string>();
  readonly level = input<'h2' | 'h3'>('h2');
}
