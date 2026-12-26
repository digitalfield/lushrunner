# LUSHRUNNER

Follow a glowing traveller across 50 chapters, from the flower fields to the snow. Wander beyond the gates, grow a forest, fish at eight lakes or trade your catch for a meal.

## Play

Open **index.html** in a modern browser. The page contains the game, graphics and audio. No build step or network connection is required. For local hosting, run `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000/.

The title screen fills the window. The first menu selection requests browser fullscreen where supported. Press F or use the corner icon to change display mode. If the browser declines, play continues in the window.

Choose with the mouse, touch, or arrow keys and Enter. Escape returns from a submenu. Standard gamepads can use the D-pad or left stick and the bottom and right face buttons to select and go back in the title and pause menus. Gameplay uses keyboard and mouse or touch.

**Continue journey** shows the autosaved chapter. **Load journey** lists the autosave and manual slots. **New journey** asks before replacing an autosave. During play, pause and choose **Save & title** to return to the opening landscape.

Each new journey draws a different trail, with winding paths, hidden keepsakes and changing encounters. Saves remember the route. Earlier 25-chapter saves are mapped onto the longer world with their collected coins, gold, keepsakes and purchases. Trail shapes and local positions change.

Progress lives in browser storage. Keep using the same browser and address to return to your saves.

| Action | Desktop |
| --- | --- |
| Move and steer | W A S D or arrow keys |
| Walk, sprint, jump | Hold X, hold Left Shift, J |
| Take off or land | Tap Space |
| Perform a barrel roll, loop or twirl in turn | J during flight |
| Choose the next sky creature while flying solo | Q |
| Call or release the selected creature | R during flight |
| Show or put away a keepsake, cycle items | V, Shift + V |
| Look around | Move the mouse, scroll to zoom, C to centre |
| Open the Wayside Guide | B |
| Plant, cast or reel | T |
| Talk or shop | E |
| Ride or dismount | R |
| Meditate | M |
| Play music or rest, change instruments | P, I |
| Fullscreen, pause | F, Escape |

On mobile, drag the left thumbstick to steer and walk or run. Swipe on the right to look around. Tap Sprint to toggle it and ◎ to centre the camera. Tap Fly to lift off and Land to touch down. When riding, the same button becomes Jump. Nearby actions appear within thumb reach. To return to drag-only camera controls on desktop, turn off **Free mouse orbit** in Settings.

## The long trail

The 50 arches span 20.04 km before bends and detours. Sprint along either lane for a speed boost. Release the steering keys near the centre of a lane for gentle steering assistance. Steer into the fork for bonus coins and gold. The full route has 2,050 coins, 200 gold bars and 150 keepsakes. Guided runs follow the main lane. Return for the other lane in free roam.

Tap Space on foot to fly from the beginning of the journey, in free roam or after the ending. Tap again to land. Steer normally, sprint to fly faster and release movement to hover. Space also jumps while riding. Dismount to fly.

## Sky trails

Each chapter has a flight-only detour. Tap Space or Fly, then steer towards the coloured coins on either side of the road. Once aligned, sprint without steering for gentle assistance. Each route curves out to a winged cup and leads back towards the next arch.

| Sky pickup | Added to your purse |
| --- | --- |
| Moon coin | 2 coins |
| Rose coin | 3 coins |
| Sun coin | 5 coins |
| Gold feather | 1 gold bar |
| Twin ingots | 2 gold bars |
| Winged cup | 10 coins and 2 gold bars |

There are 50 cups and 1,000 other aerial pickups. These rewards brighten the traveller and are tracked separately from the ground trail totals. Open **Guide → Winged cups** to check which chapters still have a trophy. Revisit missed trails in free roam. Each pickup pays once per journey.

## Optional quests

Open Guide (B) and expand **Optional quests**. Each region has six quests. Pin any unfinished quest for a compass arrow, distance and instructions. Selecting the pinned quest again clears it. Nearby hints can be switched off independently. No quest is needed to enter an arch.

- Gather wandering lights on the ground or fly through star hoops in sequence.
- Walk up to a postbox and use T or its touch prompt to take a letter. Deliver it to the second postbox. Light the lanterns the same way.
- Play eight beats beside the singing reeds or take out a toy or trinket at a memory shrine.

Each quest grants eight coins and one gold bar once. Progress, the pinned quest and hint preference are saved. After an excursion use **Return to arch** in the Guide to rejoin the story.

## Keepsakes in the world

Follow turquoise butterflies away from the trail to find toys and trinkets. On foot, press V or tap **Keepsake** to bring out the selected item. Walk around with it, orbit the camera, or press Shift + V or tap **Next** to change it. Press V again or tap **Put away** to stow it. To pick a specific object, open the pause menu, choose **Keepsakes**, browse the chapters and select a collected item. Poems remain in the album.

The Guide tracks four favours. Plant three trees in the valley, water three flowers in the forest, catch three fish in the desert and perform eight beats on each of the three instruments in the snow. Each completed favour earns 12 coins and one gold bar. Use P to collect an instrument, then P away from a campfire to perform. Use I between performances to change instruments.

## Trail activities

Follow the floating diamonds. Step on three musical stones, water three flower beds or send a paper lantern into the sky. Use T or the nearby touch button for flowers and lanterns. You can return at any time. Completing an activity adds two coins to your purse once per chapter. The Guide shows how many you have finished.

## Sky riders and 3D scenery

After take-off, choose a jade dragon, sun falcon or moonray. On touch devices use **Next creature**, **Ride** and the named trick button. Release your mount to change creatures. Tricks work solo or mounted. A saved flight remembers the creature. Landing releases it.

Footprints follow your stride in the forest, on wet valley ground, on desert sand and in snow. They fade after 21 seconds of movement time. The renderer projects local geometry into the terrain camera, with textured foliage and lighter distant models. For slower devices leave Adaptive detail enabled, or turn off **3D scenery** to use the Classic scenery renderer. Flight controls and footprints work with both.

The previous version is archived on the [pre-3D branch](https://github.com/digitalfield/lushrunner/tree/backup/pre-3d-20261226).

## Weather on the trail

Each new journey has a different forecast that follows the landscape, including in free roam. Two chapters have rain and one has a storm. Other chapters can bring mist, amber haze or snow. The forecast is saved with your progress.

- Each rainy or stormy chapter has its own named stall. Press B or tap Guide, follow the named route, then press E or tap the stall name to buy food or trade fish. The names stay with your journey.
- The single warm light at the heart brightens with food, discoveries, coins and chapter progress.
- In Settings, Reduced motion removes storm flashes. Turning off Weather and particles clears the skies.

## Beyond the trail

- Plant a seed on clear ground off the path. Watch it grow for seven seconds or walk on once the seed is in the ground.
- Choose a fishing destination in the Guide. Cast from the bank and reel when the float lights up. Move away to cancel.
- At any market, sell one fish for two coins or three fish for one gold bar. Fruit, bread and desserts give different colours and strengths of light for 60, 100 and 150 seconds respectively.
- Check the Guide for your catch, planted trees and nine honours. Select **Return to arch** to resume the story.

## Bars and fireside activities

Open Guide and pick a destination labelled Bar to walk there. Use E or tap the bar name when close. Each region has two bars. Buy beer for one coin, cider for three coins or wine for one gold bar. Food, fish trading and their achievements remain separate.

Choose Fireside activities for a free lantern commission or a glowstone cave walk. Complete the frame steps in order. Tap panes to rotate them and swap pairs to match the requested pattern. Rhythm mode adds an optional timing bonus. Each host remembers completed lanterns and hangs up to five on the bar.

In the cave, move one square at a time toward the flag. Your pack holds three glowstones. You can undo steps, roll a new map or return to the fire without losing any money. The 14-step and 10-step routes offer extra coins. Completed rewards and trust are saved. Unfinished puzzles reset when you leave.

## Development

The main game is the self-contained HTML, CSS and JavaScript in **index.html**. Shared rendering functions are registered in `startPainter` for the worker and also run on the main thread. The separate trading prototype in **game.html** has its own assets and tests.

Use Node.js 22 or newer. Run `npm test` for the original world tests. Run `npm install` and `npm run test:journey` for the canvas regression suites covering progression, shops, saves, NPC placement, fishing, planting, gait cycles, character gestures, mounts, instruments, meditation, sampled cinematics, weather spacing and legacy balances. Check sound, touch input and fullscreen in a browser.

The Pages workflow publishes the root game on pushes to main. **LUSHRUNNER_GitHub_Pages.zip** contains the standalone game and its icons.
