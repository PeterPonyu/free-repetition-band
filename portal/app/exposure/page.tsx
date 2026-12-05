import { BedField } from "../BedField";
import { StratumChapter } from "../StratumChapter";

export default function ExposurePage() {
  return (
    <StratumChapter kicker="Exposure" title="Exposure">
      <p>
        Does the band count passes, or the times each sequence is seen?
        Sequences planted at two rates, four and one, separate the two counts;
        this section asks whether the band stays in place on either.
      </p>
      <BedField chapter="exposure" />
    </StratumChapter>
  );
}
