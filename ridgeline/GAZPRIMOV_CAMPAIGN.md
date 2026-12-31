# Ghost Commander — The Gazprimov Campaign

The opening briefing, strategic map and six operations are playable in the game. [Campaign introduction and intelligence map](CAMPAIGN_INTRO.md) describes the implemented rules. The wider regional systems and later story beats below remain design directions. The [Story Mode outline](STORY_MODE_OUTLINE.md) and [implementation handoff](STORY_MODE_HANDOFF.md) preserve the earlier technical history.

[The Second Signature](GAZPRIMOV_STORY_MISSIONS.md) lays out the proposed 16 deployments and playable coda. The [next session prompt](north-gate/PROMPT.md) calls for a [playable Chapter I](CAMPAIGN_OPENING.md) from a fresh save. Complete both Mexico and Romania in either order, including Third Step and [End of the Line](north-gate/README.md), then hand the player over to First Light.

## 1. Premise and player identity

Gazprimov is a fictional private military conglomerate that has accumulated extraordinary military, industrial, intelligence and political influence across several countries. What began as security work for overseas energy and industrial interests became an independent transnational power. Its forces protect installations, sustain client governments, influence regional conflicts and exploit fragile states.

The United States deploys small special operations teams into key areas to investigate and counter Gazprimov without committing to a conventional international war. The player leads one of those teams as its Captain: an experienced operator with a capable starting kit, professional squadmates and meaningful tactical autonomy. The player is not an inexperienced recruit grinding toward basic competence.

The campaign is an original military adventure centered on intelligence gathering, disrupting Gazprimov's fictional operations, supporting local resistance and changing the conditions of an unfolding conflict. It is not a retelling of a real conflict, a fictional reskin of another game's plot, or a conventional war against Russia.

**Every deployment has a purpose. Intelligence opens new opportunities. Mission outcomes affect the wider conflict.**

## 2. Why the player deploys

The immediate motivation is to obtain information about Gazprimov, understand the relationships between its regional operations and reduce its influence through discrete military assignments. The long-term motivation is to help legitimate local forces regain the capacity to defend their communities and act independently.

Some regions are approaching revolt; others are already experiencing conventional fighting, occupation or political coercion. Not every theater needs a major rebellion. Local resistance forces need manpower, training, equipment, ammunition, vehicles, armored support, industrial capacity and reliable intelligence. The player's contribution should have visible consequences, but the resistance has its own agency and does not exist merely to reward the player.

Mission categories are fictional gameplay objectives, not real-world operating procedures:

| Mission family | Player motivation | Potential campaign consequence |
| --- | --- | --- |
| Intelligence collection and reconnaissance | Locate information, recover records or investigate an area | Notebook entries, new leads and operations |
| Communications and server objectives | Secure or disable a designated fictional site or terminal | A change in regional intelligence/communications capability |
| Personnel recovery and prisoner liberation | Rescue captured resistance members, informants or allied personnel | Recovered people and stronger local resistance |
| Equipment and supplies | Recover or secure designated weapons, ammunition, armor, vehicles or supply assets | Better-equipped allied forces and supply availability |
| Industrial and infrastructure objectives | Secure or defend factories, depots or other important locations | Regional production and resource capacity |
| Resistance assistance and training | Help local forces become more capable | More effective allied units in later deployments |
| Defense, escort and territorial battles | Assist local forces in a developing conflict | Changes in control, stability and local support |

Use objectives already supported by Ghost Commander and Ghost Studio first. Expand compatible mission families as the shared mission framework matures. Allow failure, optional events and missed intelligence to matter without making the campaign impossible. Favor scenario consequences over arbitrary loot/XP progression.

## 3. The campaign map and progression

The strategic map shows the overall conflict and its theaters, with currently known and available operations that the Captain can choose in any order allowed by their actual availability. New areas and operations are revealed by intelligence, regional developments and campaign progress. This is a selection layer connecting existing playable maps, **not a requirement to build or load a seamless globe**.

The worldwide span explains the existing slums, European-style bombed-out towns, farms and Mexican-style villages. Example theater assignments are provisional rather than final canon:

| Environment or theater | Possible role in Gazprimov's network |
| --- | --- |
| Eastern European-style towns and industrial districts | Manufacturing, military presence and conventional conflict |
| Mexican-style villages and Central American-inspired regions | Regional influence, local resistance and logistics |
| Dense urban slums and coastal settlements | Distribution, political coercion and humanitarian pressure |
| Rural farms, forests and countryside | Local supply, isolated communities and contested areas |
| Future arid, mountainous or maritime theaters | Additional resource, infrastructure or regional conflicts |

The map should support two connected levels of progression:

- **Global:** discoveries, known locations, available operations and Gazprimov's overall influence.
- **Regional:** resistance manpower, equipment, training, intelligence, infrastructure and territorial pressure.

A location can be reused with changed conditions and different mission objectives. A formerly contested settlement might later host allied troops, better equipment or a threatened stronghold. Gazprimov and local forces respond through authored game-state changes rather than every location being a static set of enemies.

