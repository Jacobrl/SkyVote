# Sources

Every website used for SkyVote. Cards in this folder cite these IDs.
Pages in the Moon phases table were read on 2026-11-20. Pages in the
planets table were read on 2026-12-09.

## Moon phases

| ID | Title | Publisher | URL |
|---|---|---|---|
| `usno` | Phases of the Moon (data API) | US Naval Observatory | https://aa.usno.navy.mil/data/MoonPhases |
| `britannica` | Lunar phase | Encyclopaedia Britannica | https://www.britannica.com/science/lunar-phases |
| `nasa` | Moon Phases | NASA Science | https://science.nasa.gov/moon/moon-phases/ |
| `lpi` | Sky Tellers: Moon Phases | Lunar and Planetary Institute (USRA) | https://www.lpi.usra.edu/education/skytellers/moon-phases/ |
| `catalina` | Moon Phases | Catalina Sky Survey, University of Arizona | https://catalina.lpl.arizona.edu/moon-phases |
| `planetary` | The phases of the Moon explained | The Planetary Society | https://www.planetary.org/articles/the-phases-of-the-moon-explained |
| `earthsky` | How to understand moon phases: 4 tips! | EarthSky | https://earthsky.org/moon-phases/understandingmoonphases/ |
| `moongiant` | Today's Moon Phase | MoonGiant | https://www.moongiant.com/phase/today/ |
| `khan` | Phases of the moon (video) | Khan Academy | https://www.khanacademy.org/science/middle-school-earth-and-space-science/x87d03b443efbea0a:the-earth-sun-moon-system/x87d03b443efbea0a:the-moon-and-its-motions/v/phases-of-the-moon |

## Notes on each source

- **`usno`**: Exact UTC times of the main phases for late October to mid
  December 2026, read from the API at
  `https://aa.usno.navy.mil/api/moon/phases/date?date=2026-10-20&nump=8`.
  These times were in `js/calendar.js` until 2026-12-09, when the site
  switched to calculating phases with `astronomy-engine`. The API response does not state a
  time zone, but the "Time Format" note on the USNO Moon Phases page says
  its times are in Universal Time (UTC). Confirmed 2026-11-20.
- **`britannica`**: Short article by the Britannica editors, last revised
  by Erik Gregersen (2026-11-09). Used for the eight phases, the
  Sun-Earth-Moon positions and roughly how much of the Moon is lit. Also
  the basis for the calendar's hover tooltips.
- **`nasa`**: Used for the day and night sides, each phase, rise and set
  times, earthshine, libration, distance and orbit length.
- **`lpi`**: Used for why phases happen, the hemisphere difference, the
  sidereal and synodic months, eclipses and the "dark side" myth.
  **Left out:** its counts of other planets' moons (for example "61"
  for Jupiter) are out of date.
- **`catalina`**: A phase-of-the-day widget whose text comes from
  EarthSky. Used only for waxing gibbous facts. **Left out:** its
  countdowns and illumination figure only applied on the day it was read.
- **`planetary`**: Article by Kate Howells (2023-04-25). Used for each
  phase, why crescents look curved, why "quarter" is used, and eclipse
  frequency.
- **`earthsky`**: Article by Deborah Byrd (2026-10-25). Used for rising
  and setting directions, the Moon's daily eastward motion and later
  moonrises.
- **`moongiant`**: Used for the major and minor phases, 29.53-day cycle
  and the meaning of "gibbous". **Left out:** its "zodiac moon sign" section
  (astrology), and its illumination numbers and "Moon age" for that day.
- **`khan`**: Video transcript. Used for "half of a half" quarter phases,
  waxing and waning meanings, earthshine and the Moon's effect on tides
  and Earth's tilt. **Left out:** viewer comments below the video, which
  are not reviewed.

## Planets

