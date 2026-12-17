# LUSHRUNNER

Follow a glowing traveller across 25 chapters, from the flower fields to the snow. Wander beyond the gates, grow a forest, fish at eight lakes or trade your catch for a meal.

## Play

Open **index.html** in a modern browser. The page contains the game, graphics and audio. No build step or network connection is required. For local hosting, run `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000/.

Progress lives in browser storage. Keep using the same browser and address to return to your saves.

| Action | Desktop |
| --- | --- |
| Move and steer | W A S D or arrow keys |
| Walk, sprint, jump | Hold X, hold Left Shift, Space |
| Look around | Move the mouse, scroll to zoom, C to centre |
| Open the Wayside Guide | B |
| Plant, cast or reel | T |
| Talk or shop | E |
| Ride or dismount | R |
| Meditate | M |
| Play music or rest, change instruments | P, I |
| Fullscreen, pause | F, Escape |

On touch screens, drag on the left to move and on the right to look. Use the buttons for jumping, sprinting and nearby activities. To return to drag-only camera controls on desktop, turn off **Free mouse orbit** in Settings.

## Beyond the trail

- Plant a seed on clear ground off the path. Watch it grow for seven seconds or walk on once the seed is in the ground.
- Choose a fishing destination in the Guide. Cast from the bank and reel when the float lights up. Move away to cancel.
- At any market, sell one fish for two coins or three fish for one gold bar. Fruit, bread and desserts give different colours and strengths of light for 60, 100 and 150 seconds respectively.
- Check the Guide for your catch, planted trees and nine honours. Select **Return to arch** to resume the story.

## Development

The main game is the self-contained HTML, CSS and JavaScript in **index.html**. Shared rendering functions are registered in `startPainter` for the worker and also run on the main thread. The separate trading prototype in **game.html** has its own assets and tests.

Use Node.js 22 or newer. Run `npm test` for the original world tests. Run `npm install` and `npm run test:journey` for the canvas regression suites covering progression, shops, saves, NPC placement, fishing, planting, gait cycles, character gestures, mounts, instruments, meditation and sampled cinematics. Check sound, touch input and fullscreen in a browser.

The Pages workflow publishes the root game on pushes to main. **LUSHRUNNER_GitHub_Pages.zip** contains the standalone game and its icons.
