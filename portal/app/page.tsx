import { BedField } from "./BedField";
import { FieldFooter } from "./FieldFooter";
import { FieldGuide } from "./FieldGuide";
import { StratumPlate } from "./StratumPlate";
import { bedFor } from "../lib/science";

export default function BandPage() {
  const onset = bedFor("onset");

  return (
    <FieldGuide>
      <div className="screen-band">
        <header className="masthead">
          <p className="running">I · Band · PeterPonyu/free-repetition-band</p>
          <h1>
            Repeated data in <em>small transformers</em>
          </h1>
          <p className="lede">
            When unique data run short, a language model can be trained for
            several passes over the same data. The free-repetition band marks
            how many passes a small transformer can take before its held-out
            loss falls behind that of a model trained on fresh data for the
            same number of tokens. Each section shows one experiment that
            measures it.
          </p>
        </header>

        <div className="opening">
          <StratumPlate />
          <section className="species-plate diagnosis" aria-label="Band">
            <p className="plate-kicker">Band</p>
            <h2>Free passes by model size</h2>
            <BedField chapter="band" />
          </section>
        </div>

        <section className="species-plate peek" aria-label="Onset peek">
          <p className="plate-kicker">Next · II · Onset</p>
          <p className="peek-body">
            {onset?.asks[0] ??
              "How quickly does a repeated pass lose its value?"}
          </p>
        </section>

        <FieldFooter />
      </div>
    </FieldGuide>
  );
}
