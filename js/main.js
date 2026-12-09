// Starts the page once the scripts have loaded.

(function start() {
  const now = new Date();
  if (typeof Astronomy === "undefined") {
    document.getElementById("summary").textContent =
      "The sky calculations could not load. Please refresh the page.";
    return;
  }
  const tonight = renderTonight(now);
  renderFullMoons(now);
  buildMonth(now);
  addWeather(tonight);
})();
