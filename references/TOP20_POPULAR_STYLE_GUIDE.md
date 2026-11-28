# Style guide: the reference channel's 20 most-viewed shorts (study of 2026-11-28)

Companion to `STYLE_BIBLE.md` (which studied the *latest* 20 shorts on 2026-10-30). This pass ranks the channel's
**most-viewed** shorts and asks what the hits have in common, so we can copy the *craft*, never the content.

## How this was made (read before trusting a number)
- **Ranking**: public data only. All 150 uploads were listed from the channel's Shorts tab; views, likes, publish date
  and length come from each public watch page (read 2026-11-28, ~10:40 UTC).
- **No downloads.** YouTube's Terms of Service do not allow downloading videos without a download button or YouTube's
  permission, so nothing was saved to disk. Each short was opened in a normal browser, the player was seeked, and the
  frames were measured in the page (canvas, 144x256 and 360x640 working size), then thrown away.
  Nothing from these shorts (footage, frames, music, characters) goes into our videos or this repo.
- **Observed** = seen directly on 24 evenly spaced frames per short (contact sheet), plus three 0.25 s "bursts"
  (6 s each, in shorts #1, #2 and the replacement) to see how shots change and move.
- **Measured** = numbers computed in-page from 0.5 s samples (brightness, contrast, saturation, dark share, hue mix,
  edge sharpness, corner vs centre brightness, big colour changes between samples). The stream was 360x640, so fine
  grain and noise are below what this resolution can show.
- **Frame-by-frame pass (added later the same day)**: every frame of all 20 animated shorts was stepped through
  at 30 fps (about 34,700 frames, 240x426 stream, measured at 96x170) to count cuts, dissolves, whip moves, shake,
  motion blur and still frames. 1080p frames of 4 shorts (#1, #4, #5, #13) were zoomed to check shading, outlines,
  textures, grain and depth of field. Results are in **section 13**, which supersedes the cut counts in section 3.
- **Inferred** = my reading of *why* or *how it was likely made*. Marked *(inferred)*.
- Transcripts could not be fetched (YouTube blocks caption downloads from scripts), so this pass says nothing new about
  scripts; see `STYLE_BIBLE.md` for script structure.

## The top 20 by views

| # | Title | Link | Views | Likes | Like rate | Published | Length |
|---|---|---|---|---|---|---|---|
| 1 | The Ancient Jar That Warned an Empire | [VS1Z_Q-Klt8](https://www.youtube.com/shorts/VS1Z_Q-Klt8) | 35.78M | 945,347 | 2.6% | 2026-10-19 | 65s |
| 2 | Why Perfect Railroads Don't Work | [7xS87iActkU](https://www.youtube.com/shorts/7xS87iActkU) | 32.11M | 594,111 | 1.9% | 2026-11-01 | 65s |
| 3 | The Job Nobody Wants in Japan | [0m6G8pDtzNs](https://www.youtube.com/shorts/0m6G8pDtzNs) | 19.19M | 659,113 | 3.4% | 2026-10-21 | 61s |
| 4 | Why Sailors Carried Storm Oil | [Mz72MuPgnGY](https://www.youtube.com/shorts/Mz72MuPgnGY) | 17.14M | 351,920 | 2.1% | 2026-10-30 | 65s |
| 5 | Your Brain's Secret Idea Zone | [PL-Yro2meY4](https://www.youtube.com/shorts/PL-Yro2meY4) | 16.80M | 438,351 | 2.6% | 2026-10-10 | 39s |
| 6 | The Window That Breaks Japan's Gambling Law | [eQR3pgMiUF0](https://www.youtube.com/shorts/eQR3pgMiUF0) | 16.45M | 389,158 | 2.4% | 2026-10-15 | 45s |
| 7 | He Was A Genius #shorts #movie ⚠ | [LUGcyIwlcto](https://www.youtube.com/shorts/LUGcyIwlcto) | 15.88M | 565,840 | 3.6% | 2026-01-27 | 100s |
| 8 | What the Grave Bell Really Meant | [GM9UKnZ6JFw](https://www.youtube.com/shorts/GM9UKnZ6JFw) | 14.18M | 298,618 | 2.1% | 2026-10-23 | 60s |
| 9 | This Shape Saved Roller Coasters | [QlDPMzGmYac](https://www.youtube.com/shorts/QlDPMzGmYac) | 13.95M | 226,131 | 1.6% | 2026-11-05 | 63s |
| 10 | The Instinct That Makes You Crash | [aD73kaL_PtY](https://www.youtube.com/shorts/aD73kaL_PtY) | 12.42M | 225,153 | 1.8% | 2026-11-15 | 59s |
| 11 | The Pink Prison Cell Experiment | [HxqtHI62otM](https://www.youtube.com/shorts/HxqtHI62otM) | 11.88M | 254,815 | 2.1% | 2026-11-03 | 65s |
| 12 | Why Cashiers Keep Winning The Lottery | [VKsamN3Fk4U](https://www.youtube.com/shorts/VKsamN3Fk4U) | 11.17M | 284,212 | 2.5% | 2026-10-22 | 58s |
| 13 | The Burglar Who Only Moved Furniture | [nzbkkEZFM8g](https://www.youtube.com/shorts/nzbkkEZFM8g) | 10.92M | 243,812 | 2.2% | 2026-10-20 | 58s |
| 14 | How One Cart Stopped an Entire Army | [i4hYq1oSXTg](https://www.youtube.com/shorts/i4hYq1oSXTg) | 10.15M | 172,940 | 1.7% | 2026-11-11 | 67s |
| 15 | Levels of Pirate Cannonballs | [lnYLIWP2l-I](https://www.youtube.com/shorts/lnYLIWP2l-I) | 10.10M | 228,845 | 2.3% | 2026-10-18 | 64s |
| 16 | Why the Second Draw Always Wins | [LC8hYwUZ-kU](https://www.youtube.com/shorts/LC8hYwUZ-kU) | 10.09M | 321,586 | 3.2% | 2026-10-26 | 56s |
| 17 | Why Humans Can't Pick Random Numbers | [TgyHSIttwdM](https://www.youtube.com/shorts/TgyHSIttwdM) | 9.73M | 175,364 | 1.8% | 2026-10-13 | 47s |
| 18 | An Unstoppable Spear vs An Unbreakable Shield | [PLe2Gu3FDuA](https://www.youtube.com/shorts/PLe2Gu3FDuA) | 9.67M | 168,032 | 1.7% | 2026-10-17 | 45s |
| 19 | How Mine Salting Worked | [TRUkQ1wbV2E](https://www.youtube.com/shorts/TRUkQ1wbV2E) | 7.48M | 173,694 | 2.3% | 2026-11-13 | 61s |
| 20 | What If Humans Invented Teleportation? | [WbRdDyaPuAU](https://www.youtube.com/shorts/WbRdDyaPuAU) | 7.35M | 201,579 | 2.7% | 2026-10-06 | 54s |

⚠ #7 is **not animation**: it is live-action film footage recapped with a voiceover, from the channel's older era
(January 2026). It was left out of the style study and replaced by the next animated short,
*He Could Spot Winning Tickets Just by Looking* ([DEe0iKH4KIw](https://www.youtube.com/shorts/DEe0iKH4KIw),
6.88M views, 186,970 likes, 2026-10-24, 63 s).

### What the ranking itself says (measured)
- 19 of the top 20 were published between 6 Oct and 15 Nov 2026, i.e. **all hits are the new animated format**. The
  channel has 150 uploads; almost everything before October (meme clips, film recaps) sits far below.
- The two biggest (35.8M, 32.1M) are the most *cinematic* ones (see below), not the most jokey.
- Length sweet spot: 14 of the 19 animated hits are 56-67 s. The 39-47 s ones still reach 9.7-16.8M.
- Like rate 1.6-3.4%. The highest like rates (3.4%, 3.2%) go to relatable-people stories (an office job, a duel),
  not to object/history explainers *(inferred from 19 data points, weak signal)*.
- Topics of the hits: a strange historical object or practice, "why X works that way", a weird law, a psych effect.
  Every title is a curiosity gap that names a concrete thing (jar, window, bell, cart, cell).

## 1. The look in one line (observed)
**Flat 2D cartoon people living in a rich, lit, stylised 3D world, shot like a live-action film with a wide lens.**
The contrast between dead-simple characters and an expensive-looking world is the whole brand.

## 2. Characters (observed)
- Flat 2D, black outline, white or pale round heads, dot eyes, simple brows and mouth; expression changes carry the
  comedy (deadpan, smug grin, shock). Bodies are small with stick limbs.
- Costume is the only real design: hats (top hat, chef hat, police cap, crown, cowboy hat), hair buns, moustaches,
  ties, uniforms. One prop or hat = instant role.
- They receive scene lighting: blue at night, warm in lamp light, in shadow under trees *(observed)*.
- Crowds = the same simple figure repeated (armies, crowds) *(observed in #14, #2)*.
- For us: keep our own character designs; borrow only the rule "simple face + one strong costume cue".

## 3. Camera movement (observed in bursts, supported by measurement)
- **The camera almost never sits still.** In 0.5 s sample pairs no short had more than 1 truly static pair; the
  best-fit motion between samples was mostly a scale change (push-in or pull-out) and secondly a pan.
- **Shot rhythm**: a "big change" (new place, angle or lighting) roughly every **2.3 s** (median; range 1.6-6.4 s).
  The two slowest (#5 and #6, ~3.5-6 s per change) are the dark, moody ones; the fastest are action topics.
- **Inside a shot**: a slow push-in (or slow drift) for 1.5-3 s while the character changes expression.
- **Between shots**, in this order of frequency *(observed in bursts)*:
  1. Whip pan / tilt with heavy directional motion blur that smears into the next scene (#2: tilt from cliff to sky,
     fly across a desert into a station, then a streaky smear into a group shot).
  2. Fly-through or crane move that turns one location into the next (down from a city skyline to a street; up from a
     wall of photos to a grid of tickets).
  3. Short cross-dissolve (~0.25 s) when the place changes completely (ghosted double frames seen in #8, #14, R).
  4. Plain hard cut. **Correction after the frame-by-frame pass:** hard cuts are not rare in the hits. They come about
     every 4-5 s (median 13 per minute), often on a word of the narration (see section 13). `STYLE_BIBLE.md` said
     "hard cuts almost never" for the latest 20; for the most-viewed 20 that does not hold.
- **Openers**: #18 holds one continuous moving shot for its first ~12 s; #1 and #2 open with a big environment move.

## 4. Angles and framing (observed)
Recurring setups, roughly in order of how often they appear:
- **Wide establishing shot** of the location, often high angle or drone-like, at the start of each new place.
- **Medium shot, centred, symmetric**: character in the middle, set dressing framing both sides (thrones, doors, stalls).
- **Wide-lens close-up**: face very near the lens with stretched perspective (fisheye feel), for reactions.
- **Low angle** near the ground or track (rails, floor with slippers, coaster underside, hero shots looking up).
- **Top-down overhead**: desks, maps, grids of objects, a bed from the ceiling.
- **Over-the-shoulder** with a big dark blurred head or object in the foreground (#12 uses it repeatedly).
- **POV**: driver through a windscreen (#10), coaster rider (#9), peephole with a round black mask (#13).
- **Cutaway / cross-section diagram shot**: above-ground and below-ground in one frame (#8), x-ray body (#5).
- **Macro insert** of the key object: a jar's mouth, gold pan, number grid with a pencil, arrows in a launcher.
- **Split screen** (two places stacked) in the oldest hit (#20) only.
- Dutch tilts for danger and falls.

## 5. Lighting (observed, numbers measured)
- **Motivated light sources in frame**: a single bare bulb, lanterns, a lit window, neon, a forge, a sunset. Light comes
  from something the viewer can see.
- **Warm key vs cool shadow**: warm pools of lamp or window light on a blue night world is the most repeated pattern
  (#4, #5, #6, #8, #13, #15).
- **Time of day follows the story**: bright noon for the setup, golden hour or dusk for the turn, dark blue or storm for
  danger, back to day for the payoff (#4 sun -> storm, #10 day -> rainy night, #18 day -> night -> day in one framing).
- Strong backlight and sun flare/bloom on sunsets and on glowing objects (teleport booth, gold, numbers).
- Hard top light (spotlight cone) to isolate a character in dark sets (#5, #19).
- Brightness (mean luma, 0-1): **0.26-0.60, median 0.45**. Darkest #5 (0.26, 36% of pixels near black), brightest
  #17 (0.60, 1% near black).

## 6. Colour and grade (measured, with observed notes)
- Saturation (mean HSV S): **0.28-0.64, median 0.44**, i.e. very saturated. Lowest is #10 (realistic road), highest #4
  (stormy sea blue).
- Contrast (luma std, 0-1): **0.18-0.25, median 0.20**, fairly constant: deep darks *and* bright highlights in most frames.
- **Two-family palette**: almost every short is split between warm (red/orange/amber) and blue/cyan, often ~40/40.
  Green only matters in outdoor day scenes (#9, #14). Pure magenta/pink only when it *is* the topic (#11 pink cell).
- **One topic, one colour world**: canyon orange vs sky blue (#2), ochre mine (#19, 96% warm hues), steel blue vs
  Baker-Miller pink (#11), neon Tokyo night (#6), peach desert casino (#17).
- Dark vignette on most shorts: corners at **0.40-0.92 of centre brightness, median 0.77**; the moody ones go below 0.6.

## 7. Detail and texture (observed, measured)
- Environments are dense and textured: grass blades, stone, wood grain, rock, posters, shelves, signs.
  Edge-detail metric highest on #14 (fortress, grass) and #19 (mine rock); lowest on #5 (flat dark set).
- Props carry readable words to explain the beat in a glance: "YEARS AT WAR 100" later "DAYS OF PEACE 001" (a visual
  callback), "POWDER", "MILLIONAIRE..." newspaper, "10 FT" measurement label, "DELETE!" tag.
- Data shown as physical things: giant 3D numbers rising out of a city (#17), wall of photos becoming a ticket grid (#12).

## 8. Background activity (observed)
- Something is always alive behind the speaker: smoke plumes, waves, moving trains and carts, crowds, sparks, birds,
  drifting clouds, flickering lamps.
- Side characters react in the background (guards, a cat, townsfolk), never static extras.
- 2D effect layer drawn over 3D: red anger scribbles and cracks (#11), muzzle sparks, speed lines, light trails,
  smoke puffs, radial "realisation" sunburst with floating debris (#10).
- Punchlines are often a big effect: explosion, mushroom cloud, fireball, with a deadpan character in front.

## 9. Noise, blur and finish (observed; resolution-limited)
- **No film grain or noise**, now measured at 1080p: in flat sky and wall areas the pixel noise is 0.15-0.22 on a
  0-255 scale (i.e. none; only compression). See section 13.
- **Motion blur is heavy and deliberate** on whip moves and fast objects; it is the main transition tool.
- **Depth of field**: soft blurred backgrounds on wides and blurred foreground shapes on over-the-shoulders; #17 uses
  rack-focus style foreground blur and soft haze.
- Bloom/glow on light sources, gold, neon and emissive numbers.

## 10. Captions (observed)
One word at a time (sometimes two), white bold sans-serif with a black outline, centred at roughly 60-70% of frame
height, hard swap on every word. (House rule from `STYLE_BIBLE.md`: no captions unless the user asks.)

## 11. How the format changed (observed, interpretation inferred)
The oldest hit (#20, 6 Oct) is staged flat and side-on like a stage play (street as a horizontal strip, centred booth,
split screen, HUD diagrams). From mid-October on, the hits use the wide-lens, always-moving 3D camera described above,
and the two biggest videos (late Oct / 1 Nov) are the most camera-driven. *(Inferred: the cinematic camera, not the
character style, is what took the channel from millions to tens of millions.)*

## 12. Checklist for our shorts
Use these as targets; our story, characters, world and music stay our own.
- [ ] 55-65 s, curiosity-gap title naming one concrete object or practice.
- [ ] Simple 2D characters with one strong costume cue each, lit by the scene.
- [ ] A detailed, textured 3D world with motivated light sources visible in frame.
- [ ] One colour world per short (warm vs cool split), saturation ~0.45, mean brightness ~0.45, vignette ~0.75.
- [ ] Time of day changes with the story beats.
- [ ] Camera always moving (under ~4% still frames): slow push-ins in holds (push-ins ~2x more than pull-outs);
      a framing change about every 1.5 s counting cuts, whips and dissolves.
- [ ] Mix whip pans with motion blur (~25% of frames), short dissolves, and hard cuts on narration words (~1 every 4-5 s).
- [ ] Short bursts of violent camera shake (whole frame jumps and rolls every frame) only on storms/impacts.
- [ ] Mix of angles per short: wide establishing, centred medium, wide-lens close-up, low angle, top-down, OTS, one POV,
      one macro insert, one cutaway/diagram shot.
- [ ] Background always alive (smoke, water, crowds, reacting side characters).
- [ ] Text on props to explain beats; data made physical.
- [ ] A big visual punchline near the end.
- [ ] Bloom on lights, depth of field on wides, no grain.
- [ ] Ink outlines on the 3D set too, ~0.9% of frame width on characters, lines tinted by scene light;
      soft gradient shading and cast shadows on characters; glossy/metal/fabric materials with highlights.

## 13. Frame-by-frame and 1080p detail pass

### 13a. Per-short counts (measured, every frame at 30 fps, caption band masked)
Per minute unless noted. "Turbulence" = sustained frame-to-frame shaking with no scene change (camera shake,
character shake, or a very fast tracking move; see 13b for which). "Still" = frames where nothing in the picture moves.

| # | Short | Hard cuts/min | Dissolve-like/min | Whip moves/min | Turbulence runs/min | Blur runs/min | Still frames |
|---|---|---|---|---|---|---|---|
| 1 | Ancient Jar | 9.3 | 23.2 | 25.0 | 5.6 | 13.0 | 3.7% |
| 2 | Railroads | 21.3 | 40.7 | 35.1 | 12.0 | 12.0 | 1.7% |
| 3 | Job in Japan | 16.9 | 19.9 | 35.8 | 6.0 | 18.9 | 1.1% |
| 4 | Storm Oil | 19.5 | 28.8 | 27.0 | 13.0 | 39.1 | 1.8% |
| 5 | Brain Idea Zone | 9.2 | 6.2 | 13.8 | 0 | 10.8 | 6.0% |
| 6 | Gambling Window | 8.0 | 10.7 | 10.7 | 1.3 | 4.0 | 3.0% |
| 8 | Grave Bell | 9.1 | 29.3 | 22.2 | 13.1 | 17.2 | 3.1% |
| 9 | Roller Coasters | 10.5 | 23.8 | 24.7 | 7.6 | 17.1 | 5.3% |
| 10 | Crash Instinct | 16.2 | 20.2 | 35.4 | 8.1 | 10.1 | 8.5% |
| 11 | Pink Prison Cell | 11.1 | 32.3 | 24.0 | 7.4 | 9.2 | 3.5% |
| 12 | Cashiers & Lottery | 16.7 | 28.1 | 28.1 | 8.3 | 11.5 | 4.9% |
| 13 | Burglar | 13.4 | 32.9 | 34.0 | 13.4 | 14.4 | 3.4% |
| 14 | Cart vs Army | 9.9 | 30.6 | 26.1 | 13.5 | 2.7 | 0.2% |
| 15 | Pirate Cannonballs | 22.7 | 40.7 | 35.0 | 11.4 | 17.0 | 4.8% |
| 16 | Second Draw | 8.6 | 27.9 | 42.9 | 7.5 | 5.4 | 9.8% |
| 17 | Random Numbers | 10.2 | 11.5 | 30.6 | 10.2 | 17.9 | 4.7% |
| 18 | Spear vs Shield | 17.4 | 18.7 | 16.0 | 1.3 | 5.3 | 6.5% |
| 19 | Mine Salting | 19.7 | 21.6 | 35.4 | 15.7 | 19.7 | 3.2% |
| 20 | Teleportation | 15.6 | 22.2 | 13.3 | 2.2 | 12.2 | 16.5% |
| R | Winning Tickets | 12.3 | 26.6 | 26.6 | 13.3 | 17.1 | 4.1% |
| | **Median** | **12.9** | **25.2** | **26.8** | **8.2** | **12.6** | **3.9%** |

What the counts mean in practice:
- **The picture is almost never frozen**: median 3.9% of frames are fully still. The only short above 10% is the
  oldest hit (#20, 16.5%), which matches the "older, flatter staging" finding in section 11.
- **Hard cuts every ~4.6 s** (median), checked by eye on #10 at 22.9 s and 24.4 s: both were clean one-frame cuts that
  land on a narration word, e.g. a close-up of the driver cutting to a low chase-cam behind the car.
- **Whip / fast moves fill ~26% of all frames** (median; 6-38%). Combined with cuts and dissolves the picture changes
  framing **about 41 times a minute** (median; 18-66), i.e. roughly every 1.5 s.
- **Motion blur**: blur runs (sharpness drops below 55% of the short's median while moving) cover ~4.6% of frames
  (median; 0.6-13%). Most runs are horizontal (whip pans) or mixed (zoom/fly-through); vertical blur is rare (tilts).
- **Push-ins beat pull-outs about 2:1** (1,224 vs 673 frames where the fitted move was a clean zoom); straight pans
  are rarer (301 frames).
- The calm, dark shorts (#5, #6) have the fewest turbulence runs (0 and 1.3/min) and the fewest dissolves; action
  topics (#2, #4, #14, #15, #19) have the most. Energy of the camera follows the topic *(observed pattern)*.

### 13b. Camera shake (observed frame by frame, 1080p and 240p)
- **Real camera shake exists.** In #4 (storm) at 7.7-9.5 s and 23.4-24.3 s the whole frame jumps up and down and
  rolls (the horizon tilts) on *every single frame*, around 30-60 px at 1080p, irregular, not a smooth sway. It is a
  storm/impact effect, not a constant handheld look.
- Some turbulence runs are **not** camera shake: in #2 at 16.9 s it is a fast sideways tracking move on a dutch angle
  while the character's head jiggles and squints. So treat the 8.2 runs/min as "the frame is violently busy" moments:
  shake, character shake, or very fast tracking.
- Between those moments the camera moves smoothly (push-ins, drifts, eased whips); no constant handheld wobble was seen.

### 13c. Shading, outlines and graphics (observed at 1080p)
- **Ink outlines on the 3D world, not only on characters**: ship hull planks, porthole rims, a ship's wheel, crates,
  kitchen cabinets, doors, fridge and lamp all carry black contour lines (#4, #13).
- **Character outline** is thick (about 10 px on a 1080 px wide frame, ~0.9% of width) and slightly brushy, with
  tapered brush-stroke brows. Interior detail lines (hat folds) are a light lavender-grey, not black.
- **Lines take the scene's light colour**: under the warm bulb in #5 the "black" outlines and facial features read as
  dark brown, so the line art is lit/tinted with the scene, not pasted on top.
- **Characters are softly shaded, not flat**: heads get a gentle gradient (light from the key side, greyer toward the
  edge), hair is painted with a few lighter strand strokes, and characters cast shadows on floors and decks.
- **Materials**: glossy glass with specular highlights (#4), metallic gold with sparkling scales (#1 dragon), tufted
  upholstery where every cushion is shaded and buttons have highlights (#1 throne), patterned textiles and carpets,
  cork board with paper notes casting shadows (#5), scribbled carpet texture (#13).
- **2D effects on 3D**: cartoon splash sprite with black outline and white droplet dots (#4), 4-point star glints on
  metal (#5), rain as thin white streaks with motion tails, floating debris and dust in warm haze (#1).
- **Lens**: wide-angle with visible barrel curvature on high-angle and interior shots (deck edges and kitchen walls
  bend) *(observed; exact focal length inferred)*.
- **Depth of field**: strong background blur in interiors (#4 cabin wall), foreground blur when a character is close to
  the lens (#1), aerial haze that desaturates distant islands and towns (#4, #1).
- **Light**: bare bulb with a glow halo and a lit pool on the floor fading into dark corners (#5); lanterns with warm
  halos on a blue storm deck (#4). Bloom softens the whole frame slightly in warm scenes.
- **Grain/noise**: none (pixel noise 0.15-0.22/255 in flat areas at 1080p).

### 13d. What I could not observe or measure, and why
- **Camera roll and 3D parallax as numbers**: my tracker fits only shift + zoom. Roll and parallax were seen by eye
  (13b) but not measured per frame, so pan/zoom frame counts undercount complex 3D moves.
- **Dissolve count is approximate**: "dissolve-like" counts gradual colour changes over 4-15 frames. Real dissolves
  were confirmed by eye in #4, #8 and #14, but some counts will be lighting changes or flashes.
- **Character animation frame rate** (whether characters move on every frame or every 2nd/3rd): the camera is almost
  always moving, so held drawings can't be separated from camera motion automatically. Not measured.
- **Exact lens, render engine, shader and post settings**: only inferred from the picture.
- **Fine texture at full quality for all 20**: 1080p zoom was done on 4 shorts; the other 16 were checked at contact-sheet
  and 240p frame level.
- **Sound** (music, SFX, voice): not studied in this pass; the player was muted. Covered later in **section 14**.
- **Transcripts**: YouTube blocks caption downloads from scripts. The opening words were later read off the burned-in
  captions instead (section 14b).

## 14. Sound and the hook (separate pass, same day)

### How this was done
- **Audio**: each short played once at 1x in the same browser tab, with the sound routed into an in-page analyser and
  then into a silent output (nothing recorded, nothing saved, nothing audible). The analyser split the signal into
  four bands (bass under 150 Hz, voice band 300-3,400 Hz, hiss band over 5 kHz, full signal) and logged their level
  every ~46 ms. All numbers below are from those levels.
- **Hook words**: read from the burned-in one-word captions, frame by frame every 0.2 s over the first 6 s of all 20
  shorts, with full frames at 0, 1, 2 and 3 s for the visuals. Auto-captions could not be downloaded, so the wording is
  what the captions show (a word may differ from what is spoken if the caption does).
- I **heard nothing**: the pass is level measurements plus captions. Anything about how the voice or music *sounds* is
  marked *(inferred)* or listed in 14e as not measured.

### 14a. Sound, measured on all 20 (min / median / max)
| What | Min | Median | Max | What it means |
|---|---|---|---|---|
| Average level (unweighted RMS) | -17.2 dBFS | **-16.8 dBFS** | -16.3 dBFS | Every short is mastered to the same level, within 1 dB |
| Loud-to-quiet spread (95th minus 10th percentile, 0.4 s windows) | 5.3 dB | **5.9 dB** | 6.9 dB | Very heavily compressed: no quiet moments at all |
| First sound after frame 0 | 0.008 s | **0.03 s** | 0.10 s | Sound starts on frame 1 |
| Voice starts | 0.008 s | **0.04 s** | 0.14 s | Narrator speaks from the first frame, no intro sting |
| Level of the first 3 s vs whole short | -17.8 dBFS | **-16.4 dBFS** | -14.9 dBFS | The opening is as loud as, or louder than, the rest; no fade-in |
| Pauses longer than ~0.25 s | 0 | **0-1** | 4 | Ten shorts have none at all |
| Total pause time | 0 s | **0.05 s** | 1.5 s | Essentially a non-stop voice |
| Syllable rate (voice-band peaks) | 4.4/s | **4.6/s** | 5.0/s | Fast; about 3.6-3.9 words/s *(inferred from ~1.25 syllables/word)*, matching `STYLE_BIBLE.md` |
| Bass band vs voice band | -6.3 dB | **-4.7 dB** | -0.8 dB | A strong, continuous low-end bed (music and/or rumble) sits under the voice all the time |
| Hiss band vs voice band | -17.8 dB | **-16.5 dB** | -14.9 dB | Bright but not harsh; little high-frequency SFX energy compared with voice |
| Bed level in the rare gaps | -39 dBFS | **-34 dBFS** | -32 dBFS | When the voice stops, the bed is ~18 dB below it: voice clearly on top |
| Last ~0.3 s level | -41 dBFS | **-30 dBFS** | -18 dBFS | Most shorts drop out hard at the end (a cut, not a long fade); the louder ones loop straight back |
| Bass hits (sudden low-band jumps not from speech) | 41/min | **63/min** | 83/min | About one low hit per second |
| Bright hits (sudden high-band jumps not from speech) | 70/min | **80/min** | 92/min | Plus more than one bright hit per second |

**In the first 5 seconds** (measured): 15 of 20 shorts have a bass hit before 1.0 s (median first at 0.84 s) and 17 of
20 have a bright hit before 1.0 s (median 0.66 s). The median first 5 s has 5 bass hits and 6 bright hits, i.e. some
accent lands under nearly every visual cut in the hook.

*(inferred)*: an unweighted RMS of -16.8 dBFS with this little spread fits the -14 LUFS reading in `STYLE_BIBLE.md`.
The one-per-second bass hits look like a music beat (about 60-80 BPM, or every other beat of a faster track) with SFX
impacts on top; the bright hits look like whooshes, sparkles and clicks timed to cuts and on-screen actions (13a has
~13 hard cuts and ~27 whip moves per minute). I could not separate music beats from SFX with levels alone.

### 14b. The hooks, word for word (observed, captions read frame by frame)
| # | Short | Opening words (first ~5 s) | First image | Hook type |
|---|---|---|---|---|
| 1 | Ancient Jar | "He put a bronze ball in a dragon's mouth and told the emperor, if this ever falls out, run." | Character close-up in a throne room; cut to the gold dragon at 1 s | Odd act + warning |
| 2 | Railroads | "He sawed gaps into a railroad every 39 feet. See, two companies are racing to build..." | Character sawing a rail with a train light behind him | Odd act + number |
| 3 | Job in Japan | "It's impossible to get fired in Japan, but companies found something way worse. Imagine your boss..." | Giant red FIRE button, slammed at 1.2 s | Claim + twist + "imagine" |
| 4 | Storm Oil | "He poured cooking oil into the sea with a pirate ship so close behind them, he could hear the pirates laughing." | Chef pouring a pot over the rail | Odd act + danger |
| 5 | Brain Idea Zone | "If you fall asleep holding two steel balls, you might wake up a genius." | Face close-up, eyes shut, under one bulb | "If you" + reward |
| 6 | Japan gambling | "Gambling is illegal in Japan. Yet there's a gambling hall on almost every street." | Neon prize booth at night | Contradiction |
| 7 | Scratchcards | "Look at these two scratchcards. One's a winner and one's garbage. Yet there's a way to tell without scratching either." | Character holding the cards up to us | Direct command + secret |
| 8 | Grave Bell | "They buried a man alive with a bell tied to his finger. See, people were so scared of waking up in a coffin..." | Two men at a grave at dusk; top-down into the coffin at 0.6 s | Shock act |
| 9 | Roller Coasters | "He bent the roller coaster's loop out of shape. You see, it's the first ride ever to go upside down." | Worker swinging a hammer at the track | Odd act |
| 10 | Crash Instinct | "If you plant a tree beside an empty road, cars will steer right into it. See, the road runs dead straight..." | Character digging; car hits the tree at 3.4 s | "If you" + payoff in 3.5 s |
| 11 | Pink Cell | "They painted the jail cell pink, and not just any pink." | Guard rolling pink paint onto a grey-blue cell wall | Odd act + "not just any" |
| 12 | Cashier Lottery | "He scanned a customer's lottery ticket, saw it had won a million dollars, and said, 'Sorry, man. Not a winner.'" | Cashier at the till; screen shows $1,000,000 at 2.8 s | Betrayal in dialogue |
| 13 | Furniture Burglar | "A man snuck into a family's house every night and moved every single thing one inch to the left." | Masked figure in a moonlit garden | Creepy-odd act |
| 14 | One Cart | "He drilled 82 holes into the wood because down hill, an army is marching straight for his fort." | Soldier drilling a cart; army reveal at 2.6 s | Odd act + number + threat |
| 15 | Pirate Cannonballs | "If your ship got hit by a cannonball, you'd actually be one of the lucky ones." | Officer beside a cannon; it fires at 1 s | "If you" + reversal |
| 16 | Second Draw | "The fastest gun in the West had one rule. Never draw first. Imagine standing in the street at noon..." | Gunslinger low angle; bullet-time bullet 1.4-2.4 s | Rule + paradox |
| 17 | Random Numbers | "If you ever fake a number, there's a way to tell a human made it up. A man stole two million dollars..." | Handwritten cheque "87,439" and a pen | "If you" + secret |
| 18 | Spear vs Shield | "A blacksmith sold a spear that could pierce anything to one king, and a shield that nothing could pierce to his worst enemy." | Blacksmith between two kings, anvil centre | Paradox |
| 19 | Mine Salting | "He loaded a shotgun with gold and fired it into the walls of the mine. His buddy just watches the gold vanish into the rock." | Prospector under one lamp | Odd act |
| 20 | Teleportation | "When humans invent teleportation, billions of people will die and nobody will even notice." | Man walking to a glass booth; red counter 1,204,557,891 at 2 s | Shock claim + counter |

### 14c. How the hook grabs attention (observed patterns, counts from 14b)
1. **No intro, sound and voice on frame 1** (measured, all 20). The first word lands within 0.14 s, at full loudness.
2. **The first sentence is the whole hook.** It ends between ~2.5 s and ~5 s and states something that sounds wrong,
   dangerous or impossible. 11/20 open with "He/They/A man **did a strange thing**" (sawed a railroad, buried a man
   with a bell, poured oil into the sea). 4/20 open with **"If you..."** (you, the viewer, are in it). 4/20 open with a
   flat **claim or contradiction** ("Gambling is illegal in Japan. Yet...", "It's impossible to get fired in Japan"),
   and 1/20 with a **direct command** ("Look at these two scratchcards").
3. **A pivot word right after the hook**: "See," / "You see," / "Yet" / "but" / "because" / "Imagine" arrives at 2-5 s in
   11 of 20. It promises the explanation and buys the next 10 seconds. "Imagine" (3, 16, 20) puts the viewer in the scene.
4. **Concrete specifics**: an exact number in the first sentence of 8/20 (39 feet, 82 holes, one inch, a million
   dollars, two steel balls, one rule) and one exact, nameable object in nearly all (bronze ball, bell, pink paint,
   cooking oil). On-screen numbers back it up (87,439 on a cheque, $1,000,000 on a till, a 1,204,557,891 counter).
5. **The picture shows the strange act at the same moment the words say it**: frame 1 is the character *mid-action*
   (sawing, pouring, painting, drilling, digging) in 10/20, and the rest open on a character or the key object; none
   opens on a title card or logo. The key object gets
   a close-up within ~1-2 s (dragon at 1 s, ticket at 1.4 s, oil splash at 1.6 s, drill bit at 1.2 s).
6. **A payoff image inside 4 s**: car hits the tree (3.4 s), cannon fires (1 s), button slammed (1.2 s), bullet-time
   bullet (1.4 s), army revealed (2.6 s), death counter (2 s). Something *happens*, not just a description.
7. **Fast cutting in the hook**: a new shot about every 1.0-1.5 s in the first 6 s (counted on the grids), faster than
   the ~4-5 s average of the whole short in 13a. Each cut has a sound accent (14a: ~1 bass and ~1 bright hit per second).
8. **One word on screen at a time**, swapping on each spoken word, centred just below the middle, so the eye is held
   at frame centre where the action is.
9. **A clean, hard end**: the level drops 10-25 dB in the last ~0.3 s in most shorts, so the loop restarts straight into
   the loud first word *(inferred: this helps replays, which count as views)*.

### 14d. Sound and hook checklist for our shorts
- [ ] Voice on frame 1, no music intro; master around -14 LUFS with very little range (aim for ~6 dB short-term spread).
- [ ] Narration about 3.7 words/s with no pauses over ~0.3 s (at most one or two in the whole short).
- [ ] Our own music bed with a steady low end only ~5 dB under the voice; voice always on top.
- [ ] An accent (our own whoosh, impact, sparkle or click) on every cut and every on-screen action, about one per second.
- [ ] First sentence = the hook: a strange act, "If you...", or a contradiction, with one exact number or object; ends by ~4 s.
- [ ] Pivot word ("See," "Yet," "Imagine") right after the hook.
- [ ] Frame 1 shows the character already doing the strange thing; close-up of the key object by ~1.5 s; something
      visibly happens by ~4 s.
- [ ] Cut about every 1-1.5 s in the first 6 s.
- [ ] End hard (no fade) so the loop goes straight back into the first word.
- Use only our own scripts, voice, music and SFX. None of these hooks or stories is to be reused.

### 14e. What I could not hear or measure
- **What the voice actually sounds like** (pitch, accent, warmth, gender, mic processing, reverb): no listening, only levels.
  `STYLE_BIBLE.md` describes one male narrator.
- **True LUFS**: the meter was unweighted RMS, not K-weighted loudness. The -14 LUFS figure is from `STYLE_BIBLE.md`.
- **Music vs SFX**: the "hits" are level jumps; whether each is a beat, a whoosh or an impact can't be told apart.
  Tempo, key, genre and the tracks used were not identified.
- **Stereo width and panning**: the analyser mixed to one channel.
- **Exact spoken words**: read from captions, not from audio; the 0.2 s grid can miss a very short word.
- **Hook retention**: YouTube does not publish per-second viewer retention for other people's videos, so which hook
  type keeps the most viewers is not measured; the 20 are all hits, so this shows what hits share, not what fails.
