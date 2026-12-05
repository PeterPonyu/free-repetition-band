import { StratumChapter } from "../StratumChapter";
import { bedCount } from "../../lib/science";
import { GITHUB, ZENODO } from "../../lib/site";

const beds = bedCount();

export default function ReproducePage() {
  return (
    <StratumChapter kicker="Reproduce" title="Reproduce">
      <p>
        Every figure is built from the per-run logs committed to the
        repository. To rerun an experiment, clone the repository and run its
        runner; runs are seeded, and each log's file name gives its seed. This
        page hosts no compiled files.
      </p>
      <dl className="field-notes">
        <div>
          <dt>Repository</dt>
          <dd>
            <a href={GITHUB}>{GITHUB}</a>
          </dd>
        </div>
        <div>
          <dt>Archive</dt>
          <dd>
            <a href={`https://doi.org/${ZENODO}`}>{ZENODO}</a> (all versions)
          </dd>
        </div>
        <div>
          <dt>License</dt>
          <dd>MIT (code) / CC BY 4.0 (data and figures)</dd>
        </div>
      </dl>
      <p className="index-status">
        {beds
          ? `figure data loaded · ${beds} sections`
          : "figure data missing; rebuild the page from a clone of the repository"}
      </p>
    </StratumChapter>
  );
}