| ID | Title | Publisher | URL |
|---|---|---|---|
| `nasa-planets` | Planetary Alignments and Planet Parades | NASA Science | https://science.nasa.gov/solar-system/skywatching/planetary-alignments-and-planet-parades |
| `jpl-planets` | Find Planets in the Sky | NASA Jet Propulsion Laboratory | https://www.jpl.nasa.gov/edu/resources/project/find-planets-in-the-sky/ |
| `usno-rst` | Rise, Set, and Twilight Definitions | US Naval Observatory | https://aa.usno.navy.mil/faq/RST_defs |
| `nws-api` | API Web Service | National Weather Service | https://www.weather.gov/documentation/services-web-api |
| `nws-gridpoints` | Gridpoints | National Weather Service | https://weather-gov.github.io/api/gridpoints |
| `nws-terms` | Forecast Terms | National Weather Service | https://www.weather.gov/ppg/forecast_terms |
| `astronomy-engine` | Astronomy Engine | Don Cross (GitHub: cosinekitty) | https://github.com/cosinekitty/astronomy |
| `jpl-horizons` | Horizons System (API) | NASA Jet Propulsion Laboratory | https://ssd.jpl.nasa.gov/api/horizons.api |
| `nws-privacy` | Privacy Policy | National Weather Service | https://www.weather.gov/privacy |
| `nasa-stargaze` | How to Find Good Places to Stargaze | NASA Science | https://science.nasa.gov/solar-system/how-to-find-good-places-to-stargaze/ |
| `nps-stargaze` | Stargaze | National Park Service | https://www.nps.gov/subjects/nightskies/stargaze.htm |
| `time-stargaze` | Best Destinations for Stargazing | TIME (from Travel + Leisure) | https://time.com/3817322/best-destinations-stargazing/ |

### Notes on each planets source

- **`nasa-planets`**: Article by Preston Dyches (2025-02-04, page last
  updated 2025-02-28). Used for the five naked-eye planets, Uranus and
  Neptune needing a telescope, how high a planet must be, Mercury's short
  viewing windows and the ecliptic.
- **`jpl-planets`**: Student project guide (last updated 2024-09-27).
  Used for Uranus and Neptune, Mercury near sunset, planets that are only
  up in daytime, and the brightest planets. **Left out:** the hands-on
  activity steps.
- **`usno-rst`**: Used for the three twilight stages (Sun 6, 12 and 18
  degrees below the horizon) and the limits on rise and set accuracy.
- **`nws-api`**: Used to plan the Tonight card's weather. No API key is
  needed today, but the page says one will be required in the future. It
  requires apps to identify themselves with a User-Agent. Its data is open and
  free to use. The rate limit is not published. Checked on 2026-12-09 that
  it allows calls from any website (`access-control-allow-origin: *`) and
  that Seattle (47.61, -122.33) maps to grid `SEW/125,68`, time zone
  `America/Los_Angeles`.
- **`nws-gridpoints`**: Used for the `skyCover` forecast layer: the
  percent of the sky covered by cloud. Each value covers a time range
  (start time plus a length, such as `PT1H`). Equal values next to each
  other are merged into one longer range, and a value can be `null`. The
  live data on 2026-12-09 gave the unit as `wmoUnit:percent`.
- **`nws-terms`**: Used for the forecast sky words (clear, mostly clear,
  partly cloudy, mostly cloudy, cloudy) and the cloud amounts, in eighths
  of the sky, that each one means.
- **`astronomy-engine`**: The library planned for planet positions.
  MIT license (checked in its `LICENSE` file). Its README says results
  are accurate to within 1 arcminute and are tested against NOVAS, JPL
  Horizons and other ephemeris data. Its browser file is
  `astronomy.browser.min.js`. Functions planned for use: `Observer`,
  `SearchRiseSet`, `Horizon` (height above the horizon and direction) and
  `Illumination` (brightness). npm version checked: 2.1.19.
  Moon phase times checked on 2026-12-09 against all 50 phases in 2026
  from the USNO API (`https://aa.usno.navy.mil/api/moon/phases/year?year=2026`):
  every phase name matched and every time was within 1.3 minutes. USNO
  gives times to the minute, so a time shown on the site can differ from
  USNO by 1 minute.
  Full Moons checked the same day: all 12 in 2027 matched USNO within
  1.2 minutes, and the site's 2026 list (13 full Moons, Seattle dates)
  matched USNO's dates exactly. Three 2026 times show 1 minute later than
  USNO (Jun 29, Aug 27, Nov 24).
