# LUSHRUNNER landscape

Open project.godot in Godot 4.8. For the standalone gate, open scenes/detail_showcase.tscn and run the current scene. Use a 1920 × 1080 viewport for comparison. This scene was built from the supplied material example. The original design document and concept_ref.png were unavailable.

Run these commands from this directory on a fresh checkout.

```sh
godot --headless --path . --import
godot --headless --path . res://scenes/detail_showcase.tscn
```

A passing run prints AUDIT_OK and exits with status 0. The FPS printed during initialization is unrelated to sustained frame rate. Use a graphics renderer to inspect the image. The Web capture hook sends a base64 PNG to window.captureViewport when that function is present.

The gateway uses a separate ShaderMaterial override for each of three surfaces. Edit wear_masks and wear_levels in surface order. The masks modulate wear across the triplanar stone textures. Lighting uses four directional shadow splits in the showcase. The browser can reduce shadow detail under load. The presentation scene has no menu or gameplay dependencies. The game passes landscape and camera state to world.gd.

To rebuild the browser assets with Godot 4.8 and Python 3 after importing, keep the supplied parent index.html and godot-web folder together. Run from this directory.

```sh
godot --headless --path . --export-pack Web ../godot-web/godot.pck
python3 bundle.py
python3 bundle.py --offline
```

The first Python command updates the parent page and writes hashed chunks. The second writes the self-contained LUSHRUNNER.html. Only the chunks referenced in index.html need to be deployed.
