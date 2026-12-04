[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/karistbgooss/submit-news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/karistbgooss/submit-news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

# Sum up 3 December's world news in one image

Entry for the make.fun bounty "Sum up 3 December's world news in one image".

The program (`main.ts`, Node 22, standard library only) copies `entry.png`
to `/output/entry.png`. The image is a newspaper front page — "The World in
One Day", Thursday 3 December 2026 — with six stories and a numbers panel:

1. Kim Jong Un in Beijing for his first state visit to China in 44 years
   (Xi's lavish welcome at the Great Hall of the People; talks pledge
   closer ties) — CNN, AP, Le Monde, Korea JoongAng Daily
2. Russian drones hit central Kyiv by the National Opera; the German
   embassy is damaged and 24 are killed across Ukraine — Reuters, ZMINA, BBC
3. At least 224 dead as a migrant boat from Senegal capsizes off
   Mauritania; 171 of 395 aboard survive — BBC, IOM, Wikipedia
4. Congress passes the Epstein Files Transparency Act II: House 419–4,
   Senate by unanimous consent; survivors can now sue for withheld files
   — AP, Wall Street Journal, New York Post
5. India's Lok Sabha passes the Delimitation Bill 363–166; the house
   grows to 850 seats with a 33% quota for women — The Hindu BusinessLine,
   SCC Times, Jagran Josh
6. Warren Buffett, Berkshire Hathaway's "Oracle of Omaha", dies at 96;
   tributes from Obama, Gates and Cook — Berkshire Hathaway, Reuters,
   Barron's

The numbers panel repeats the day's figures: 224 dead off Mauritania,
419–4 in the House, 363–166 in the Lok Sabha, 96 years old.

Render the image: `python3 render.py` (headless Chromium from the
Playwright cache, local only; the PNG is then quantised to a 256-colour
palette, which keeps it legible at a third of the bytes).
Run the entry: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

Gate check (local): PNG, 1024x1024, 62,566 bytes — inside the 1 MiB and
1024x1024 caps. The program only copies the file, so two runs write
identical bytes.
