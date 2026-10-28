/**
 * Rastreamento leve de eventos de conversão (compatível com GTM / GA4 dataLayer se configurado)
 */
export function initAnalytics() {
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-track]');
    if (!target) return;

    const actionName = target.getAttribute('data-track');
    if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: 'blink_cta_click',
        cta_name: actionName,
        cta_href: target.getAttribute('href') || '',
      });
    }
  });
}
