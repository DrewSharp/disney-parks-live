(function () {
  // Match the 07:00–19:00 Eastern daytime window in Magic Window.
  // The TV board already has a timezone conversion for older browsers.
  var formatter;
  if (typeof eastern !== 'function') {
    try {
      formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        hour: 'numeric',
        hour12: false
      });
    } catch (error) {
      return;
    }
  }

  function updateDaytime() {
    var now = new Date();
    var hour = formatter ? parseInt(formatter.format(now), 10) : eastern(now).getUTCHours();
    var daytime = hour >= 7 && hour < 19;
    var body = document.body;
    if (daytime === body.hasAttribute('data-daytime-magic')) return;
    if (daytime) body.setAttribute('data-daytime-magic', '');
    else body.removeAttribute('data-daytime-magic');
  }

  updateDaytime();
  setInterval(updateDaytime, 15000);
  document.addEventListener('visibilitychange', updateDaytime);
})();
