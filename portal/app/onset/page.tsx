import { BedField } from "../BedField";
import { StratumChapter } from "../StratumChapter";

export default function OnsetPage() {
  return (
    <StratumChapter kicker="Onset" title="Onset">
      <p>
        Onset is the pass at which repetition starts to cost held-out loss.
        This section follows the value of each extra pass for small and
        medium networks on sources of different entropy, and locates the
        edges of the band and their spread across seeds.
      </p>
      <BedField chapter="onset" />
    </StratumChapter>
  );
}