The Captain's notebook remains the intelligence ledger: recovered information is recorded, relevant leads unlock opportunities, and collected evidence can connect one theater to another. The strategic map may show available assignments, but should not automatically expose hidden intelligence or exact in-field discovery locations.

Every mission remains playable solo with AI squadmates or co-operatively with a partner. Preserve existing squad commands, armory, controller support, sandbox missions and the Night Register prototype. Reuse Ghost Studio map and Operations authoring; keep only the deployed map fully active. Treat exact campaign metrics, map geography, progression thresholds and the final mission sequence as decisions to validate in playtests.

## 4. Gazprimov — the opposing organization

Gazprimov is the organization controlled by Yaroslav Maksim, not an official national military. It is inspired by the broad concept of powerful transnational military contractors, but its characters, emblem, internal structure and story are fictional.

Its influence rests on four proposed divisions:

| Division | Narrative function |
| --- | --- |
| Military operations | Professional formations, local recruits, security forces and armored support |
| Industrial operations | Mining, energy, manufacturing and economic concessions |
| Intelligence services | Surveillance, information networks and political influence |
| International logistics | Depots, ports, transportation links, airfields and distribution |

Its presence differs across regions. Some contingents are experienced professional soldiers; others are poorly trained local proxy forces. Regional commanders act with considerable autonomy. This supports varied combat situations and stories beyond repeating a town-clearing formula.

Gazprimov should feel like an organization with a history and a public identity, not a faceless collection of uniformly equipped enemies. Its power derives from economic dependence, military force and relationships with local governments, not solely from Maksim's physical presence.

## 5. Yaroslav Maksim

![Yaroslav Maksim at a press conference and with Gazprimov troops](campaign-art/yaroslav-maksim.jpg)

*Character concept: the polished public businessman on the left and the respected field commander among his soldiers on the right. Cinematic documentary-style photorealism establishes his dual identity.*

**Established:** Yaroslav Maksim is Gazprimov's founder and leader. He is publicly a composed, calculating businessman and is portrayed as a respected commander among his troops. His power is both institutional and personal. He is not intended to be a caricature; he should appear plausible as a public executive even as the player uncovers the consequences of his organization's activity.

**Proposed biography (working canon pending creator approval):**

- Born in 1972 in Rostov-on-Don, Russia, to a working-class family; his father was an industrial machinist.
- Entered military service around the collapse of the Soviet Union and served as a Russian military officer in the 1990s.
- Entered private security in the 2000s, protecting overseas energy and industrial interests.
- Founded Gazprimov in 2008 and expanded it during the 2010s into an independent international military and economic organization.

His proposed worldview emphasizes loyalty, economic independence and military strength over national borders. He presents Gazprimov publicly as a stabilizing force. He sees the organization as capable of possessing the influence of a sovereign state without being limited by national territory. Maksim should be encountered through credible intelligence, reports and public imagery; he need not be physically present at every regional operation.

## 6. Visual identity and reference art

![Corrected Gazprimov flat insignia, olive uniform patch and blackened metal emblem](campaign-art/gazprimov-insignia.jpg)

*Approved design direction, corrected illustration: crownless black double-headed eagle clutching an SVD and AK-74. The SVD has one prominently drawn scope; the earlier duplicate-scope version is superseded.*

- **Uniforms:** Preserve the simple muted olive-green and brown military clothing shown in the Maksim group photograph. Use subdued black insignia embroidered on olive fabric as the standard shoulder patch; avoid needless decorative equipment.
- **Flat emblem:** The left panel establishes a readable 2D silhouette for uniform textures, flags, vehicles, signs and campaign interface imagery. Keep the two outward-facing heads, wings and talons clutching the two rifles recognizable. No crowns or central national shield.
- **Metallic emblem:** The right panel presents the same design as dark blackened steel for headquarters, official plaques, campaign artwork and other appropriate uses. It is a rendered visual reference, not an actual 3D mesh.
- **Asset production:** The embedded JPEGs are full-resolution documentation references. A clean, corrected standalone alpha texture and any actual 3D mesh remain future production assets; do not use the superseded double-scope transparent draft.

## 7. Narrative escalation

The campaign can begin with a modest intelligence assignment and progressively reveal the scale of Gazprimov's network. A useful illustrative arc is discovery, exposure, resistance assistance, escalation and eventually a major shift in the organization's influence. The acts are narrative direction, not a required linear sequence or fixed list of locations.

Cinder Lane’s Night Register is one of the opening intelligence assignments. The Captain can recover the dispatch register and extract even as the independent battle for the city continues. The original Cinder Lane rescue and territorial battle are separate assignments in the same country.

The campaign's distinctive promise is that the player participates in a larger evolving conflict: deployments are motivated by intelligence and regional needs, the opposition has a recognizable identity, and earlier decisions can be felt in later operations.

## 8. Opening cinematic and strategic map

Choose **Campaign** from the title screen to hear the officer’s briefing and open the map. Campaign progress follows the Captain’s deployments with AI squadmates. **Solo Mission** and **Online Co-op** retain their independent mission selection. See [Campaign introduction and intelligence map](CAMPAIGN_INTRO.md) for the approved narration, artwork, country assignments and saved progression.
