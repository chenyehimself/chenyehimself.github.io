// Scroll fade-ins. The head snippet adds .js-motion only when motion is allowed.
(function () {
  var root = document.documentElement;
  window.__motionReady = true;
  if (!root.classList.contains("js-motion")) return;

  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  // Stagger siblings that share a grid so cards arrive one after another.
  items.forEach(function (el) {
    var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) {
      return c.classList.contains("reveal");
    });
    var index = siblings.indexOf(el);
    if (siblings.length > 1 && index > 0) {
      el.style.setProperty("--reveal-delay", Math.min(index, 4) * 90 + "ms");
    }
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  items.forEach(function (el) { observer.observe(el); });

  // Clear the stagger once a card has arrived so hover responds instantly.
  document.addEventListener("transitionend", function (e) {
    if (e.target.classList && e.target.classList.contains("is-visible")) {
      e.target.style.removeProperty("--reveal-delay");
    }
  });
})();
