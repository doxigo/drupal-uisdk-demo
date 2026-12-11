Drupal.behaviors.sinkHotelRequests = {
  attach(context) {
    for (const field of once('sink-hotel-requests', '.sink-stage .fm-req', context)) {
      const control = field.querySelector('ui-textarea');
      const limit = control.querySelector('textarea').maxLength;
      const count = field.querySelector('.fm-req-count');
      const suggestions = field.querySelectorAll('[data-suggestion]');
      function update(note) {
        count.textContent = note.length + '/' + limit;
        count.toggleAttribute('data-full', note.length >= limit - 20);
        for (const button of suggestions) button.disabled = note.includes(button.dataset.suggestion);
      }
      control.addEventListener('valuechange', event => update(event.detail.value));
      for (const button of suggestions) {
        button.addEventListener('click', () => {
          control.value = (control.value.trim() + ' ' + button.dataset.suggestion + '.').trim().slice(0, limit);
          update(control.value);
        });
      }
    }
  },
};
