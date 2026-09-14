import { SyncedTile, type Region } from '../components/SyncedTile'
import { Reveal } from '../components/Reveal'

/* Crop regions, measured off the source frames with a coordinate grid.
   The athlete crops start below the head so the tiles read as the movement,
   not a portrait. The app crops are centred on x = 0.50 (where both layouts
   actually centre) and stop above the instructional copy, so no line is left
   sliced in half. Both app crops share one aspect so the two insets match. */

const BICEP_ATHLETE: Region = { x0: 0.04, y0: 0.33, x1: 0.66, y1: 0.82, w: 480, h: 528 }
const BICEP_APP: Region = { x0: 0.202, y0: 0.795, x1: 0.798, y1: 0.965, w: 480, h: 688 }

const LEG_ATHLETE: Region = { x0: 0.12, y0: 0.29, x1: 0.78, y1: 0.61, w: 464, h: 832 }
const LEG_APP: Region = { x0: 0.254, y0: 0.288, x1: 0.746, y1: 0.428, w: 480, h: 688 }

export function Showcase() {
  return (
    <section className="section hairline" id="in-session">
      <div className="shell">
        <Reveal>
          <div className="center-block">
            <span className="eyebrow">In session</span>
            <h2 className="section-head">Reading the movement</h2>
            <p className="lede">
              The exercise and the app, recorded side by side, so you can watch the numbers move
              with the limb.
            </p>
          </div>
        </Reveal>

        <div className="mosaic">
          <Reveal>
            <SyncedTile
              title="Bilateral symmetry"
              note="Bicep curl · left vs right, live"
              main="bicep-curl-athlete"
              mainRegion={BICEP_ATHLETE}
              inset="bicep-curl-app"
              insetRegion={BICEP_APP}
              /* Confirmed: arm up at 3.7s reads 99°/87°, arms down at 5.5s reads 1°/-0°. */
              offset={0.8}
            />
          </Reveal>

          <Reveal delay={0.08}>
            <SyncedTile
              title="Goniometer"
              note="Leg extension · live angle"
              main="leg-extension-athlete"
              mainRegion={LEG_ATHLETE}
              inset="leg-extension-app"
              insetRegion={LEG_APP}
              /* Confirmed: leg extends at 4.8s -> 96°, foot down at 6.85s -> 3°.
                 Cross-correlation agrees on 1.35s across both halves of the clip. */
              offset={1.35}
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
