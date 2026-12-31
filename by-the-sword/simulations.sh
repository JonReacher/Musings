set -eu
cd "$(dirname "$0")"
for suite in foundation echoes estates visitors sketches proving contracts commerce metallurgy household guild-staff discovery identity mechanics refining salvage pacing economy trade-trips cargo workpiece hammer heat grind proficiency yard rack forge-blade graphics-scale patrons contacts patrol gifts encounters forge-specs provenance billets supplies sets set-trade fit apprenticeship incident freedom customers dialogue referrals influence requests ownership consignment regional-markets seasons contests replayability accounts specialists return succession save-file save-library integration; do
  node_modules/.bin/esbuild "$suite.test.ts" --bundle --platform=node --outfile="dist/$suite.cjs" --log-level=error
  node "dist/$suite.cjs"
done
