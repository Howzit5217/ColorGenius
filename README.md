# ColorGenius

The paint department in your pocket. Find a paint or stain color in a few taps, see it in a real 3D room or on a house, and know exactly which paint, finish, primer, roller and brush to buy, and how much. It's built to be easy for anyone: a kid, a store employee or a grandparent.

It runs in any browser and installs on Android and iPhone as an app with its own home-screen icon. Once loaded, it works offline.

**Live site:** https://howzit5217.github.io/ColorGenius/ (open it on a phone, then Settings → Get the App)

## Easy to use

- **Six choices on the home screen, three over three:** Paint Colors, Stain Colors and Spray Paint across the top, and Which Paint to Buy, Look Up a Color and Fix a Problem under them (on a phone, one under another; with one of the top three turned off, the other two go on top, side by side, with their wide pictures). Each has a 3D product picture (a fanned paint deck with an open can, roller, brush and chips; oak boards in three stains with the can, its lid and a foam brush; a gallon and a quart with a brush, tape, a stir stick and a roller in its tray; chips and a fan deck under a magnifier, with the phone showing the match; a patched and cracked piece of drywall with a putty knife, spackle and a sanding sponge; three spray cans, one with its cap off, with the planter and vase they painted), lit like a product shot with soft shadows, and one line saying what it does. The pictures are rendered ahead of time by the app's own 3D engine and saved in `img/` (`CG.room3d.snapshot('tile-paint', 2160, 1020)` makes one again: paint and stain at 1080 × 510 for two across and at 960 × 640 as `tile-paint-32` and `tile-stain-32` for three across, the others at 960 × 640, rendered at twice that and scaled down), so they show the moment the app opens, even on phones without 3D. The app icon is the fanned paint deck from the Paint Colors picture (the same seven colors on their brass rivet), rendered the same way and saved in `icons/`; the same picture is the logo in the top bar and on the first-time setup and loading screens: `CG.room3d.snapshot('tile-icon', 1024, 1024, 0.85)` for the icon, `'tile-icon-safe'` (standing back a little) for Android's masked icon, scaled down to 512, 192, 180 and a rounded 64 for the browser tab.
- **Paint Department Tips:** under the projects, three of 54 short tips picked at random each time (prep, rolling and cutting in, weather, stain, clear coats, cleanup, storing paint, choosing colors), so someone who comes back sees new ones. Off on a kiosk.
- **One question per screen**, each choice with a picture. Tap your answer, then press the big **Next** button to go on (or press **Enter** on a computer; a small Enter key shows above Next). Nothing moves on by itself, and Next gives a small nudge once an answer is picked so it's clear what to press. Questions you can leave alone start with a sensible answer picked ("Any Style", "Not Sure"), so there is no Skip button to puzzle over.
- **A Back button on every screen**, and the phone's own back button and the browser's back arrow work too. Every screen has its own address.
- **Large text and buttons** in an easy-to-read typeface (Atkinson Hyperlegible, made for people with low vision). Settings → Easy to See → **Bigger text** makes everything larger still.
- **The top bar** has a **Home** button on every screen but home, a **Project** button with how many things are in the open project (once there's something in it), and **Settings** (on a kiosk, a **Staff** lock button instead). On phones these are round icons only (each keeps its name for screen readers), and so is the camera screen's On Paper / On a Wall switch, which says what each means when it's picked. The logo goes home too. Going home starts over, so if there are answers, results or a search on the go it asks first ("Go Back Home?"); anything already added to the project stays.
- Light and dark screens, and **Less motion** for anyone who prefers no sliding.
- **The phone's own bars match the app:** the bar with the clock and the browser's address bar take the app's own background, in whichever light or dark the app is set to (not just the phone's setting), and go black for the camera and full-screen colors. The installed app's bottom bar on Android takes the app's background from `manifest.webmanifest` (with a dark one for phones that support it). An app installed before this keeps its old bottom-bar color until Android refreshes it; removing it from the home screen and adding it again does it right away.
- **Español.** Settings → **Language / Idioma** (the first thing in Settings, named in both languages) switches the whole app to Spanish and back, at once both ways: the questions, results, color pages, projects, the paint desk ticket, Fix a Problem, samples, the weather check, the camera and photo painting, the messages, and the labels screen readers read aloud. Color, brand and product names stay as they are printed on the chips and cans. On a kiosk, where Settings are locked, shoppers get an **ES** / **EN** button in the top bar; their pick lasts until the kiosk starts over for the next person, then it's the store's language again. The lines are in `js/i18n-es.js` (English, a tab, Spanish), and `js/i18n.js` translates each screen as it appears (keeping the English to put back), putting together the lines with names or numbers in them ("Cambiar: Sala", "2 galones + 1 cuarto", "25 de noviembre de 2026"). A few staff-only settings and the brands' own collection notes stay in English.

## Paint Colors

The quick questions (about six):

1. **What are you painting?** A room; trim, doors or a ceiling; cabinets, furniture or floors; or outside the house.
2. **Which one?**
   - **Rooms:** living room, bedroom, kitchen, bathroom, powder room, dining room, home office, kids' room, nursery, hallway, stairway, laundry or mudroom, closet or pantry, sunroom, basement, attic, media room, garage, an accent wall.
   - **Trim and more:** ceiling, trim, interior doors, wainscoting, a brick fireplace.
   - **Cabinets and more:** cabinets, built-ins, furniture, concrete or wood floors.
   - **Outside:** siding, exterior trim, front door, shutters, garage door, porch floor, shed or barn.
