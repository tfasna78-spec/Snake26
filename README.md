# The Snake War of Electric

The Snake War of Electric is a mobile-first 3D snake arena game built with Three.js and Capacitor for Android.

## Game features
- 3D arena with a follow camera
- Touch joystick and boost control
- Food collection, snake growth, score and local best score
- AI rival snakes
- Optional Supabase account, score saving and online leaderboard
- In-game account deletion and privacy policy

## Build
From the `game` folder run `npm install` then `npm run build`.

The Android GitHub Actions workflow builds a debug APK for testing and an unsigned release AAB artifact. A signed Play upload bundle still requires a private upload key managed by the developer/parent or guardian.

## Current limitations
The rivals are local AI opponents, not live human multiplayer. Scores are client-submitted and should be treated as casual leaderboard scores, not cheat-proof competition. The app must be tested on real Android devices and its privacy, child-safety, Data safety, and Play listing details reviewed by a parent/guardian before public release.

## Privacy
[Read The Snake War of Electric privacy policy](https://raw.githubusercontent.com/tfasna78-spec/Snake26/main/game/privacy.html).
