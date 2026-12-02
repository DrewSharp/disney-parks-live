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

  var content = document.getElementById('content');
  var label = document.getElementById('label');
  var rails = document.querySelectorAll('.daytime-magic');
  if ((!content && !label) || !rails.length) return;

  var strip = document.createElement('div');
  strip.className = 'daytime-magic-strip';
  strip.setAttribute('aria-hidden', 'true');
  if (content) content.parentNode.insertBefore(strip, content);
  else label.appendChild(strip);

  for (var i = 0; i < rails.length; i++) strip.appendChild(rails[i]);

  var magicWindow = document.getElementById('magicWindow');
  if (magicWindow) {
    var windowStrip = strip.cloneNode(true);
    windowStrip.className = 'daytime-magic-strip daytime-magic-window';
    var effectsButton = document.getElementById('magicEffects');
    var showButton = document.getElementById('magicShow');
    var controls = document.getElementById('magicControls');

    magicWindow.insertBefore(windowStrip, document.getElementById('magicInfo'));

    function updateWindowEffects() {
      if (magicWindow.hidden) clearInterval(windowTimer);
      var enabled = !magicWindow.hidden && effectsButton.textContent === 'Effects: on'
        && showButton.textContent === 'Night show';
      if (enabled && !windowStrip.hasAttribute('data-effects-on')) {
        windowStrip.setAttribute('data-effects-on', '');
      } else if (!enabled && windowStrip.hasAttribute('data-effects-on')) {
        windowStrip.removeAttribute('data-effects-on');
      }
    }

    var windowTimer;
    document.getElementById('magicOpen').addEventListener('click', function () {
      // The canvas updates the night-show countdown on its next frame.
      windowStrip.removeAttribute('data-effects-on');
      clearInterval(windowTimer);
      windowTimer = setInterval(updateWindowEffects, 250);
    });
    controls.addEventListener('click', function () {
      windowStrip.removeAttribute('data-effects-on');
      if (magicWindow.hidden) clearInterval(windowTimer);
    });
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
