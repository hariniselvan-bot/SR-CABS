(function () {
  'use strict';
  const tabList = document.querySelector('[data-dashboard-tabs]');
  if (tabList) {
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    function activate(tab) {
      tabs.forEach(item => {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(item.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', event => {
        let next = null;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        if (next !== null) { event.preventDefault(); activate(tabs[next]); tabs[next].focus(); }
      });
    });
  }

  function download(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  document.querySelectorAll('[data-download-itinerary]').forEach(button => {
    button.addEventListener('click', () => {
      download('sr-cabs-demo-itinerary.txt', [
        'SR CABS — SAMPLE ITINERARY (FRONTEND DEMO)',
        'This is not a confirmed booking.',
        '',
        'Sample route: Chennai Airport → Egattur',
        'Sample vehicle category: Sedan',
        'Sample status: Awaiting operator confirmation',
        '',
        'For a real booking, call +91 98401 08472 or send a WhatsApp enquiry.'
      ].join('\n'), 'text/plain;charset=utf-8');
    });
  });

  const search = document.querySelector('[data-booking-search]');
  if (search) {
    const rows = Array.from(document.querySelectorAll('[data-booking-row]'));
    const empty = document.querySelector('[data-no-results]');
    search.addEventListener('input', () => {
      const query = search.value.trim().toLowerCase();
      let visible = 0;
      rows.forEach(row => {
        const show = row.textContent.toLowerCase().includes(query);
        row.hidden = !show;
        if (show) visible += 1;
      });
      if (empty) empty.hidden = visible !== 0;
    });
  }

  document.querySelectorAll('[data-demo-status]').forEach(select => {
    select.addEventListener('change', () => {
      const status = document.querySelector('[data-admin-feedback]');
      if (status) status.textContent = 'Demo status changed in this view only; no customer record or database was updated.';
    });
  });

  document.querySelectorAll('[data-export-demo]').forEach(button => {
    button.addEventListener('click', () => {
      const rows = [['Demo reference', 'Sample customer', 'Route', 'Vehicle', 'Demo status']];
      document.querySelectorAll('[data-booking-row]').forEach(row => {
        const cells = row.querySelectorAll('td');
        rows.push([
          cells[0].textContent.trim(),
          cells[1].textContent.trim(),
          cells[2].textContent.trim(),
          cells[3].textContent.trim(),
          row.querySelector('select')?.value || cells[4].textContent.trim()
        ]);
      });
      const csv = rows.map(row => row.map(value => `"${value.replaceAll('"', '""')}"`).join(',')).join('\n');
      download('sr-cabs-sample-enquiries.csv', csv, 'text/csv;charset=utf-8');
    });
  });
})();
