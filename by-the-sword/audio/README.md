# River Gate recordings

The game plays [one continuous score](river-gate.mp3) alongside a separate [bird recording](birds.mp3) and the sounds of hammering, quenching and grinding. Open **Menu → Guide** for the music and forge credits.

| Start | Recording | Artist | License | Source audio |
| --- | --- | --- | --- | --- |
| 0:00 | [The Bard’s Tale](https://opengameart.org/content/medieval-the-bards-tale) | RandomMind | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [MP3](https://opengameart.org/sites/default/files/The_Bards_Tale.mp3) |
| 2:30 | [The Britons](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2600004) | Kevin MacLeod ([incompetech.com](https://incompetech.com/)) | [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/) | [MP3](https://incompetech.com/music/royalty-free/mp3-royaltyfree/The%20Britons.mp3) |
| Independent | [Ambient Bird Sounds](https://opengameart.org/content/ambient-bird-sounds) | isaiah658 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [Ogg](https://opengameart.org/sites/default/files/birds-isaiah658_0.ogg) |
| [Strike A](hammer.wav) | [Forging white-hot steel on a Lokomo A 100 kg anvil](https://freesound.org/people/ldezem/sounds/386122/) | ldezem | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [MP3](https://cdn.freesound.org/previews/386/386122_1655965-hq.mp3) |
| [Strike F](hammer-molenbeek.wav) | [Blacksmith’s anvil, Molenbeek](https://commons.wikimedia.org/wiki/File:WWS_Blacksmith8217sanvil.ogg) | Work With Sounds / La Fonderie | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | [Ogg](https://upload.wikimedia.org/wikipedia/commons/f/f8/WWS_Blacksmith8217sanvil.ogg) |
| [Quench Q1](quench-knife.wav) | [Hot Knife Quenched in Water](https://freesound.org/people/Clearwavsound/sounds/541035/) | Clearwavsound | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | [MP3](https://cdn.freesound.org/previews/541/541035_11502151-hq.mp3) |
| [Quench Q4](quench-metal.wav) | [metal_hissing.wav](https://freesound.org/people/vibe_crc/sounds/50620/) | vibe_crc | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [MP3](https://cdn.freesound.org/previews/50/50620_333536-hq.mp3) |
| [Grind G2](grindstone.wav) | [Sharpening the wood planer](https://commons.wikimedia.org/wiki/File:WWS_Sharpeningthewoodplanerlutherie.ogg) | Gaëlle Courtois, Work With Sounds / La Fonderie | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | [Ogg](https://upload.wikimedia.org/wikipedia/commons/b/b6/WWS_Sharpeningthewoodplanerlutherie.ogg) |

Keep the [credit for The Britons](https://incompetech.com/music/royalty-free/faq.html), Clearwavsound and Work With Sounds / La Fonderie credits, license links and editing notices with the game and any redistribution of those recordings.

## Hammer and footsteps

Strike A uses the first 0.75 seconds of the Freesound preview. Strike F uses 6.588–7.198 seconds of the Molenbeek recording. We trimmed the two hits, mixed them to 44.1 kHz mono, faded the cut edges and matched the first 400 ms to the previous hammer’s playback level. Both files contain 16-bit PCM. When replacing a WAV, update its URL in [the anvil](../hammer-ui.ts) with the first 12 characters of its SHA-256 digest.

Each hammering sequence starts with a random recording and alternates on each blow. The pitch varies by up to 2% around the base, middle and tip playback rates of 0.94, 1 and 1.08. The ten [footstep sounds](../ambience.ts) use half their former gain, with peaks between 0.0285 and 0.0345.

## Quenching and grinding

Daggers and polearms use the first 1.24 seconds of Q1. Every other weapon uses the first 4.46 seconds of Q4. G2 comes from 48.81–52.08 seconds of the wet stone recording. We cut the excerpts, faded the edges and matched their loudest 400 ms to −21 LUFS. All three use 44.1 kHz mono 16-bit PCM at the original pitch.

G2 plays the first 0.85 seconds once on contact. The next 2.42 seconds repeat until lift. An equal-power crossfade blends the final 130 ms into the audio just before the loop point. [Forge playback](../forge-audio.ts) fades out over 8 ms when contact ends. Keep the loop point and the first 12 characters of each file’s SHA-256 digest in sync with the WAVs.

## Loop and levels

The loop lasts 7:34.7. The Bard’s Tale uses the earlier game recording from `25f9ec0`, with its 2.05-second lead-in removed and loudness matched to −22 LUFS. Its last notes fade over the first 1.5 seconds of The Britons. For The Britons we kept 0.29–305.70 seconds of the source, reduced the gain by 9.7 dB and faded the last 0.70 seconds over the opening of The Bard’s Tale. The score and birds use 44.1 kHz stereo MP3 (libmp3lame quality 5).

[Music playback](../soundtrack.ts) loops the recording at a volume of 0.066 for Faint, 0.144 for Soft and 0.282 for Full. When replacing the MP3, update its URL version to the first 12 characters of the file’s SHA-256 digest. [Workshop ambience](../ambience.ts) plays the birds independently so they follow the smith’s position. The birds have short fades at the edges and three seconds of added quiet between repeats.
