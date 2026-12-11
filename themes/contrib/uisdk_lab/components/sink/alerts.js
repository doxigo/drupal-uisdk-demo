Drupal.behaviors.sinkTripAlerts = {
  attach(context) {
    for (const alerts of once('sink-trip-alerts', '.sink-stage .fm-alerts', context)) {
      for (const group of alerts.querySelectorAll('ui-checkbox-group')) {
        group.addEventListener('valuechange', event => {
          group.querySelector('[data-selected-count]').textContent = event.detail.value.length;
        });
      }
      const showSaved = saved => {
        alerts.querySelector('[data-saved]').hidden = !saved;
        alerts.querySelector('[data-unsaved]').hidden = saved;
      };
      alerts.querySelector('ui-switch').addEventListener('checkedchange', () => showSaved(false));
      alerts.querySelector('ui-button').addEventListener('action', event => {
        // Simulate the asynchronous save performed by the Sink demo.
        event.detail.waitUntil(new Promise(resolve => setTimeout(resolve, 900)).then(() => showSaved(true)));
      });
    }
  },
};
