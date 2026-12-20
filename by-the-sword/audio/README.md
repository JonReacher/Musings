# River Gate recordings

The game plays [one continuous score](river-gate.mp3) alongside a separate [bird recording](birds.mp3) and [hammer strike](hammer.wav). Open **Menu → Guide → Music credits** for the in-game credits.

| Start | Recording | Artist | License | Source audio |
| --- | --- | --- | --- | --- |
| 0:00 | [The Bard’s Tale](https://opengameart.org/content/medieval-the-bards-tale) | RandomMind | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [MP3](https://opengameart.org/sites/default/files/The_Bards_Tale.mp3) |
| 2:30 | [The Britons](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2600004) | Kevin MacLeod ([incompetech.com](https://incompetech.com/)) | [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/) | [MP3](https://incompetech.com/music/royalty-free/mp3-royaltyfree/The%20Britons.mp3) |
| Independent | [Ambient Bird Sounds](https://opengameart.org/content/ambient-bird-sounds) | isaiah658 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [Ogg](https://opengameart.org/sites/default/files/birds-isaiah658_0.ogg) |
| [Hammer strike](hammer.wav) | [Blacksmith’s Hammer](https://opengameart.org/content/blacksmiths-hammer) | VishwaJai | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [WAV](https://opengameart.org/sites/default/files/blacksmithhammer.wav) |

Keep the [credit for The Britons](https://incompetech.com/music/royalty-free/faq.html), its license link and the editing notice with the game and any redistributed mix.

## Loop and levels

The loop lasts 7:34.7. The Bard’s Tale uses the earlier game recording from `25f9ec0`, with its 2.05-second lead-in removed and loudness matched to −22 LUFS. Its last notes fade over the first 1.5 seconds of The Britons. For The Britons we kept 0.29–305.70 seconds of the source, reduced the gain by 9.7 dB and faded the last 0.70 seconds over the opening of The Bard’s Tale. The score and birds use 44.1 kHz stereo MP3 (libmp3lame quality 5). The hammer strike was converted to 16-bit mono PCM at 44.1 kHz.

[Music playback](../soundtrack.ts) loops the recording at a volume of 0.066 for Faint, 0.144 for Soft and 0.282 for Full. When replacing the MP3, update its URL version to the first 12 characters of the file’s SHA-256 digest. [Workshop ambience](../ambience.ts) plays the birds independently so they follow the smith’s position. The birds have short fades at the edges and three seconds of added quiet between repeats.
