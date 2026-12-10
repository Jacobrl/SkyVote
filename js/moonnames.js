// Traditional full Moon names and the short story behind each one.
//
// Every story below was drafted with Claude Code from the sources in
// docs/knowledge/sources.md (Moon names table) and approved by Jacob on
// 2026-12-10 (must-have 7).
//
// Sources, by ID from docs/knowledge/sources.md:
// - almanac: The Old Farmer's Almanac, "Full Moon Names for 2026"
// - history: History.com, "How Full Moons Got Their Names"
// - rmg: Royal Museums Greenwich, "What are the names of the full moons
//   throughout the year?"
// The fact cards behind these stories are in docs/knowledge/moon-names.md.

const MOON_NAMES = {
  wolf: {
    name: "Wolf Moon",
    story: "Named for wolves howling through the long winter nights. It is often listed as a Native American name, but The Old Farmer's Almanac and History.com both say it most likely came from Europe with English settlers. Wolves howl to keep in touch with their pack and mark their ground, not just because they are hungry.",
    sources: ["almanac", "history"],
  },
  snow: {
    name: "Snow Moon",
    story: "February often brings more snow than any other winter month. Jonathan Carver, a colonial explorer who travelled among the Dakota people in the 1760s, wrote this name down, though it is not clear which people he heard it from. Some peoples called it the Hunger Moon, because food was hard to find.",
    sources: ["almanac", "history"],
  },
  worm: {
    name: "Worm Moon",
    story: "As the ground thaws, worms start to appear. Sources disagree on which worms: many say earthworms in the softening soil, but Jonathan Carver wrote that it meant beetle larvae crawling out of tree bark. The Ojibwe called this time the Sugar Moon, when maple sap starts to run.",
    sources: ["almanac", "history", "rmg"],
  },
  pink: {
    name: "Pink Moon",
    story: "The Moon does not turn pink. The name comes from moss pink, a wild phlox that is one of the first flowers to bloom in spring. Sources do not agree on who first used the name.",
    sources: ["almanac", "history", "rmg"],
  },
  flower: {
    name: "Flower Moon",
    story: "By May, flowers are blooming almost everywhere. Several peoples, including the Algonquin, Ojibwe and Dakota, named this time of year for flowers. The Dakota and Lakota also called it the Planting Moon.",
    sources: ["almanac", "history", "rmg"],
  },
  strawberry: {
    name: "Strawberry Moon",
    story: "Wild strawberries are ripe for picking in June. This is one of the best-recorded Native names: the Ojibwe, Dakota, Lakota and others used it, and the Ojibwe writer Peter Jones wrote it down in 1861.",
    sources: ["almanac", "history", "rmg"],
  },
  buck: {
    name: "Buck Moon",
    story: "By July, the new antlers on male deer, called bucks, are in full growth. Jonathan Carver recorded the name in the 1760s. The Ojibwe and Algonquin called it the Raspberry Moon instead.",
    sources: ["almanac", "history", "rmg"],
  },
  sturgeon: {
    name: "Sturgeon Moon",
    story: "Lake sturgeon, a large fish of the Great Lakes and nearby rivers, were easiest to catch around this time and were an important food. Jonathan Carver recorded the name in the 1760s. The Anishinaabe called it the Ricing Moon, the time to gather wild rice.",
    sources: ["almanac", "history", "rmg"],
  },
  corn: {
    name: "Corn Moon",
    story: "Corn is ready to harvest at the end of summer. Jonathan Carver recorded the name in the 1760s. In most years, September's full Moon is also the Harvest Moon. When the Harvest Moon falls in October instead, September's full Moon keeps the name Corn Moon.",
    sources: ["almanac", "history", "rmg"],
  },
  harvest: {
    name: "Harvest Moon",
    story: "The Harvest Moon is the full Moon closest to the start of autumn (the September equinox), so it can land in September or October. Its light helped farmers keep working into the evening at harvest time. It is one of the few Moon names set by the sky, not by the month.",
    sources: ["almanac", "history", "rmg"],
  },
  hunter: {
    name: "Hunter's Moon",
    story: "The Hunter's Moon is the full Moon after the Harvest Moon. Animals had fattened up for winter and the fields were cut bare, so it was a time to hunt and store food. Jonathan Carver called October's Moon the Travelling Moon, when the Dakota and other peoples moved to their winter grounds.",
    sources: ["almanac", "history", "rmg"],
  },
  beaver: {
    name: "Beaver Moon",
    story: "By November, beavers have finished getting ready for winter and settled into their lodges. Sources disagree on the rest: some say it was the time to set beaver traps, others that it is named for the beavers' own work. Jonathan Carver recorded the name in the 1760s.",
    sources: ["almanac", "history", "rmg"],
  },
  cold: {
    name: "Cold Moon",
    story: "Winter takes hold and the nights are long. The Old Farmer's Almanac calls it a Mohawk name, but Jonathan Carver used it for January instead. The Mohican called it the Long Night Moon.",
    sources: ["almanac", "history", "rmg"],
  },
  blue: {
    name: "Blue Moon",
    story: "When a month has two full Moons, the second is often called a Blue Moon, and the first keeps the month's usual name. It happens about every two and a half years. An older meaning is the third full Moon in a season that has four.",
    sources: ["almanac", "rmg"],
  },
};

// The usual name for each month, January to December.
const MONTH_NAMES = ["wolf", "snow", "worm", "pink", "flower", "strawberry",
  "buck", "sturgeon", "corn", "hunter", "beaver", "cold"];

// Names each full Moon in a year (dates from fullMoonsInYear), following
// The Old Farmer's Almanac:
// - the Harvest Moon is the full Moon closest to the September equinox;
// - the Hunter's Moon is the full Moon after it (Royal Museums Greenwich);
// - a second full Moon in one month is a Blue Moon;
// - otherwise each full Moon takes its month's name, so September's is the
//   Corn Moon whenever the Harvest Moon falls in October.
// Months are Seattle calendar months.
function nameFullMoons(dates, year) {
  const equinox = Astronomy.Seasons(year).sep_equinox.date;
  let harvest = -1;
  dates.forEach((d, i) => {
    if (harvest < 0 || Math.abs(d - equinox) < Math.abs(dates[harvest] - equinox)) harvest = i;
  });
  return dates.map((date, i) => {
    const month = seattleParts(date).month;
    const earlierSameMonth = i > 0 && seattleParts(dates[i - 1]).month === month;
    let key = MONTH_NAMES[month - 1];
    if (i === harvest) key = "harvest";
    else if (i === harvest + 1) key = "hunter";
    else if (earlierSameMonth) key = "blue";
    return { date, ...MOON_NAMES[key] };
  });
}

// The name and story for one full Moon, looked up in its own year.
function fullMoonName(date) {
  const year = seattleParts(date).year;
  return nameFullMoons(fullMoonsInYear(year), year).find((m) => m.date.getTime() === date.getTime());
}
