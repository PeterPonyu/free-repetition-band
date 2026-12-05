import { BedField } from "../BedField";
import { StratumChapter } from "../StratumChapter";

export default function ScalePage() {
  return (
    <StratumChapter kicker="Scale" title="Scale">
      <p>
        Does the band carry over from synthetic sources to real text? This
        section repeats the measurement on the bytes of public text and asks
        where the synthetic result stops transferring.
      </p>
      <BedField chapter="scale" />
    </StratumChapter>
  );
}
