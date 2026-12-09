// Full Moons: a countdown to the next one, and this year's list, in
// Seattle time. Calculations live in js/sky.js.

function formatLongDate(date) {
  return date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: TIME_ZONE });
}

function formatShortDate(date) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: TIME_ZONE });
}

// Days, hours and minutes until a moment, as countdown parts.
function countdownParts(target, now) {
  const minutes = Math.max(0, Math.floor((target - now) / 60000));
  return [
    { n: Math.floor(minutes / 1440), unit: "day" },
    { n: Math.floor((minutes % 1440) / 60), unit: "hour" },
    { n: minutes % 60, unit: "minute" },
  ];
}

function renderFullMoons(now) {
  const year = seattleParts(now).year;
  let next = nextFullMoon(now);

  function tick() {
    const current = new Date();
    // Once the full Moon passes, move on to the following one.
    if (next && current >= next) next = nextFullMoon(current);
    if (!next) return;
    document.getElementById("next-date").textContent = `${formatLongDate(next)} at ${formatTime(next)}`;
    document.getElementById("countdown").innerHTML = countdownParts(next, current)
      .map((p) => `<span class="count"><span class="num">${p.n}</span> ${p.unit}${p.n === 1 ? "" : "s"}</span>`)
      .join("");
  }
  tick();
  setInterval(tick, 30 * 1000);

  document.getElementById("fm-title").textContent = `Full Moons in ${year}`;
  document.getElementById("fm-list").innerHTML = fullMoonsInYear(year).map((date) => {
    const state = next && date.getTime() === next.getTime() ? "is-next" : date < now ? "is-past" : "";
    return `<li class="${state}">
      <span class="fm-date">${formatShortDate(date)}</span>
      <span class="fm-time">${formatTime(date)}</span>
      ${state === "is-next" ? '<span class="visually-hidden">(next)</span>' : ""}
    </li>`;
  }).join("");
}
