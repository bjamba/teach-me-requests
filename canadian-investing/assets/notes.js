// Notes widget — auto-saves to localStorage. Namespaced as cinv_notes_<pageKey>.
(function () {
  function init() {
    var widgets = document.querySelectorAll('[data-notes-key]');
    widgets.forEach(function (w) {
      var key = 'cinv_notes_' + w.getAttribute('data-notes-key');
      var ta = w.querySelector('textarea');
      var ind = w.querySelector('.saved-indicator');
      if (!ta) return;
      try {
        var saved = localStorage.getItem(key);
        if (saved) ta.value = saved;
      } catch (e) {}
      var t = null;
      ta.addEventListener('input', function () {
        if (ind) ind.textContent = 'Saving…';
        clearTimeout(t);
        t = setTimeout(function () {
          try { localStorage.setItem(key, ta.value); } catch (e) {}
          if (ind) ind.textContent = 'Saved · ' + new Date().toLocaleTimeString();
        }, 350);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

// Mark lesson complete helper
function markLessonComplete(lessonId) {
  try {
    var key = 'cinv_progress';
    var prog = JSON.parse(localStorage.getItem(key) || '{}');
    prog[lessonId] = { completed: true, at: new Date().toISOString() };
    localStorage.setItem(key, JSON.stringify(prog));
    var btn = document.querySelector('[data-mark-complete]');
    if (btn) btn.textContent = '✓ Marked complete';
    if (window.confetti) {
      window.confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
    }
  } catch (e) {}
}
