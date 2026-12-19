(function () {
  'use strict';
  const messages = {
    required: 'Please complete this field.',
    email: 'Enter a valid email address.',
    phone: 'Enter a valid 10-digit mobile number.',
    date: 'Choose today or a future date.',
    returnDate: 'Return date must be on or after the travel date.',
    password: 'Use at least 8 characters.',
    match: 'Passwords do not match.'
  };

  function todayISO() {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().split('T')[0];
  }

  function errorNode(field) {
    const group = field.closest('.field');
    if (!group) return null;
    let node = group.querySelector('.field-error');
    if (!node) {
      node = document.createElement('span');
      node.className = 'field-error';
      group.appendChild(node);
    }
    node.id = `${field.id || field.name}-error`;
    field.setAttribute('aria-describedby', node.id);
    return node;
  }

  function setError(field, message) {
    const node = errorNode(field);
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (node) node.textContent = message || '';
    return !message;
  }

  function validate(field) {
    if (field.disabled || field.closest('[hidden]')) return setError(field, '');
    const value = field.value.trim();
    if (field.required && !value) return setError(field, messages.required);
    if (field.type === 'checkbox' && field.required && !field.checked) return setError(field, messages.required);
    if (!value && field.type !== 'checkbox') return setError(field, '');
    if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return setError(field, messages.email);
    if (field.dataset.validate === 'phone' && !/^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(value.replace(/\s/g, ''))) return setError(field, messages.phone);
    if (field.type === 'number' && ((field.min !== '' && Number(value) < Number(field.min)) || (field.max !== '' && Number(value) > Number(field.max)))) return setError(field, `Enter a number from ${field.min} to ${field.max}.`);
    if (field.type === 'date' && field.dataset.future !== 'false' && value < todayISO()) return setError(field, messages.date);
    if (field.name === 'returnDate') {
      const start = field.form.querySelector('[name="travelDate"]');
      if (start && start.value && value < start.value) return setError(field, messages.returnDate);
    }
    if (field.type === 'password' && field.minLength > 0 && value.length < field.minLength) return setError(field, messages.password);
    if (field.dataset.match) {
      const other = field.form.querySelector(`[name="${field.dataset.match}"]`);
      if (other && value !== other.value) return setError(field, messages.match);
    }
    return setError(field, '');
  }

  function validateForm(form) {
    const fields = Array.from(form.querySelectorAll('input, select, textarea')).filter(el => el.type !== 'hidden' && el.type !== 'submit');
    const results = fields.map(validate);
    const valid = results.every(Boolean);
    if (!valid) {
      const first = fields.find(field => field.getAttribute('aria-invalid') === 'true');
      if (first) first.focus();
    }
    return valid;
  }

  document.addEventListener('input', event => {
    const field = event.target;
    if (field.matches('[aria-invalid="true"]')) validate(field);
  });
  document.addEventListener('change', event => {
    if (event.target.matches('input, select, textarea')) validate(event.target);
  });
  document.querySelectorAll('input[type="date"][data-future="true"]').forEach(input => { input.min = todayISO(); });

  window.SRValidation = { validate, validateForm, setError, todayISO };
})();
