(function () {
  'use strict';
  const GROUPS = [
    { id: 'market', title: 'The Agora', subtitle: 'Shop, sell, and test the market.' },
    { id: 'crafting', title: 'Crafting', subtitle: 'Create equipment, potions, scrolls, and magic items.' },
    { id: 'training', title: 'Training', subtitle: 'Pursue proficiency, expertise, or an ability score increase.' },
    { id: 'activities', title: 'One-Day Activities', subtitle: 'Resolve a full day of work, risk, contacts, and discovery.' },
    { id: 'combat', title: 'Campaign Consequences', subtitle: 'Resolve the lasting cost of falling and returning.' },
    { id: 'reference', title: 'Reference', subtitle: 'Keep frequently used rules within reach.' }
  ];
  const INCLUDED = [
    'guided-shopping', 'guided-crafting', 'guided-training', 'thresion-asi-training',
    'guided-carousing', 'guided-crime', 'guided-exploring', 'guided-gambling',
    'guided-guarding', 'guided-healing', 'guided-hunting', 'guided-performing',
    'guided-pit-fighting', 'guided-religious-services', 'guided-research',
    'guided-scribing', 'guided-rumours', 'guided-work',
    'fallen-revived-consequences', 'common-rules'
  ];
  const esc = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');

  function render() {
    const api = window.epcotDmWidgets;
    const grid = document.getElementById('playerWidgetGrid');
    const nav = document.getElementById('sectionNav');
    if (!api?.listWidgets || !api?.mountWidget || !grid) {
      grid.innerHTML = '<p class="status-message error">The downtime tools could not be loaded.</p>';
      return;
    }
    const widgets = api.listWidgets().filter(widget => INCLUDED.includes(widget.id));
    const activeGroups = GROUPS.filter(group => widgets.some(widget => widget.group === group.id));
    if (nav) nav.innerHTML = activeGroups.map(group => `<a href="#section-${esc(group.id)}">${esc(group.title)}</a>`).join('');
    grid.innerHTML = activeGroups.map(group => {
      const items = widgets.filter(widget => widget.group === group.id);
      return `<section class="widget-section" id="section-${esc(group.id)}" aria-labelledby="heading-${esc(group.id)}">
        <header class="widget-section__header"><div><p class="overline">Downtime chapter</p><h2 id="heading-${esc(group.id)}">${esc(group.title)}</h2><p>${esc(group.subtitle)}</p></div><span aria-label="${items.length} tools">${String(items.length).padStart(2, '0')}</span></header>
        <div class="widget-stack">${items.map(item => `<div data-widget-host="${esc(item.id)}"></div>`).join('')}</div>
      </section>`;
    }).join('');
    widgets.forEach(widget => {
      const host = grid.querySelector(`[data-widget-host="${CSS.escape(widget.id)}"]`);
      if (host) api.mountWidget(widget.id, host);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render, { once: true });
  else render();
})();
