# SkyVote launch requirements

What the first version of SkyVote must do. Phase one covers full moons only.

## Audience

- **Site visitors:** friends and curious stargazers. Plain language, no jargon in the main text. Technical terms belong in a "learn more" section, if anywhere.
- **Recruiters on GitHub:** they care that I shipped and kept going. The repo stays tidy, the commit history clear and the README easy to skim.

## Must-haves

1. **Next full moon.** A page showing the next full moon with a countdown.
   - *Done when:* the page shows the date of the next full moon and a countdown to it, and switches to the following full moon once it passes.
2. **This year's full moons.** A list of this year's full moons with their dates.
   - *Done when:* every full moon in the current year is listed, and each date matches the cited source.
3. **Names and stories.** Each full moon's traditional name and a short story behind it.
   - *Done when:* every full moon in the list has a traditional name and a short story.
4. **Date source.** A link to the source for the dates, such as NASA or the US Naval Observatory.
   - *Done when:* the site links to the source used for the dates, and the link works.
5. **Static site.** No logins, accounts or AI chat yet.
   - *Done when:* the site is plain files with no backend, and has no login, sign-up or AI chat anywhere.
6. **Privacy.** No cookies or data collection at launch, plus a short privacy page saying so.
   - *Done when:* the browser shows no cookies set, the site loads no trackers or analytics, and a privacy page saying so is linked from the site.
7. **Original stories.** Moon name stories written in my own words, with sources credited.
   - *Done when:* every story is my own writing, not copied, and credits at least one source.

## Content rules

- **Astronomy, not astrology.** All facts must be scientifically accurate.
- **Facts need sources.** No invented dates, figures or stories. Anything unverified is flagged until checked.

## Next feature: planets you can see tonight

Chosen by community vote. Uses a fixed default location for now so results can be checked for accuracy: Seattle, WA (47.61° N, 122.33° W, Pacific time).

1. **Tonight card.** A card at the top of the calendar page listing all seven planets for tonight in Seattle: whether each can be seen with the naked eye, and the best time to look. Uranus is labelled as very faint, with a telescope recommended. Neptune is labelled as needing a telescope.
   - *Done when:* the card shows all seven planets for tonight, and the results for a sample of nights match a cited source such as NASA or the US Naval Observatory.
2. **Day panel.** Clicking a calendar day opens a panel with the same planet details for that night. It uses astronomy only, with no weather.
   - *Done when:* the panel opens for any day with a mouse or keyboard, and works alongside the existing phase tooltips.
3. **Weather on the Tonight card.** The card uses the cloud forecast from the National Weather Service (api.weather.gov) to say whether clouds are likely to block the view. It is labelled as a forecast and credits the source.
   - *Done when:* the card shows tonight's cloud forecast with a credit, and still shows the astronomy results if the weather service fails to respond.
4. **Planet data.** Planet positions are calculated in the browser with Astronomy Engine (MIT license), kept in the repo as a single file with no build tools.
   - *Done when:* the library file is in the repo with its license, and its results for Seattle match a cited source.
5. **Privacy update.** The privacy page says the visitor's browser asks the National Weather Service for the forecast, so that service sees the visitor's IP address. SkyVote itself still sets no cookies and collects no data.
   - *Done when:* the privacy page names the weather service and explains what it can see.

**To confirm with a source:** what counts as "visible to the naked eye" (how high above the horizon, how dark the sky, how bright the planet).

**Not in this feature:** the visitor's own location (comes later), weather on calendar days other than tonight, and a sky map.

## Out of scope for launch

- Meteor showers
- Eclipses
- AI chat
- User accounts
- Voting on the site (voting happens on LinkedIn and Instagram)
