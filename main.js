import './style.css';
import { initSegmentsCarousel } from './src/js/carousel.js';
import { initLegalModals } from './src/js/modal.js';
import { initAnalytics } from './src/js/analytics.js';

document.addEventListener('DOMContentLoaded', () => {
  initSegmentsCarousel();
  initLegalModals();
  initAnalytics();
});
