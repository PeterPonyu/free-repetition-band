import { BedField } from "../BedField";
import { StratumChapter } from "../StratumChapter";

export default function CapacityPage() {
  return (
    <StratumChapter kicker="Capacity" title="Capacity">
      <p>
        Does the band depend on model size? This section extends the
        measurement to the two largest networks, xl and xxl, and asks whether
        the number of free passes changes with width or with the entropy of
        the source.
      </p>
      <BedField chapter="capacity" />
    </StratumChapter>
  );
}
