# LUSHRUNNER

Follow a glowing traveller across 25 chapters, from the flower fields to the snow. Wander beyond the gates, grow a forest, fish at eight lakes or trade your catch for a meal.

## Play

Serve this directory over HTTPS or run `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000/. Keep **godot-web/** alongside **index.html**. The smaller Pages archive retrieves missing runtime chunks from GitHub and needs internet access. The separate **LUSHRUNNER.html** build embeds the runtime for offline play.

Choose a landscape in Settings. Automatic chooses Performance on software renderers and moves to it if Godot remains slow after reducing detail. Performance uses the Godot tree, flower and cloud artwork in the canvas painter. Godot 4.8 forces the WebGL 2 landscape. Classic keeps the original look. The complete original browser game is also preserved at [b13934b](https://github.com/digitalfield/lushrunner/blob/b13934bb6327458f07a8300dfa24e3c4819eef6b/index.html).

In Godot mode, the engine renders the scenery and gates. The browser retains movement, interactions, saves, audio, character sprites and UI. See [the Godot project](godot/README.md) for the material audit and rebuild steps.

Each new journey draws a different trail, with winding paths, hidden keepsakes and changing encounters. Saves remember the route. Older saves retain their original paths.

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

On mobile, drag the left thumbstick to steer and walk or run. Swipe on the right to look around. Tap Sprint to toggle it, Jump to leap, and ◎ to centre the camera. Nearby actions appear within thumb reach. To return to drag-only camera controls on desktop, turn off **Free mouse orbit** in Settings.

## Trail activities

Follow the floating diamonds. Step on three musical stones, water three flower beds or send a paper lantern into the sky. Use T or the nearby touch button for flowers and lanterns. You can return at any time. Completing an activity adds two coins to your purse once per chapter. The Guide shows how many you have finished.

## Weather on the trail

Each new journey has a different forecast that follows the landscape, including in free roam. Two chapters have rain and one has a storm. Other chapters can bring mist, amber haze or snow. The forecast is saved with your progress.

- Each chapter with rain or a storm has a teal striped Rain Shop with a food sign beside the trail. Press B or tap Guide, select Walk to Rain Shop, then press E or tap Rain Shop at the counter. Buy food or trade your fish there.
- The single warm light at the heart brightens with food, discoveries, coins and chapter progress.
- In Settings, Reduced motion removes storm flashes. Turning off Weather and particles clears the skies.

## Beyond the trail

- Plant a seed on clear ground off the path. Watch it grow for seven seconds or walk on once the seed is in the ground.
- Choose a fishing destination in the Guide. Cast from the bank and reel when the float lights up. Move away to cancel.
- At any market, sell one fish for two coins or three fish for one gold bar. Fruit, bread and desserts give different colours and strengths of light for 60, 100 and 150 seconds respectively.
- Check the Guide for your catch, planted trees and nine honours. Select **Return to arch** to resume the story.

## Development

The main game is the self-contained HTML, CSS and JavaScript in **index.html**. Shared rendering functions are registered in `startPainter` for the worker and also run on the main thread. The separate trading prototype in **game.html** has its own assets and tests.

Use Node.js 22 or newer. Run `npm test` for the original world tests. Run `npm install` and `npm run test:journey` for the canvas regression suites covering progression, shops, saves, NPC placement, fishing, planting, gait cycles, character gestures, mounts, instruments, meditation, sampled cinematics, weather spacing and legacy balances. Check sound, touch input and fullscreen in a browser.

The Pages workflow publishes the root game on pushes to main. **LUSHRUNNER_GitHub_Pages.zip** contains the standalone game and its icons.
