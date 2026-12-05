import { bedFor } from "../lib/science";

export function BedField({ chapter }: { chapter: string }) {
  const bed = bedFor(chapter);
  if (!bed) {
    return (
      <p className="index-status">
        Data for this section are missing; rebuild the page from a clone of
        the repository.
      </p>
    );
  }

  return (
    <div className="bed-field">
      <dl className="field-notes">
        <div>
          <dt>Shows</dt>
          <dd>{bed.object}</dd>
        </div>
        {bed.layers.length > 0 ? (
          <div>
            <dt>Panels</dt>
            <dd>
              <ol className="layer-list">
                {bed.layers.map((layer) => (
                  <li key={layer}>{layer}</li>
                ))}
              </ol>
            </dd>
          </div>
        ) : null}
      </dl>
      {bed.asks.length > 0 ? (
        <ol className="ask-list" aria-label={`${bed.title} questions`}>
          {bed.asks.map((ask) => (
            <li key={ask}>{ask}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
