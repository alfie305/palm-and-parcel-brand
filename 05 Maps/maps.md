# The maps

Your pick: the hand-drawn map look (Nov 24, 2026). Used on market posts. **Never on news posts** (those use photos).

## Each place has four pictures

| File | What | Where it's used |
|---|---|---|
| 1-hand-drawn-cover.png | The real map, redrawn by hand by the AI, blank bands at top and bottom for our words | The cover (slide 1) |
| 2-paper-map.png | Our true map on cream paper | Light slides; the "where they cut" pins |
| 3-night-map.png | Our true map, faint, on dark green | Behind the big numbers on dark slides |
| 4-ink-lines-given-to-the-AI.png | Plain black lines | What the AI traces over. Never posted. |

Made so far: Aventura, Coral Gables, Hialeah. Every other place still needs its maps (the plain maps are free; the
hand-drawn cover is about 11 cents a place, made once).

## How the maps stay true

1. **The streets are real.** Our own code draws each map from OpenStreetMap: every street, shoreline, canal and park
   in its true spot.
2. **The landmarks are checked.** Each one (Aventura Mall, the Biltmore, Hialeah Park...) was looked up in
   OpenStreetMap and saved with its exact spot and record. The list is landmarks-checked.ts. A landmark not in
   OpenStreetMap never goes on our maps. (We did this after an AI map put Domino Park in Hialeah.)
3. **The AI only redraws.** It gets our true map and is told: keep every street where it is, change only the style.
4. **Every word is ours.** The city name, the landmark names and the numbers are put on by our code at the true spots.
5. **Pins are placed by math** from each building's spot onto our true map, never onto the AI drawing.

## Rules

- "© OpenStreetMap contributors" goes on every slide that shows a map.
- **No Mapbox or Google maps** in posts. Their terms forbid making pictures from them or giving them to an AI.
- Pins mark buildings or neighborhoods. **Never a single house** (we never point at another agent's home).
- Every pin sits fully inside the map. (Today one Aventura pin sits on the edge: to fix.)
- The hand-drawn cover was checked by eye. The plan adds a computer check: lay the true map over the drawing and
  measure that the water and main roads didn't move.
- Whole-market posts will use one map of the coast, from Miami-Dade up through Broward (not made yet).
