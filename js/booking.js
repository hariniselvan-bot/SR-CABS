(function () {
  'use strict';
  const WHATSAPP = '919840108472';

  function openWhatsApp(message) {
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    const popup = window.open(url, '_blank');
    if (popup) popup.opener = null;
    else window.location.href = url;
  }

  function formatDate(value) {
    if (!value) return 'Not supplied';
    const date = new Date(`${value}T12:00:00`);
    return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  }

  function setTrip(form, trip) {
    form.querySelectorAll('[data-trip]').forEach(button => {
      const active = button.dataset.trip === trip;
      button.setAttribute('aria-pressed', String(active));
    });
    const tripInput = form.querySelector('[name="tripType"]');
    if (tripInput) tripInput.value = trip;
    const returnField = form.querySelector('[data-return-field]');
    const returnInput = form.querySelector('[name="returnDate"]');
    if (returnField && returnInput) {
      const show = trip === 'Round Trip';
      returnField.hidden = !show;
      returnInput.required = show;
      if (!show) returnInput.value = '';
    }
  }

  document.querySelectorAll('[data-booking-form]').forEach(form => {
    form.querySelectorAll('[data-trip]').forEach(button => {
      button.addEventListener('click', () => setTrip(form, button.dataset.trip));
    });
    setTrip(form, form.querySelector('[name="tripType"]')?.value || 'One Way');

    const params = new URLSearchParams(window.location.search);
    const vehicle = params.get('vehicle');
    const vehicleSelect = form.querySelector('[name="vehicle"]');
    const matchingVehicle = Array.from(vehicleSelect?.options || []).find(option => option.value === vehicle);
    if (matchingVehicle) vehicleSelect.value = vehicle;
    const service = params.get('service');
    if (service) {
      const notes = form.querySelector('[name="notes"]');
      if (notes) notes.value = `Service enquiry: ${service}`;
      if (/outstation|tourist/i.test(service)) setTrip(form, 'Outstation');
    }

    form.addEventListener('submit', event => {
      event.preventDefault();
      const status = form.querySelector('.form-status');
      if (!window.SRValidation.validateForm(form)) {
        status.textContent = 'Please review the highlighted fields.';
        status.className = 'form-status error';
        return;
      }
      const data = Object.fromEntries(new FormData(form).entries());
      const lines = [
        'Hello SR CABS, I would like to enquire about a cab.',
        '',
        `Trip: ${data.tripType}`,
        `Pickup: ${data.pickup}`,
        `Drop: ${data.drop}`,
        `Travel date: ${formatDate(data.travelDate)}`,
        `Travel time: ${data.travelTime}`
      ];
      if (data.tripType === 'Round Trip') lines.push(`Return date: ${formatDate(data.returnDate)}`);
      lines.push(
        `Vehicle preference: ${data.vehicle}`,
        `Passengers: ${data.passengers}`,
        `Passenger name: ${data.passengerName}`,
        `Mobile: ${data.phone}`
      );
      if (data.email) lines.push(`Email: ${data.email}`);
      if (data.notes) lines.push(`Notes: ${data.notes}`);
      lines.push('', 'Please confirm availability and the final quotation. I understand this is an enquiry, not a confirmed booking.');
      status.textContent = 'Opening WhatsApp with your enquiry. Availability and booking are confirmed only by SR CABS.';
      status.className = 'form-status success';
      openWhatsApp(lines.join('\n'));
    });
  });

  document.querySelectorAll('[data-contact-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const status = form.querySelector('.form-status');
      if (!window.SRValidation.validateForm(form)) {
        status.textContent = 'Please review the highlighted fields.';
        status.className = 'form-status error';
        return;
      }
      const data = Object.fromEntries(new FormData(form).entries());
      const message = [
        'Hello SR CABS, I have a travel enquiry.',
        '',
        `Name: ${data.name}`,
        `Mobile: ${data.phone}`,
        `Email: ${data.email || 'Not supplied'}`,
        `Service: ${data.service}`,
        `Message: ${data.message}`,
        '',
        'Please contact me to discuss availability and a quotation.'
      ].join('\n');
      status.textContent = 'Opening WhatsApp. Your enquiry will be sent only when you tap Send in WhatsApp.';
      status.className = 'form-status success';
      openWhatsApp(message);
    });
  });

  document.querySelectorAll('[data-price-tab]').forEach(button => {
    button.addEventListener('click', () => {
      const target = button.dataset.priceTab;
      const section = button.closest('[data-pricing]');
      section.querySelectorAll('[data-price-tab]').forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
      section.querySelectorAll('[data-price-panel]').forEach(panel => { panel.hidden = panel.dataset.pricePanel !== target; });
    });
  });

  document.querySelectorAll('[data-vehicle-choice]').forEach(button => {
    button.addEventListener('click', () => {
      const section = button.closest('[data-pricing]');
      const vehicle = button.dataset.vehicleChoice;
      section.dataset.activeVehicle = vehicle;
      section.querySelectorAll('[data-vehicle-choice]').forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
      section.querySelectorAll('.price-card').forEach(card => { card.dataset.vehicle = vehicle; });
      section.querySelectorAll(`.${vehicle}-col`).forEach(cell => cell.classList.add('is-selected'));
      section.querySelectorAll(`.${vehicle === 'sedan' ? 'suv' : 'sedan'}-col`).forEach(cell => cell.classList.remove('is-selected'));
    });
  });

  document.querySelectorAll('[data-book-package]').forEach(button => {
    button.addEventListener('click', () => {
      const section = button.closest('[data-pricing]');
      const selectedVehicle = section?.dataset.activeVehicle || button.dataset.vehicle || 'sedan';
      const vehicle = selectedVehicle === 'suv' ? 'SUV' : selectedVehicle === 'sedan' ? 'Sedan' : selectedVehicle;
      const packageName = button.dataset.bookPackage;
      const message = [
        'Hello SR CABS, I would like to enquire about this tariff package:',
        '',
        `Vehicle category: ${vehicle}`,
        `Package: ${packageName}`,
        '',
        'Please confirm availability and share the final quotation, including any applicable GST, tolls, parking, permits, and driver bata. I understand this enquiry is not a confirmed booking.'
      ].join('\n');
      openWhatsApp(message);
    });
  });

  document.querySelectorAll('[data-whatsapp-enquiry]').forEach(link => {
    link.addEventListener('click', event => {
      if (link.dataset.whatsappEnquiry) {
        event.preventDefault();
        openWhatsApp(link.dataset.whatsappEnquiry);
      }
    });
  });
})();