3. **How big is the room?** (rooms) or **What is the siding made of?** (siding).
4. **Who is the room for?** (bedrooms, kids' rooms and nurseries, optional): her room, his room, a couple or a guest room; a girl, a boy, or shared. It leans the picks a little toward the colors usually chosen for that room (soft pinks and lilacs, blues and greens, calm neutrals), and every color is still there.
5. **Which way do the windows face?** Tap the sides on a compass: corner rooms often have two. "Not Sure" and "No Windows" are there too.
6. **How much daylight comes in?**
7. **What style do you like?** Up to two, each shown with its own colors.
8. **Which colors do you like?** Color families, or for ceilings and trim, what kind of white.

**Detailed questions** (Settings → Questions → Detailed) add light bulbs (2700K, 3000K, 4000K, 5000K or not sure), how light or dark, the feeling you want, warm or cool, colors to avoid, what's on the wall now (for the primer), and what's staying in the room (floors, counters, cabinets, furniture, roof). Floors take two taps: the type, then its color.

**The questions work like a guessing game.** Each set starts with what's being done and the easy questions and gets more detailed as it goes, and every answer shapes what comes next. An answer can add a question or take one away (No Windows takes away the daylight question; siding is only asked for the outside of a house), and the answer to a question that's gone is cleared, so it can't quietly change the picks. The question count updates right away. On the style and color questions, each choice is tried with everything answered so far: choices that would come back with cautions for this room say **Harder Here** (cool grays in north light, dark colors in a small dim room, a moody style on vinyl siding), the rest say **Good Fit**, and when everything suits the room nothing is marked.

**Results:** the room picture sits on top, with the colors right under it. Tap a color and the room repaints, rolling the new color across the walls like a paint roller. On phones the colors are one swipeable row so the room stays in view. **Help Me Pick One** plays a few "Which do you like better?" rounds and marks your pick.

**Try Before You Buy** (under the results): the top three colors (your pick from Help Me Pick One first), each with a box to tick, and **Add Samples to Project**, which puts a sample of each on the project (or adds a sample to a color already on it). **How to Test a Sample** says how: two coats on a big poster board or the wall, dry first, every wall at every time of day, next to what's staying, away from the old color, and a day or two to decide. Every color's own page has **Add a Sample** too. A line that's only samples doesn't need a sheen for the paint desk ticket.

Colors come from about 76,000 colors across 41 brands from the US, Canada, the UK, Europe, Brazil, Australia and New Zealand, South Africa, India and Southeast Asia, spread out so you don't get six versions of the same beige. Each has reasons it fits and its Light Reflectance (LRV: how much light the color bounces back, from 0 for black to 100 for white).

## Stain Colors

1. **Inside or outside?**
2. **What are you staining?** Inside: floors, stairs, cabinets, furniture, tabletops, trim and doors, interior doors, paneling, built-ins. Outside: decks, fences, siding, outdoor furniture, pergolas, front doors, wood garage doors, shutters, sheds, log homes, playsets, docks.
3. **What kind of wood?** 15 woods, each drawn with its own grain, knots, pores and color (red and white oak, pine, maple, birch, cherry, walnut, hickory, ash, poplar, Douglas fir, cedar, redwood, pressure-treated pine, mahogany), or "Not Sure" for the usual one.
4. **What shape is it in?** Bare, already finished, or new pressure-treated.
5. **What look?** Natural, light, golden, warm or rich brown, espresso, reddish, gray, whitewash or a color, each shown with a real stain on your wood.
6. **Show the grain or hide it?**

Each stain is judged by how it will look on that wood (maple takes stain lighter, walnut barely changes). The stain's page has a before-and-after board to drag across, the same stain on five other woods, paint colors that go with it (tap one to see it on the walls), warnings, and what to buy.

## Spray Paint

Spray paint colors from the brands the store carries, and the right can for the job: the product line matters as much as the color.

- **The questions:** what you're spraying (metal furniture and railings, hardware and light fixtures, wood furniture, plastic, wicker, glass and ceramic, pots and concrete, crafts and signs, a grill or stove, or an appliance), where it'll be (inside or outside), what shape it's in (new, painted, rusty or slick), the finish (gloss, satin, matte, metallic, hammered, chalky, stone, or glitter and special), the colors (up to two families, or **match a color**: type a paint color's code like SW 7029, or pick one) and how big it is.
- **The picks:** only lines made for the job. Plastic gets lines that bond to plastic (Krylon Fusion All-In-One first), outdoor metal gets rust-stopping enamel first (Stops Rust, Rust Tough), a grill gets high-heat paint only, an appliance appliance epoxy only. Colors are spread out, not six blacks, and a match is sorted by how close each can is.
- **What you see:** the color on a planter, a vase, a frame and its can in 3D, with its sheen (gloss shines, matte doesn't, hammered is dimpled), turnable with 3D on. Each pick shows its brand and line, and **See Everything** has what it's good for, the closest paint colors (to paint a wall that goes with it) and spray paints like it.
- **What to buy:** the line and how many cans (1 for knobs or a frame, 2 for a chair, 4 for a table, 6 for a set or a railing), a primer when the surface needs one (rusty metal, slick surfaces, bare metal outside), a clear coat over chalky paint or glitter, and the supplies as chips. **Good to Know** covers the weather, light coats, when to recoat, curing, the nozzle and fresh air; outside jobs get the weather check.
- **In a project:** spray paint goes in like a color, with its line, finish and how many cans. On the paint desk ticket it's listed under **Spray Paint From the Shelf**, since it isn't mixed.
- **Look Up** finds spray paint by name, number, brand or line ("gloss black", "334020", "krylon fusion navy", "montana G1010") and lists the closest spray paints for any color value.
- **Per store:** each store turns on the spray brands it carries (see the table under Setup), Settings has a **Spray Paint** switch and a **Spray Paint Brands** list, and the kiosk link carries both.

## Which Paint to Buy

A short questionnaire for the paint itself, not the color: what you're painting, what it's made of now (already painted, new drywall, bare wood, laminate, metal, brick...), how smooth it is, anything wrong with it (stains, shiny paint, old oil paint, knots, mildew, dents), the color it is now and the color it's going, kids or pets, what matters most (best price, good balance, best quality) and how big it is.

The answer is a shopping list:

- **The paint:** the right kind (wall paint, enamel for trim and cabinets, porch & floor paint, exterior paint) and the line to buy from the store's brands at the chosen price level, with good / better / best options.
- **The finish,** nudged by the job: kids and pets move a flat or matte wall up to eggshell, rough or patched walls go flatter.
- **The primer,** if one is needed, with products to try and how many coats to plan on.
- **The roller and brush:** nap length, roller width and cover, brush shape, size and bristle, with a picture of the roller cover at its real nap. Naps follow the paint brands' own guides: about 3/8 inch for most smooth walls, 1/2 inch for light texture, 3/4 inch for rough ceilings, 1 to 1¼ inch for brick and stucco, and short foam or microfiber covers for cabinets and doors. Water-based products get synthetic brushes, oil-based ones natural bristle.
- **What else to grab,** as a checklist (tape, drop cloths, caulk, sanding sponges, cleaners, conditioner, topcoat and more).
- **How much to buy,** worked out from the room's size (or type in the length, width, height, doors and windows), the coats and the coverage: about 350 sq ft a gallon on smooth walls, less on rough ones; about 150 sq ft a quart of interior oil stain; about 200 sq ft a gallon for a first coat of deck stain. It's shown as quarts, gallons and 5-gallon buckets. Walls are 2 × (length + width) × height, less about 20 sq ft a door and 15 a window. Each number box has the app's own up and down arrows (hold to keep going), a size left empty is asked for instead of guessed, the line under the answer shows the area, coats, coverage and exact gallons so it can be checked, and a tenth of a quart over (about 3 oz) doesn't add another can.
- **Safety notes,** like laying oily stain rags flat to dry.
- **When to Do It** (outside jobs, and outdoor stains on their results): type a ZIP code and **Check the Weather** rates the next week day by day: Good, Okay (with why) or Not good (with why). A good day is 50 to 90°F while working (9 to 5), with little chance of rain then or for the day after it dries, and for stain none the day before either, so the wood is dry; a windy day, a cold night after, or a day too far out to be sure is Okay. The best days are named at the top. The forecast is the U.S. National Weather Service's (free and public), found from the ZIP code by zippopotam.us; only the ZIP code is sent, and a kiosk doesn't keep it for the next shopper. The rules are `T.weatherDays` in `js/tools.js`, tested on made-up forecasts.

Every paint color's page has the same "What You'll Need" summary, with a button to open the full shopping list.

## Seeing the color

- **Paint my photo.** **Try on My Photo** on a color's page (or **Try the Colors on My Photo** on a project, under More Things to Do) opens a full-screen picture of your own room: **Take a Photo** or **Choose a Photo**, then tap a wall and it fills with the color, keeping the photo's own light and shadow and stopping at sharp edges like trim, a door frame or the ceiling line. Tap the trim or a door with another color (the + adds any color by name or number); tap a painted part to change its color. **Spread** takes in more or less of the last part painted, **Hold to See Before** shows the photo as it was, **Undo** steps back, and the save button saves the picture (or shares it, on a phone). The photo stays on the device; it isn't sent anywhere. The math is `js/photopaint.js`, tested on made-up room pictures (`tests/photopaint.test.mjs`).
- **Full screen.** On a color's page, tap the color square at the top (it has a small full-screen mark in its corner) and the color fills the whole screen, with its name and code and a light picker. Close or Esc goes back.
- **Set Up the Room.** The **Set Up Room** button on a room's picture puts the windows on the walls they're really on, and in a kitchen puts the fridge on the left or right and the stove on either side of the sink. A window on the kitchen's back wall sits over the sink, and the tile backsplash stops under it. It stays for the rest of the visit and clears with Go Home.
- **Tap any part to change its color.** On any room or house picture (3D turning on or off, in every mode), tap a part and a small panel opens low on the screen, so the picture stays in view and each change shows on it right away, rolled on like paint. The first time, a note in the middle of the picture says "Tap any part to change its color" (on a kiosk, for each shopper).
  - **Walls, ceiling, trim, doors, wainscoting, cabinets, vanity, fireplace** and, on a house, **siding, trim, front door, shutters, garage door and porch steps**: colors from the same brand that go with the color being looked at. Trim and ceilings get whites made to go with it (soft whites for a warm color, clean ones for a cool color) or the same color for one look. Front doors, shutters and cabinets get an accent made for it, a deeper shade and the classics (black, charcoal, navy, deep green, red). Walls and siding get lighter shades and neutrals that go with it.
  - **The color adjuster** (every painted part): the color on the part now sits at the top, and six buttons step it **Lighter, Deeper, Warmer, Cooler, Softer** (less color) or **Richer** (more color). Each button shows the real color it goes to, its swatch and name, before it's tapped, so there's no guessing; tap again to keep going that way. A step is the nearest color of the same brand a small, easy-to-see step away (lighter and deeper keep the hue and the amount of color; warmer, cooler, softer and richer keep how light it is), and a button says "As light as it goes" when the brand has nothing further. **Undo** steps back one change at a time. Switched-off collections and discontinued colors are left out.
  - **Light in the room**, in the same panel: Daytime and the four kinds of bulb by the number on the bulb or its box (Warm 2700K, Soft White 3000K, Bright White 4000K, Daylight 5000K), with the bulb slider under them, so the adjusted color can be judged under the room's own bulbs. **More Light** has the rest.
  - A brand color tried on a part can go on the project (named for the part, like "Trim") or be opened on its own page.
  - **Roof and floor** aren't paint: pick the closest to the real one (shingle colors, metal or tile; oak, walnut, tile or carpet) to see the paint with it.
  - **Furniture in its real color**: tap a sofa, chair, bed, rug, table, curtains, counters or backsplash to set the color it really is, and what it's made of (fabric, leather or velvet; wood grain or painted). Each piece changes on its own (the sofa, not the armchair) and carries over to the other scenes.
  - **The walls are the color.** On a color's page, changing the part that shows the color itself (the walls, or the siding on a house) changes the whole page to the new color: its swatch, name and code, the badges and LRV, what you'll need, the colors that go with it (on the trim and ceiling too) and the same color in other brands. The page's address changes with it, so a reload or a shared link shows the same color, and Back still goes to where you came from. On the results, the chosen color's card shows the color on the walls and the one it was changed from. That part takes real paint colors only, so the any-color picker there goes to the closest paint of the brand.
  - **Put It Back** undoes a part (on a color's page, back to the color the page opened with), and Go Home puts everything back. The lawn, plants, walkway and windows say what they are and point to the house.
  - **Closing after a change asks first.** The X or Escape asks "Are you sure you want to close?", showing the new color that stays and what Put It Back would go back to, with **Close**, **Put It Back** and **Keep Changing**. **Done** closes without asking, since it already says the change is wanted. Nothing changed (or changed and undone back to the start): it just closes. Moving to another screen closes the panel, keeping what was changed.
  - **The paint roller** rolls a new color across once. Another tap early in a roll, or a color still being dragged in the picker, keeps the same roll going with the newest color behind it; a tap late in a roll starts a new one over what's mostly showing; and a color dragged after a roll has finished just shows, with no roll each time. The swatches in the panel and on the page fade to the new color. With Reduce Motion on, colors change at once.
- **Scenes for every job.** Wall colors can be seen in 16 rooms (living room, bedroom, kitchen, bathroom, dining room, office, nursery, kids' room, entry, stairway, laundry, media room, sunroom, basement, attic, garage). There are also a kitchen island, a fireplace wall, a bookcase wall, a dresser and a dining set for cabinets and furniture. Outside are five house styles (ranch, two-story, farmhouse with a porch, cottage, modern), the front door up close, the front porch, a shed or barn and a log cabin. Stains also get a deck, a deck with a pergola, outdoor chairs, a playset, a dock on a lake, a backyard fence and a picket fence. Pick one from the **Scene** menu under the picture.
- **Real 3D.** Every scene is built in 3D and drawn with WebGL. Sunlight comes in through the actual window openings (the side the windows face decides where the sun falls), casts shadows, and the lamps come on at night.
- **Shadows like a photo.** Sun shadows are crisp where something touches the ground and soften with distance, and outside the sun comes from the side so trees, houses and decks throw shadows you can see. Soft shade from the sky and the room's own light gathers where things meet: under and behind the sofa, around the toilet and tub, under cabinets and the eaves, beneath a deck. This shade is worked out once when a scene opens, so turning the room stays smooth, and open walls still show the exact chip color. The color on the walls matches the chip exactly under "Chip Color", and shifts like the chips do under other light.
- **Turn it in 3D:** tap the **3D** button on the picture (or Settings → Easy to See → Turn rooms in 3D). Then drag to look around the room, pinch or scroll to zoom, double-tap to reset, or use the arrow keys. The camera stays in the room and never goes through a wall, the ceiling or the furniture: turned or zoomed out past a wall, it comes in toward the middle until it's clear, so nothing is ever seen through. Outside, it keeps out of the house, the garage and the trees, and a view of the front of something (a porch, the front door, a fence, a deck) turns only as far as it can before the house is in the way. Every room is closed all round (doors are lined to the floor, the attic has both its gable walls) and open shapes like bowls, paint cans, roofs and lampshades are drawn inside and out.
- **The light picker:** the **Light** button under the picture, or tap a lamp in the 3D room (the porch light on a house). It opens a panel of tiles, so the picture stays in view and changes right away: the light bulbs in the room by the number on the bulb or its box (Warm 2700K, Soft White 3000K, Bright White 4000K, Daylight 5000K), and daylight (daytime, north light, afternoon sun, golden hour, a dim corner, or the chip color with no light at all). The bulbs picked in the questions are marked **Yours**.
  - **The bulb slider**, under the four bulb buttons: any number from **2100K** (candle-warm) to **6000K**, in steps of 50, for a bulb that isn't one of the four. It shows the number and the kind of bulb (Extra Warm, Warm, Soft White, Bright White, Daylight), the track glows from orange to cool white, and the picture follows as it slides. The four buttons stay for the usual bulbs: tapping one moves the slider to its number, and picking daylight takes the number off. A slider bulb is worked out between the four (its brightness, and in 3D the lamps' tint), and its colors warm smoothly as the number goes down. The same slider is in the color panel's light row and in screen tuning. With bulbs, the room is shown in the evening with the lamps on.
- Devices without WebGL 2 get the flat drawings instead.

## Fix a Problem

The **Fix a Problem** tile on the home screen (bottom right) covers the paint problems people bring to the paint desk: peeling or flaking paint, stains bleeding through, mildew, bubbles and blisters, cracking ("alligator") paint, sticky or tacky paint, streaks and lap marks, touch-ups that show, uneven color, chalky paint outside, blotchy wood stain, peeling deck stain, holes and nail pops, rust on metal, and brush marks. **All / Inside / Outside** narrows the list.

- Each problem has what it looks like, a **quick test** where one helps (rubbing alcohol tells latex from oil-based paint; a drop of bleach tells mildew from dirt), **why it happens**, **how to fix it** and **what to buy** as bullet points, with a tip where there is one. A step's first sentence is the bullet and its details are sub-bullets under it ("Sand with the grain", then "150-grit, then 220."); a thing to buy puts what's in brackets under it ("Mineral spirits", then "For cleanup"). Quick Answers and How to Test a Sample use the same bullets, and the Spanish splits the same way, piece by piece.
- Fixes that mean scraping or sanding old paint warn about lead in houses built before 1978; mildew says to wear gloves and eye protection and never mix bleach with ammonia.
- **Add to Project** puts its shopping list on the project (and on the paint desk ticket, under "Also for This Job"). **Print** prints it on one page, black and white, with boxes to check.
- The words are in `js/fixes.js`.

## Quick Answers

Under the home tiles, **Quick Answers** covers the paint-department questions whose answer depends on the job, where a quick search only says "it depends". Each is one screen: tap what you have and the answer is right under the choices (beside them on a wide screen) the moment you tap, with no Next button. It opens already showing the most common case, so there's an answer before the first tap. On a phone, while the answer is below the screen, a bar at the bottom shows it, and a tap goes there.

- **Clear Coat to Use**: what it's on (tabletop, furniture, cabinets, trim, a wood floor, outside wood), what's on it now (bare wood, oil or water-based stain, light or dark paint, chalk-style paint) and the sheen. It picks the finish, such as water-based polyurethane over white paint (oil-based turns it yellow), oil-based on a bare tabletop, spar urethane outside, or a floor finish on floors. It also says when to skip one, for example over outside paint or over cabinet enamel. You get the steps and the number of coats, how long to wait for socks, furniture and rugs, and the catches: dewaxed shellac between an oil stain and a water-based coat, no oily tack cloth under water-based finishes, and oily rags that can catch fire.
- **Caulk or Filler to Use**: gaps along trim, corner and flat-wall cracks, nail holes, bigger drywall holes (it asks how big, and the answer is spackle, a patch, or a new piece), the tub or a counter, outside joints, rotted wood and concrete cracks, plus what goes over it and how wide it is. You get painter's caulk or an elastomeric one, 100% silicone in the tub (take out all the old first, and fill the tub with water before caulking), colored putty after the finish on stained wood, backer rod for wide gaps, and a warning not to caulk siding bottoms or window weep holes.
- **Concrete and Garage Floors**: garage, basement floor, basement walls, patio or driveway; solid color, see-through color or natural; and what it's like now. It uses the water test (soaks in, or beads up on a sealer) and the plastic test for moisture. Answers: a 2-part epoxy kit in a garage, porch & floor paint outside (garage epoxy yellows in the sun), waterproofing paint on bare basement block, and a penetrating sealer on a driveway. It says "Not Yet" for damp or sealed concrete, and "Wait First" for concrete poured in the last 28 days.
- **Will It Go Over That?**: what's there now (latex, oil-based or unknown paint, a clear finish, stain, bare wood, wax, chalk paint, new drywall, metal, galvanized metal, laminate, wallpaper, masonry, old deck stain) and what you want to put on. It answers yes, yes after prep, it depends, or no, then gives the steps. For example: latex over oil needs a bonding primer, stain can't go over paint (gel stain can glaze it), see-through deck stain can't go over solid, oil-based paint peels off galvanized metal and masonry, and nothing sticks to wax until it's off. Not sure which paint it is? It starts with the rubbing-alcohol test.
- Each answer has **Add to Project** (it goes on the paint desk ticket under "Also for This Job", and opens back to the same answer), **Print** and **Email**. Searching Look Up for words like "caulk", "polyurethane", "garage epoxy" or "latex over oil" opens the matching Quick Answer.
- When a tap changes what a later question offers, that question goes back to its usual answer for the new choice (the tub starts at Nothing, so 100% silicone), and the other picks stay.
- The rules and words are in `js/answers.js`, and `tests/answers.test.mjs` runs every combination of taps.

## Look Up a Color

**Stains are searched too** (when the store does stain): by name (`early american`), number (`1199`) or brand word (`minwax`, `cabot gray`, `superdeck cedar`), in their own Stains list, first when the name or number matches exactly. A color number also lists the closest stains. Tapping one opens it on a floor, or on a deck for an outdoor stain. Type a color name, a code from a chip (`SW 7029`, `OC-17`, `behr swiss coffee`), a hex value (`#D1CBC1`, `D1CBC1`, `#DCB`) or an RGB value (`209 203 193`, `209/203/193`, `rgb(209, 203, 193)`, `RGB 209, 203, 193`, `R 209 G 203 B 193`, or `Red 209 Green 203 Blue 193`, in Spanish too), or pick a color to match. The color picker has a box for the hex code and one each for red, green and blue. A whole color pasted into any of them fills them all, and the arrow keys step red, green or blue by 1 (10 with Shift). **Match With the Camera** reads a color with the phone or tablet camera when the store's color scanner is down. The camera fills the screen with two boxes: lay the chip or sample on plain white paper (or hold the paper against the wall beside the color), put the paper in the **Paper** box and the color in the **Color** box, and tap the round button. The color is read against the paper in the same picture, so the light and the camera's own brightness and warmth cancel out. The phone's light starts off, so there's no bright spot or shine; the light button turns it on in a dim spot. Without it, hold the phone a little to one side so its shadow doesn't fall on the paper (if it does, the line at the top says so). A white page makes a camera expose it gray, which leaves colors in the noisy bottom of its range, so on phones that allow it the exposure is turned up, as much as one stop, until the paper is bright but not washed out. Shadows only darken and shine only brightens, so the paper is read from its brightest even part and the color from its middle tones: a shadow over up to half the Paper box, or shading and shine on a curved or 3D object, don't change the reading. **Height guide** (with the light on): up close the phone's light makes a bright spot, so the paper and the color can get different amounts of light, which changes the color. The app measures this all the time: with the chip lying on the paper it reads the paper just outside all four sides of the Color box (the average of opposite sides is the light right where the color is, whatever the light is doing), and otherwise it carries the slope of the light across the Paper box over to the Color box. It uses that to correct the reading, and shows it as a meter on the right (red too close, yellow, green a good height) with a red, yellow or green edge around the picture; on red it asks you to move back and won't read. Phones that report how far away they're focused also show the distance ("about 10 in"). Drag a box to move it or its corner to resize it (it keeps its shape when the screen turns, and stays put for next time); the round arrow puts the boxes back, and **?** shows a few tips. One short line appears only when something needs fixing (too dark, glare, a shadow over most of the paper, a box not on one color). It gets close, not exact, so check against a real chip. You get its exact hex, RGB and LRV (tap to copy), then the closest color in every brand, with brands that are turned off folded away underneath.

**Popular colors** come from the paint companies themselves, not a typed-in list. Every Monday a GitHub job (`.github/workflows/popular.yml`) runs `tools/popular/find.mjs`, which opens each brand's own website, follows its links to this year's and next year's **Color of the Year** pages and to its **most popular colors** page, and reads the colors off them. A color only counts when the page shows its name and its color number together, checked against that brand's own colors (names repeat across brands). The results go in `data/popular.js`, which the app loads at start. A color's page then shows a **2027 Color of the Year** or **Popular** tag with the reason ("On Sherwin-Williams' “Top 50 Colors” list"), and Look Up shows **Colors of the Year** and **Popular Right Now** before you type. The starting page for each brand is in `tools/popular/sources.json`; no colors are listed there. If a site can't be reached one week, what it showed before is kept (a Color of the Year until its year ends, popular lists for 120 days). Some sites turn automated visitors away (Behr and Ace Hardware for Clark+Kensington right now) or load their lists only inside a browser (Valspar's popular colors), so those show nothing until that changes. Run it by hand with `node tools/popular/find.mjs` (or `--dry` to just print what it finds), or from GitHub's Actions tab with **Run workflow**.

**Match With the Camera** (under the search box on Look Up a Color) when the store's color-matching machine is down. A camera can't see true color by itself, so the color is read against plain white copy paper under the same light. Two ways, picked at the top of the camera screen:

- **The paper is the white.** Every color is divided by the paper beside it, channel by channel, which takes out the light's tint and the camera's own warmth (a chip under warm bulbs reads the same as in daylight). Then the paper counts as a known white. The **Paper** button at the bottom right shows the paper as the camera sees it, an arrow, and the white it counts as: **copy paper, #EFEFEF** (the default: what plain paper really reflects, about 86%, so colors come out true to the paint chips) or **pure white, #FFFFFF** (tap to switch; everything is then measured against a perfect white, so it reads a little lighter, about a chip lighter for a mid tone). The reading's message says when it was read against #FFFFFF.

- **On Paper** (the usual): lay the chip or sample on the paper and fit the one box inside it. The paper is read all the way around the color, in eight directions, each just past the color's own edge (found by itself, so the box can be smaller than the chip) and at two distances. A smooth surface through those readings gives the paper's light right where the color is, so the phone's light making a bright spot off to one side doesn't throw it off.
- **On a Wall**: hold the paper flat on the wall beside the color; the Paper box goes on the paper and the Color box on the color. The paper's light is carried over with its slope.

What it checks before it will read (the line at the top says what to fix, and turns green with **Ready** when it's good):
- **Too bright:** paper the camera has washed out reads dimmer than it is and makes every color too light (two very different answers for one color came from this). It's refused. Android phones that allow it turn their own exposure down until the paper is safe.
- **Too close:** when the phone's light falls off faster than can be followed (about 4 cm away or closer), it asks to move back. The height guide on the right shows the same.
- **Shine** on the color (circled), **too dark**, **not one color** in the box, and **no paper around it**.
- A reading waits for the camera to settle (it says "Hold still…"): a camera keeps nudging its brightness and warmth for a moment, so pictures are read one by one until ten in a row agree closely, usually in about a second, and the color is the middle of those. After about three seconds it takes the steadiest ten, and only if they agree; otherwise it asks to hold still.
- **Whites, off-whites and very dark colors**, the hardest for a camera:
  - The color's edge is found against how grainy the color itself looks inside the box. A near-white that differs from the paper by a hair is still found in a clean picture, and a dark color's camera noise isn't taken for its edge (which used to make the "paper" the chip itself, so a navy could read nearly white).
  - Whites brighter than copy paper (up to about LRV 95, like the brightest trim whites) are read instead of refused.
  - After reading a white or a dark color, if the camera isn't tuned with that kind of chip yet, the message says so.

**Tune the Camera** (in the camera's **?** tips) makes it more exact for one phone: read a chip whose name is known (any chip in the app), pick it, and the app learns how that phone's camera bends colors. Up to twelve chips can be used, and **Undo Tuning** clears it. **Best: one white chip, one dark chip and a few colorful ones**, and each kind does its own job:
- A **white or off-white chip** sets the paper itself. Copy paper isn't exactly neutral: it's often a little blue (which turns off-whites yellow) or a little cream. Near the paper the camera's curve hardly matters, so this chip changes only the paper's tint, and can't bend the dark colors.
- A **dark or middle chip** sets the phone's own curve: its contrast, and lens flare or lifted shadows in dark colors. It's measured from the paper the white chip found, and doesn't move the whites.
- **Colorful chips**, like a teal and a red-orange, set how the camera mixes red, green and blue. A camera's sensor isn't the eye, and phones add punch, so colors between two primaries (teal, red-orange, yellow-green) come out lighter, brighter or a shade off: Benjamin Moore 759 Madison Avenue, a teal, read a step lighter, like 758 next to it. The mix leaves white white, and is held close to none, so one chip can't swing every color.
- **Each tuned chip is pinned:** whatever is still off on it is taken off it, and off the colors near it, fading out about 20 Lab units away. A chip that read wrong reads right next time, and so do its neighbors on the fan deck.
- The tips say which kind is still missing.

On a made-up camera that mixes colors the way phones do, 759 read about 4 off; tuned with 759 once, the teals near it (768 Atlantis Blue, 2059-50 Pool Party) read under 1 off, and with a white, a dark and four colorful chips every kind of color read under about 1.

The math is in `js/cammatch.js`. `tests/cammatch.test.mjs` checks it on made-up camera pictures (`tests/camsim.mjs`): even light, the phone's light at different heights, warm and cool light, brighter and dimmer light on the same chip, washed-out paper, shine, chips bigger than the box and off-whites, whites brighter than copy paper and ones a hair from it, very dark colors with a grainy camera, no paper, a contrasty camera before and after tuning, bluish copy paper fixed by a white chip, lens flare on a contrasty camera fixed by a white and a dark chip, a camera that mixes colors (teals and red-oranges off) put right by one chip and by a few, the phone's shadow over part of the paper, and a wall. At normal heights readings land within about 1.5 Lab units of the chip (hard to see), and the same chip in brighter or dimmer light reads the same.

## Projects

A project keeps everything for one job in one place (one customer, one room, one deck), so it can be printed or emailed all at once.

- **On the home screen:** the open project (with an **Open Project** button), a big **Start a Project** button, and the last three earlier projects to tap back into.
- **Start a Project** asks what it's for ("Smith kitchen", "Mom's porch"); press Enter or **Start Project**. The project that was open is kept under **Earlier Projects**.
- Tap **Add to Project** on any paint, stain, exact color or shopping list (tap again to take it back off).
- On the project page, rename it, add notes for the printout, and type where each item goes.
- **Sheen & amount** on each line of the project: tap it to pick the sheen, which paint (one menu, sorted into inside, outside and floors) and how much (samples, quarts, gallons and 5-gallon buckets, with + and − buttons). A line that still needs them says so in yellow. Colors from the questions or Which Paint to Buy come with them filled in.
- **Paint Desk Ticket** (on the project page) shows a QR code. At the paint desk, any phone or tablet scans it and opens the mixing ticket: each color's code in big letters, the brand and name, where it goes, the paint line, the sheen and how much, with "ask" where something is missing, and a check box for each one as it's mixed (the checks stay on that device). **Mark All Mixed**, **Print** and **Open as a Project** are underneath. The printout has the same code in its corner ("Paint desk: scan to mix"). The code carries the whole list inside it, like a project link, with no server: a color the app knows travels as its number and a paint line as its short name, so about eight lines fit in one code; a bigger project says to print or email it instead.
- **See It All Together** (on the project page) shows every color in the project at once, each where it goes, in pictures that can be tapped and turned like the others:
  - **Inside**: walls, ceiling, trim, doors, cabinets, wainscoting, fireplace and floor (a kitchen when there are cabinets, a dining room for furniture, and so on).
  - **Front of the House**: siding, house trim, front door, shutters, garage door and porch floor (shutters appear when they have a color).
  - **Out Back**: the deck with the back of the house, so the house color and the deck stain are seen side by side.
  - **The Fence**: the fence stain or color.
  - Stains show on their own wood, and several at once (a deck stain and a different fence stain). A paint color put on a deck or fence shows as a solid color.
  - Under each picture is a list of what's in it. **Where Each Color Goes** at the bottom has a **Goes on** choice for every color. The app fills it in from the job the color was picked for, the part it was tried on, or the words typed in "Where it goes" ("deck", "front door", "kitchen cabinets"); anything else goes in the first open spot (whites on trim, other colors on the walls). A change is saved with the project.
- **Print** shows the page at real letter size first, then prints it: black and white, text only, one line per item, with area, brand, color, code, hex and RGB (by the Color codes setting, RGB under hex in one column so the page fits), finish, product, primer, amount, roller and brush, and where to find the chip. Columns nothing fills in are left out, and a wide list prints sideways.
- **Email** sits next to every **Print**: on the project page (**Email It**), in the print preview, beside each earlier project, on a shopping list, on the paint desk ticket (the code and the page the desk opens), on a shared project, on each Fix a Problem guide (why it happens, the steps and what to buy) and for the kiosk sign (its link). Once the site's do-not-reply address is set up (see **Email** below), type their address and press **Send**: it goes straight from "ColorGenius (do not reply)", one line per item, with no email app needed, so it works on a kiosk too. Until then, Email opens the device's own email app with everything written in (on phones, **Share…** can send it by text instead), and a very long project is also copied in case the email app cuts it short. One screen can send up to 12 emails an hour. For the address, just type the name: **@gmail.com** is added (shown in grey after it), buttons switch it to @yahoo.com, @outlook.com, @icloud.com or @hotmail.com, and typing a whole address with an @ uses it as typed. Every email has a **See These Colors in ColorGenius** button and a link to browse every color.
- **More Things to Do:** show the colors full screen, compare them side by side, copy the project as text, copy a link to it, or start a new project.
- **A project in a link.** The link in an email (or from **Copy a Link to It**) carries the whole project inside the link itself, after the `#`, which browsers never send to the web host: no server, no account, nothing stored anywhere else. Opening it shows the project with every color, a tap on any color shows it in a room, **Save to My Projects** keeps it on that phone, and **See More Colors** leads to everything else in the app. Someone opening a link skips the first-time setup. A link that was cut short says so instead of showing half a project.
- **Delete This Project** at the bottom of the project page deletes the open project (after asking once, since it can't be undone) and goes back home.
- **Earlier Projects** (the last 10 on this device) can be opened, printed, emailed or deleted. Kiosks don't keep earlier projects.
- Colors saved in the older Saved Colors list are kept as an earlier project called "Saved Colors".

## Email

The Email buttons can send from the site's own do-not-reply address. It uses [EmailJS](https://www.emailjs.com) (free plan: about 200 emails a month) with a Gmail account made only for this, so nobody's own email is used and customers can't reply into a real inbox.

1. **Make the Gmail account.** Create a new Google account just for this, for example `colorgenius.noreply@gmail.com` (any free name works). Use a strong password and keep it to yourself.
2. **Make the EmailJS account** at emailjs.com (Sign Up, free).
3. **Connect Gmail:** in EmailJS, **Email Services → Add New Service → Gmail → Connect Account**, sign in with the new Gmail account, allow it to send email, then **Create Service**. Copy the **Service ID** (like `service_abc1234`).
4. **Make the template:** **Email Templates → Create New Template**, then fill in:
   - **Subject:** `{{subject}}`
   - **Content** (switch to the code `<>` view and paste):
     ```html
     <div style="font-family:Arial,sans-serif;font-size:15px;color:#222">
     <p><b>{{project_name}}</b></p>
     {{{message_html}}}
     <p style="color:#777;font-size:12px">Sent by ColorGenius from a do-not-reply address. Replies to this email aren't read.</p>
     </div>
     ```
   - **To Email:** `{{to_email}}`
   - **From Name:** `{{from_name}}`
   - **Reply To:** the do-not-reply Gmail address itself.
   - **Save**, and copy the **Template ID** (like `template_abc1234`).
5. **Copy the Public Key** from **Account → General**.
6. Put the three IDs in `js/config.js` (`serviceId`, `templateId`, `publicKey`) and publish the site. They're public IDs, safe to keep in the code. Nothing else changes: the Email boxes now show **Send**.
7. **If emails land in spam:** a brand-new Gmail account sending automated mail has no track record yet, so Gmail is wary of it at first. Ask the first few people to tap **Not spam** (and add the address to their contacts); Gmail learns from that and it usually gets better within a few weeks. The surest fix is sending from your own web address (a domain, about $10–15 a year) through a sending service EmailJS supports, such as Brevo or Mailgun, set up with SPF and DKIM records.
8. If EmailJS offers it under **Account → Security**, limit it to this site's address (`howzit5217.github.io`) so the IDs only work from here.

## Setup, kiosks and settings

- **First-time setup** asks two things, each with a Next button: who uses the device (paint store staff, me for my home, or a store kiosk) and which store. Picking a store turns on the brands it usually carries:

  | Store | Paint | Stain | Spray paint |
  | --- | --- | --- | --- |
  | The Home Depot | Behr, Glidden, PPG, KILZ | Minwax, Varathane, Olympic | Rust-Oleum, Krylon |
  | Lowe's | Valspar, HGTV Home | Cabot, Minwax | Rust-Oleum, Krylon |
  | Ace Hardware | Benjamin Moore, Clark+Kensington, Magnolia Home | Minwax, Varathane, Cabot | Rust-Oleum, Krylon |
  | Menards | Dutch Boy | Minwax, Varathane | Rust-Oleum, Krylon |
  | Walmart | Glidden, KILZ | Minwax, Varathane | Rust-Oleum, Krylon, Montana GOLD |
  | Sherwin-Williams | Sherwin-Williams | SuperDeck, Minwax | Krylon |
  | Benjamin Moore store | Benjamin Moore | Minwax | — |
  | PPG Paints store | PPG, Glidden | Olympic | — |
  | Dunn-Edwards / Diamond Vogel | Their own brand | — | — |

  "Another store" lets you pick the brands yourself. Paint or stain can be switched off if the store only does one, and spray paint on its own (a store with no spray paint has it off).
- **Kiosk mode:** bigger text and buttons, no Settings button, and after 2 minutes with nobody using it, it asks "Still there?" and starts over with an empty project.
- **Kiosk PIN:** kiosk mode can't be turned on until a PIN of 4 to 8 numbers is made (and typed twice to make sure). On the kiosk, the **Staff** lock button at the top asks for it, then offers **Leave Kiosk Mode** or **Open Settings** (settings lock again as soon as you leave them). Five wrong tries locks the keypad for 30 seconds. In normal store mode, Settings → Who Uses This → **Change PIN** makes a new one. The PIN is stored on the device only as a salted hash.
  - A kiosk turned on before PINs were added has none: the **Staff** button asks for a new PIN, then unlocks.
  - **Forgot the PIN?** under the keypad: press and hold **Reset** for 4 seconds to reset the settings and PIN and run setup again. Projects and imported colors stay. Anyone at the kiosk can do this too, so it's a way back in, not extra security.
- **No kiosk? Use shoppers' phones:** Settings → **No Kiosk? Use Shoppers' Phones** shows a QR code. Scanning it with a phone's camera opens ColorGenius on that phone in kiosk mode, already set up like this store: its store and store brand, which paint, stain and spray paint brands and color collections are on, paint, stain and spray paint on or off, and quick or detailed questions. The whole setup rides inside the link (`#/kiosk/...`), so there's no server or account. **Print a Sign** prints a letter-size sign with a big code and three easy steps; **Email the Sign** sends its link; **Copy Link** copies the link. Change the store or brands and the code changes with them, so print a new sign after a change.
  - On a phone, kiosk mode keeps normal-size text and doesn't start over by itself (it's the shopper's own phone). Settings stay locked. The **Staff** button asks for the PIN if that phone has one; otherwise it offers **Press and Hold to Leave** (2 seconds), which puts back the phone's earlier setup (so a staff member testing the sign gets their own settings back) or starts setup.
  - A store's own kiosk ignores the link, so its setup only ever changes behind the PIN.
  - The QR code is made inside the app (`js/qr.js`, no outside service, works offline). When the app runs on a computer at `localhost`, the code points at the public site set in `js/config.js` (`siteUrl`), since a phone can't open the computer's own address.
- **Settings:** who uses it; store, store brand and "only suggest the store brand"; paint, stain and spray paint on or off; quick or detailed questions and how many colors to show; **color codes** as hex, RGB or both (the picker, Look Up, color pages, the camera, printouts, emails and the desk ticket all follow it; both to start with); bigger text, 3D rooms, light or dark, the light picker, less motion; LRV, warnings, matches, chip locations and discontinued colors; screen tuning; paint, stain and spray paint brands, color collections and paint lines; importing colors from a CSV file; getting the app, running setup again and resetting everything.
- **Brands:** every paint, stain and spray paint brand in Settings → Brands shows its own logo (see Logos under Colors included). An imported brand shows a few of its colors instead. The count at the top ("12 of 19 on · 26,878 colors") changes the moment a switch is flipped.
- **Color collections:** brands that split their colors into collections can have each switched off (Benjamin Moore's Classic, Color Preview, Historical, Off-White, Affinity, Color Stories, Designer Classics, Williamsburg and stain colors; Magnolia Home's collections; Clark+Kensington's cards; PPG and Glidden code sets; Diamond Vogel's collections). Picks, matches and pairings skip collections that are off.
- **Screen tuning:** a one-minute calibration matches the screen to white paper and a real chip, then adjusts every swatch and the 3D rooms. Browsers can't read a monitor's brightness, color profile or night-light setting, which is why this exists.
  - **The light here comes first:** tap the bulbs where the screen is, by the number on the bulb or its box (Warm 2700K, Soft White 3000K, Bright White 4000K, Daylight 5000K, or any number from 2100K to 6000K on the slider), or Daytime (window light) or Not Sure. White paper under warm bulbs looks warm, so the screen's white starts warmer to match it: a little less than half way toward the bulbs' color, since eyes count a screen partly as a light of its own. The warmth and brightness sliders then only fine-tune it. Most stores use 4000K or 5000K lights.
  - **Moved to a room with other bulbs?** Settings → Screen Color → **Light where this screen is**: tap them (or slide to their number; it's saved when the slider is let go) and the tuning moves with them, keeping the fine-tuning, with no need to tune again.
  - **The light picker knows it:** on a screen tuned under, say, 4000K bulbs, Bright White bulbs show the chip just as it looks there, and daylight shows it cooler than that (so warm bulbs aren't counted twice).

## The advice behind the picks

- **Warnings** in plain language: colors that will read too dark or light in that light, north light turning cool grays icy, sun turning creams yellow, undertones that lean green, pink or purple, clashes with wood, tile or brick, bulb effects, bold colors on full walls, ceilings that will feel lower, dark colors on vinyl siding, fading outdoors, and coverage and primer needs. Stains add blotchy woods, gray stains on red oak, cherry darkening, finished wood that can only go darker, new pressure-treated wood, cedar tannin bleed, solid stain on decks, recoat timing, and dark floors and hot decks.
- **Primer:** stain-blocking, bonding, drywall, high-hiding, wood, oil-based for cedar and knots, masonry or metal, with products (the store's own brand first) and whether to tint it.
- **Paint lines** for Benjamin Moore, Sherwin-Williams, Behr, Valspar, HGTV Home, Dutch Boy, PPG, Glidden and Dunn-Edwards, matched to the job (bath paint for bathrooms, enamel for cabinets and trim, scuff-resistant for kids' rooms, porch & floor paint for floors). Each line can be switched off to match what the store carries.
- **Pairings** for trim, lighter and deeper versions and an accent, and the **closest color in every other brand** by measured color difference (ΔE 2000). For far-apart colors (a screen color brighter than any paint, like a vivid purple, blue or green) three changes keep the closest color the right color: ΔE 2000's blue-region term can't shrink a big difference below 70% (it made a dull blue-gray the "closest" to a vivid purple), and a big hue difference measured in OKLab counts too (Lab bends blue toward purple, so a vivid royal blue could beat a softer purple), and lightness counts up to a third less (ΔE 2000's own lightness weight, kL, up to 1.5), so a neon green gets a vivid green rather than a pale lime. Colors under about 4 apart are measured exactly as ΔE 2000 does. Look Up says when no paint is as bright as the color looked up. The same measure finds the closest spray paints and stains, and the paint the any-color picker goes to.

## Colors included

| Brand | Colors | LRV | Source |
| --- | ---: | --- | --- |
| Sherwin-Williams | 1,948 (1,728 current) | Brand | Sherwin-Williams color service |
| Benjamin Moore | 4,022 | Brand | benjaminmoore.com collections |
| Behr | 5,698 | Calculated | behr.com color data |
| Valspar | 1,596 | Brand | Sherwin-Williams color service |
| PPG / Pittsburgh Paints | 3,255 | Brand | pittsburghpaints.com |
| Glidden | 3,185 | Brand (via PPG codes) | glidden.com |
| HGTV Home by Sherwin-Williams | 900 | Brand | Sherwin-Williams color service |
| Dutch Boy | 1,340 | Brand | Sherwin-Williams color service |
| Dunn-Edwards | 2,275 | Brand | dunnedwards.com |
| Diamond Vogel | 1,324 | Calculated | diamondvogel.com |
| Clark+Kensington | 1,390 | Calculated | Ace Hardware color data |
| Magnolia Home | 165 | Calculated | Ace Hardware color data |
| KILZ | 827 | Calculated | Older public list |
| Vista Paint | 2,785 | Calculated | Older public list |
| Hallman Lindsay | 1,469 | Calculated | Older public list |
| Colorhouse | 128 | Calculated | Older public list |
| Kelly-Moore (closed in January 2024) | 3,785 | Calculated | PaintDB |
| Pratt & Lambert | 1,002 | Calculated | PaintDB |
| C2 Paint | 496 | Calculated | PaintDB |
| Resene | 2,041 | Calculated | Resene official swatch file |
| Farrow & Ball | 282 | Calculated | Older public list, plus 150 newer colors from PaintDB |
| Little Greene (UK) | 257 | Calculated | PaintDB |
| Dulux (UK / Ireland) | 1,032 | Calculated | PaintDB |
| Crown (UK) | 1,164 | Calculated | PaintDB |
| Dulux Valentine (France) | 889 | Calculated | duluxvalentine.com colour pages |
| Flexa (Netherlands) | 1,028 | Calculated | flexa.nl colour pages |
| Sikkens (Netherlands / Germany) | 5,256 | Calculated | sikkens.de colour pages |
| Dulux Australia (also New Zealand) | 4,974 | Brand | dulux.com.au Colour Atlas |
| Plascon (South Africa) | 1,775 | Calculated | plascon.co.za colour list |
| Sico (Canada) | 1,707 | Calculated | sico.ca colour families |
| Coral (Brazil) | 2,182 | Calculated | coral.com.br colour pages |
| Suvinil (Brazil) | 1,788 | Calculated | suvinil.com.br colour pages |
| Jotun (Norway, sold worldwide) | 1,133 | Calculated | PaintDB |
| Tikkurila (Finland) | 2,446 | Calculated | PaintDB |
| Caparol (Germany) | 1,613 | Calculated | PaintDB |
| Hempel (Denmark) | 899 | Calculated | PaintDB |
| Nerolac (India) | 1,846 | Calculated | nerolac.com colour catalogue |
| Asian Paints (India) | 2,221 | Calculated | PaintDB |
| Berger Paints (India) | 1,575 | Calculated | PaintDB |
| Nippon Paint (Singapore / Malaysia) | 2,720 | Calculated | PaintDB |
| RAL Classic (color standard) | 217 | Calculated | Wikipedia's list of RAL colours, checked against Sikkens' RAL colors |

**PaintDB:** colors marked PaintDB are from [PaintDB](https://paintdb.com/about)'s open color data, used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). It's for brands whose own sites don't give their colors in a form that can be read. These brands have had very little checking, so the app labels every one of their colors **Not verified**, the 150 newer Farrow & Ball colors included: in lists, results, the color's page, Look Up, projects, See It All Together, full screen, Settings and setup, and on what leaves the app: printouts, emails, copied lists, shared projects and the paint desk ticket. Items from Which Paint to Buy, exact colors that name one of these as the closest paint, and solid stains made from one are labeled too. The label doesn't change what's picked or how colors are matched (`flags` bit 64 in the data). Here is what was compared:

- **Compared with the brand's own site, one color each:** Dulux (UK)'s Timeless is the same. Jotun's Classic White is 2.1 apart (#F0EFEA on Jotun's site). C2's A Cappella doesn't agree: C2's page gives it an LRV of 74.2, and PaintDB's color works out to 45. For Tikkurila's F300, a color close to it is on the page, but it wasn't confirmed to be that swatch.
- **Compared with another color site, not the brand's, one color each:** Pratt & Lambert and Kelly-Moore. Both agreed.
- **Not compared with anything:** Little Greene, Crown, Caparol, Hempel, Asian Paints, Berger Paints and Nippon Paint.
- **Names against colors:** checked by a rough word test (whites are light, blues are blue) for the brands with real color names. Tikkurila, Hempel, Caparol and most of Crown have none to check.
- **Brands the app already had from elsewhere:** PaintDB has twelve of them. Eight agree closely (Sherwin-Williams, Benjamin Moore, Behr, Dunn-Edwards, PPG, Glidden, Dulux Australia and Plascon). Four don't: Nerolac, Resene, Valspar and Farrow & Ball. The app keeps its own lists of the first three. The 150 added Farrow & Ball colors are PaintDB's, though only 3 of the 130 Farrow & Ball colors in both lists have the same value.

Some names were tidied: Jotun's and Nippon's all-capital names, Little Greene's lower-case ones, and a stray letter in front of some Kelly-Moore and Asian Paints names. Tikkurila, Hempel and many Crown colors go by their code only, so the code is also the name.

Brands from outside the US are in Settings → Brands → International, switched off until a store turns them on. Search also knows every brand by name (`plascon moody blue`, `sico london cab`, `dulux vivid white`).

**Brands' own color pages:** Dulux Valentine, Coral, Flexa, Sikkens and Suvinil have a page for each color on their websites, listed in the site's public site map, with the color's value on the page. `tools/fetch/color_pages_fetch.mjs` reads them one at a time, keeping to the wait each site's robots.txt asks for. A color sold in several product ranges has a page in each, so it's kept once (same name and color). For Dulux Valentine, Coral, Flexa and Suvinil, names with a color word in French, Portuguese, Dutch or English (vert, azul, rood…) were checked against their colors, and fewer than 2% didn't fit. Sikkens' colors go by code, so its 2,050 NCS colors were checked loosely for how dark and how strong their codes say they are (not for hue). The code is the brand's own: Suvinil's color code (like K149), Sikkens' color code (like C9.10.50, or an NCS or RAL number for colors Sikkens mixes to those systems), and AkzoNobel's color number for Dulux Valentine, Coral and Flexa, whose colors go by name. A Flexa color's page shows the Flexa range it's from as its collection.

Also looked at, but not included:

- **Taubmans, Haymes and Wattyl (Australia):** their websites, and the stores that sell them (Bunnings, Mitre 10), answer automated reading with a "verifying your connection" check. Haymes' color library for architects needs an account.
- **Comex (Mexico):** its site loads colors with a script, and its color pages carry no values. Stores that sell it list products, not colors.
- **Boysen (Philippines):** its sites show only each year's trend palette, not the whole range.

**RAL Classic:** RAL doesn't publish a table of screen colors, and its color pages are closed to automated reading, so the values come from Wikipedia's [List of RAL colours](https://en.wikipedia.org/wiki/List_of_RAL_colours) (`tools/fetch/ral_fetch.mjs`). They agree with Sikkens' own colors for the 188 RAL colors it mixes (a median color difference of 2.2, 174 of them under 5), apart from some blues. The older public list the app had before differed from them by more than 5 for 97 of its 213 colors (Colza Yellow 1021 was #F3DA0B, not #F6B600). Names are the ones the app already had; RAL's own list of names couldn't be read to check them. It was also missing RAL 2017, 6031, 6039 and 9012, and had four names misspelled.

**Logos:** every brand shows its own logo in Settings → Brands (`img/brands/<id>.png`). Each one comes from the brand's own website: its icon, or the logo in its page header. A few came from other places. Kelly-Moore and Colorhouse have closed, and Pratt & Lambert's site now goes to Valspar, so theirs are from their old sites as the Internet Archive saved them. Tikkurila's is from Wikimedia Commons, and Benjamin Moore's is a larger copy of its logo from there. Every tile is the same shape (64 by 40, drawn at 3x). A square icon sits in the middle, and a wordmark fills the width. Logos made for a dark header (Resene, Dulux Australia, Plascon) sit on the color the brand shows them on.

**Wood stains** (753 stain colors; each brand can be switched off in setup or Settings):

| Brand | Stains | Kinds | Source |
| --- | ---: | --- | --- |
| Minwax | 280 | Wood tones and whitewash (interior) | Sherwin-Williams color service |
| Cabot | 196 | Semi-transparent and semi-solid (exterior) | cabotstain.com color pages |
| Olympic | 99 | Solid and semi-transparent (exterior) | olympic.com color page, averaged swatch photos |
| Varathane | 79 | Fast Dry, Premium, Water-Based and Gel stains (interior) | rustoleum.com product pages, averaged color chip photos |
| Sherwin-Williams SuperDeck | 99 | Semi-transparent, plus solid Deck & Dock coatings (exterior) | sherwin-williams.com stain color pages, averaged swatch photos |

Minwax publishes each stain as several swatches without saying which product or wood each shows, so the middle swatch stands for the color. The lightest and darkest are kept as its range. Olympic and SuperDeck show their stains only as photos (on cedar or treated pine), so each color is the average of its own photo (`tools/fetch/average_swatches.js`). Cabot's solid colors show no value on its site, so only its semi-transparent and semi-solid colors are included.

Inside jobs use Minwax and Varathane. Outside jobs use the outdoor brands that are on. With none on, Minwax tones are shown as tone guides. Outdoor solid stains come from the stain brands' solid colors, or from paint colors when no solid stain colors are on.

| Brand | Spray paints | Lines | Source |
| --- | ---: | --- | --- |
| Rust-Oleum | 663 | Painter’s Touch 2X, Universal, Stops Rust, Specialty (high heat, appliance epoxy, metallic, glitter and more), Chalked, American Accents 2X, Low Odor, Rust-O | rustoleum.com product pages (the brand’s own color values; 166 metallic, hammered, glitter and stone finishes averaged from their photos) |
| Krylon | 356 | Fusion All-In-One, COLORmaxx, Rust Tough, Chalky Finish, Premium Metallic, Décor Selects, Short Cuts and specialty finishes | krylon.com color chart (the brand’s own values; metallics, glitters and textures averaged from their photos) |
| Montana GOLD | 200 | Montana GOLD artist spray paint | montana-cans.com color pages (the brand’s own values) |

Valspar's spray paint (sold at Lowe's) isn't included: Valspar doesn't publish values for its spray colors. `tools/fetch/spray_fetch.mjs` downloads all three brands, and `tools/build-data.mjs` writes `data/sprays.js`.

Varathane's chip photos can't be read by a browser, so they're averaged with Windows' built-in image library (`tools/fetch/average_chips.ps1`).

Not included, because the brands don't publish color values in a form that can be read: Behr stains (behr.com blocks automated access), Valspar stains (loaded only through a third-party search service; the PDF color card has no readable names), Thompson's, Ready Seal and Benjamin Moore Arborcoat/Woodluxe (beyond the handful of exterior stain colors in its paint data).

All colors were collected on 2026-11-23, Dulux Australia, Plascon, Sico and Nerolac on 2026-11-24, and the PaintDB brands, Dulux Valentine, Coral, Flexa, Sikkens and Suvinil on 2026-11-29. "Calculated" LRV comes from the color value and is usually within a couple of points of the printed number; the app marks it with an asterisk. Screen colors are each brand's own digital values. Always confirm with a physical chip.

## Run it

Open `index.html` in a browser, or start the small local server:

```
npm start
```

Then open http://localhost:5173. Other devices on the same network can use the computer's address and port 5173.

## Install it on a phone

The site must be online at an `https://` address. GitHub Pages works and is free. Open that address on the phone, then go to Settings → The App → **Get the App**:

- **Android**: the install prompt opens. Tap **Install**.
- **iPhone / iPad**: follow the steps shown. Tap Share, then **Add to Home Screen**, then Add.

The installed app opens full screen without browser bars and works offline. On iPhone it keeps its own settings and lists, separate from Safari.

**Updates are yours to start.** The app keeps running the version it has (it works offline the same way). When a new version is published, it downloads in the background and waits:

- When the app opens (or comes back after 20 minutes or more away) with a new version ready, a popup says so. Its only button is **Update**: it can't be closed any other way, and nothing behind it can be used until you press it.
- If a new version arrives while someone is in the middle of something, only an **Update** button appears in the top bar, so nobody is interrupted. The popup shows the next time the app opens. A kiosk shows it when it starts over for the next shopper.
- Settings → The App → **Updates** shows which version is running, with **Check for Updates** (or **Update Now** when one is ready).
- Pressing Update switches to the new version and reloads once. Projects, settings and imported colors stay.

The weekly popular colors (`data/popular.js`) aren't a new version of the app, so they still refresh on their own. To publish a new version, push changes to `main` with `VERSION` in `sw.js` bumped. GitHub Pages publishes within a minute or two, and the app looks for it every time it opens, every half hour while open, and whenever it comes back to the front.

## Browsers

ColorGenius works in Chrome, Edge, Safari (iPhone, iPad and Mac), Firefox, Samsung Internet and Opera, and in versions back to about 2021: Safari 14.1 and iPhones on iOS 14.5, Chrome and Edge 84, Firefox 78, Samsung Internet 14. Newer features only add polish, and each has a fallback written next to it:

- Shared project links are squeezed with the browser's own compression where it has it. Browsers without it (Safari before 16.4, Firefox before 113, Chrome before 103) open them with the app's own decoder (`js/inflate.js`).
- 3D rooms need WebGL 2 (Safari 15 and up); without it the rooms show as flat pictures. Full screen uses Safari's older name for it where needed; iPhones don't allow pages to go full screen, so the colors fill the window instead.
- The camera needs a browser that allows it (any current phone browser); otherwise the button says so.
- Stylesheet: plain colors before every mixed color, a spacer for boxes that keep their shape where `aspect-ratio` is missing, and classes set by the app instead of `:has()`.
- A browser too old to run the app at all (Internet Explorer, or a device not updated since about 2018) shows a clear note asking for an up-to-date browser, instead of a loading screen that never ends.

`tests/compat.test.mjs` checks all of this, so a change that would break an older browser fails the tests.

## Tests

```
npm test
```

The tests check the color math against published reference values. The closest-color tests run through the whole color range (216 colors evenly through RGB, against every brand): a color gets a paint of its own hue, never a gray, whenever the brand makes one (under 1% miss, against 11.5% with plain ΔE 2000), and a white, gray or black never gets a colored paint. Vivid purples, blues, greens, reds, oranges and yellows are checked one by one in the big brands. They also check that every brand file is complete and valid, and that search (including hex and RGB values), recommendations for every job, warnings, cross-brand matches, the CSV import and the offline file list all work. The paint department tests check the roller naps and brushes for every job, the supplies, the quart, gallon and bucket math, how much paint a room takes, and that Which Paint to Buy gives the right paint, finish and primer for each kind of job. The QR code test reads every code back with a separate, by-the-book reader: it checks the layout, the format and version bits and every Reed-Solomon block, then decodes the link and compares it.

## Updating the colors

`tools/fetch/` has the scripts used to download each brand's public color list (`world_fetch.mjs` reads Dulux Australia, Plascon, Sico and Nerolac). For the PaintDB brands, download https://paintdb.com/data/paintdb-colors.csv into the folder as `paintdb-colors.csv`. `color_pages_fetch.mjs` reads Dulux Valentine, Coral, Flexa, Sikkens and Suvinil. A brand with no new download keeps the file it has, so one brand can be added or refreshed on its own. `tools/build-data.mjs` turns those downloads into the files in `data/`:

```
node tools/build-data.mjs <folder-with-downloads>
```

Brands change their websites, so a script may need adjusting before the next refresh. If you change any app files, bump `VERSION` in `sw.js` so installed apps pick up the update.

## Notes

Paint color names, numbers and swatch values belong to their brands. This tool is for helping pick colors at the counter. It is not affiliated with any paint company.
