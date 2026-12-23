#!/usr/bin/env bash
# Check the figure index, then put the pages and the list of questions into out/. No framework, no LaTeX.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf out
mkdir -p out/data
cp -a portal/site/. out/

python3 - <<'PY'
import json
import re
import subprocess
from pathlib import Path

import jsonschema

root = Path(".")
schema = json.loads((root / "papers/FIGURE-INDEX.schema.json").read_text(encoding="utf-8"))
index = json.loads((root / "papers/FIGURE-INDEX.json").read_text(encoding="utf-8"))
jsonschema.validate(instance=index, schema=schema)

tracked = subprocess.run(
    ["git", "ls-files", "papers/**/*.pdf"],
    check=True,
    capture_output=True,
    text=True,
).stdout.splitlines()
if tracked:
    raise SystemExit(f"refuse: committed PDFs under papers/: {tracked}")

# Visible section text only: no ids, paths, captions or venue names.
LEAK = re.compile(
    r"R_free|WikiText|FIGURE-INDEX|PIPELINE|venue|Figure\d|E1_|papers/",
    re.I,
)
CHAPTERS = [
    {
        "chapter": "band",
        "title": "Band",
        "object": "How many passes are free, by model size, with real text and code for comparison.",
        "artifact": "E1_scale_band",
    },
    {
        "chapter": "onset",
        "title": "Onset",
        "object": "How the value of a repeated pass decays, and where the band begins and ends.",
        "artifact": "E1_repeat",
    },
    {
        "chapter": "capacity",
        "title": "Capacity",
        "object": "Whether the band moves for the largest networks or with the entropy of the source.",
        "artifact": "E1_capxl",
    },
    {
        "chapter": "exposure",
        "title": "Exposure",
        "object": "Whether the band depends on how passes are counted, using planted sequences.",
        "artifact": "E1_exposure_control",
    },
    {
        "chapter": "scale",
        "title": "Scale",
        "object": "Held-out loss against the number of passes on real text.",
        "artifact": "E1_scale",
    },
]
by_id = {fig["id"]: fig for fig in index["figures"]}
beds = []
for spec in CHAPTERS:
    fig = by_id[spec["artifact"]]
    summary_rel = fig.get("summary")
    asks = []
    if summary_rel:
        summary_path = root / "papers" / summary_rel
        if not summary_path.is_file():
            raise SystemExit(f"missing summary for {spec['chapter']}: {summary_path}")
        summary = json.loads(summary_path.read_text(encoding="utf-8"))
        asks = [panel["question"] for panel in summary.get("panels") or [] if panel.get("question")]
    layers = [layer for layer in (fig.get("caption_panels") or []) if layer]
    blob = " ".join(asks + layers + [spec["object"]])
    if LEAK.search(blob):
        raise SystemExit(f"refuse: private wording in {spec['chapter']}")
    beds.append(
        {
            "chapter": spec["chapter"],
            "title": spec["title"],
            "object": spec["object"],
            "layers": layers,
            "asks": asks,
        }
    )
public = {
    "github": index["github"],
    "zenodo_concept_doi": index["zenodo_concept_doi"],
    "beds": beds,
}
payload = json.dumps(public, indent=2) + "\n"
(root / "out/data/figures.json").write_text(payload, encoding="utf-8")
print("INDEX valid; questions written; no papers/**/*.pdf")
PY

: > out/.nojekyll
if [[ -e out/experiments || -e out/.omc ]]; then
  echo "experiments or .omc leaked into out/" >&2
  exit 1
fi
if find out -iname '*.pdf' | grep -q .; then
  echo "PDFs leaked into out/" >&2
  exit 1
fi
if [[ -d out/data/figs ]]; then
  echo "summaries or previews copied into out/data/figs" >&2
  exit 1
fi
echo "built out/"