- **`nasa-stargaze`**: Article by Preston Dyches (2021-07-28, page last
  updated 2026-11-09). Used for picking a dark spot, safety and access at
  night, and letting your eyes adjust. **Left out:** it names no places
  in Washington State.
- **`nps-stargaze`**: Page last updated 2025-07-24. Used for red lights
  and letting your eyes adjust. Lists Olympic National Park under
  Washington, without the mark it uses for certified dark sky places.
  **Left out:** its parks in other states.
- **`time-stargaze`**: Article by Lindsey Olander (2015-04-28). **Left
  out:** all of it. None of its 12 places are in Washington State or the
  Pacific Northwest.
- **Could not read:** https://www.darkskymap.com/ (the page only loads
  in a browser that runs scripts) and
  https://www.lonelyplanet.com/articles/best-stargazing-usa (the site
  refused the request). Nothing from them is used.
- **`jpl-horizons`**: Used to check the Tonight card's planet positions.
  On 2026-12-09, Venus, Jupiter and Saturn as seen from Seattle (47.61,
  -122.33) at 02:00, 06:00, 10:00 and 14:00 UTC on 2026-12-10 matched
  Astronomy Engine to within 0.01 degrees whenever the planet was above
  the horizon. Below the horizon the two differ by up to about 0.4
  degrees because they bend light differently there, which does not
  affect the card.
- **`nws-privacy`**: Used for the privacy page: what the National
  Weather Service logs for each request (date and time, IP address,
  browser and operating system type, and more). The page does not mention
  api.weather.gov by name, so we assume its general policy covers the API.

## Moon names

Pages in this table were read on 2026-12-10.

| ID | Title | Publisher | URL |
|---|---|---|---|
| `almanac` | Full Moon Names for 2026 | The Old Farmer's Almanac | https://www.almanac.com/content/full-moon-names |
| `history` | How Full Moons Got Their Names | History.com | https://www.history.com/articles/full-moons-naming-native-american |
| `rmg` | What are the names of the full moons throughout the year? | Royal Museums Greenwich | https://www.rmg.co.uk/stories/topics/what-are-names-full-moons-throughout-year |

### Notes on each Moon names source

- **`almanac`**: Article by Catherine Boeckmann (dated 2026-08-27). Used
  for each month's name and reason, the people it credits for each name,
  Jonathan Carver recording names in the 1760s, the Harvest Moon rule
  (closest full Moon to the September equinox; September's becomes the
  Corn Moon when the Harvest Moon falls in October), the Blue Moon
  definitions, and Wolf Moon most likely coming from Europe. **Left
  out:** most of its long lists of other names per month, and reader
  comments. Its main text says Blue Moons come about every 2.5 years; an
  editors' reply in the comments says about every 33 months.
- **`history`**: Article by Dave Roos (published 2026-06-26, updated
  2026-06-29). Used for Native peoples naming lunar months rather than
  full Moons, Carver's 1778 book as the source of most modern names (and
  that it is unclear where he got them), Peter Jones recording Ojibwe
  month names in 1861, The Old Farmer's Almanac first printing a full
  list in 1964, and Wolf Moon most likely coming from Europe. **Left
  out:** its linked pages, which were not read. It does not mention the
  Maine Farmers' Almanac, so the common claim that the names came from
  that almanac in the 1930s is not used.
- **`rmg`**: No author or date shown. Used for the Harvest Moon helping
  farmers work late, the Hunter's Moon being the full Moon after the
  Harvest Moon, the two Beaver Moon explanations and both Blue Moon
  definitions. **Left out:** its statement that the names in general
  came from Native American culture is broader than the other two
  sources, so the site follows the other two where they differ.
- **Not used:** a NASA page on Moon names. The two NASA URLs tried
  returned "not found", so nothing from NASA is used for names.
