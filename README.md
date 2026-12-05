# Repeated data in small transformers

Project page: https://peterponyu.github.io/free-repetition-band/

When the unique data run short, a language model can be trained for several passes over the same data. This
repository measures how many passes a small transformer can take before its held-out loss becomes worse than that
of a model trained on fresh data for the same number of tokens. It holds the code and per-run logs of the
fixed-budget experiments: synthetic Markov sources, a grammar-generated corpus, public text and source code,
several network widths, and an optimizer comparison.

Repository: https://github.com/PeterPonyu/free-repetition-band
Archive: [10.5281/zenodo.21020378](https://doi.org/10.5281/zenodo.21020378)

## Related records

The later studies measure the number of passes at which repetition starts to cost held-out loss, across training
budgets, network configurations and training recipes, and test forecasts of it at larger budgets. Their code,
protocols and run records are in the archive above, which also holds a snapshot of this repository. The source data
of their figures and the run records of the follow-up studies are at Figshare,
[10.6084/m9.figshare.35165980](https://doi.org/10.6084/m9.figshare.35165980).

## Contents

- `experiments/repeated_data/`: data generators, model, trainer, the runner of each experiment and the analysis code.
- `experiments/results/`: one JSON or JSON-lines log per run, with its settings and its losses during training.
  Every recorded number comes from these logs.
- `experiments/revision2026/`: logs and analyses of later checks on these experiments.
- `portal/`: the source of the project page.

## Reproducing

The committed logs are the recorded outputs. To rerun an experiment (a GPU is recommended), run its runner, for
example `python experiments/repeated_data/run_repeat.py`. Runs are seeded, and each log's file name gives its seed.
The code needs Python 3.11 or later, PyTorch and NumPy. Public corpora are not included; each runner names its
inputs.

To preview the project page locally (a static Next.js export served under `/free-repetition-band`):

```bash
bash portal/build.sh
mkdir -p /tmp/frb-pages/free-repetition-band
cp -a out/. /tmp/frb-pages/free-repetition-band/
python3 -m http.server -d /tmp/frb-pages 8000
# then open http://127.0.0.1:8000/free-repetition-band/
```

## License

Code: MIT (`LICENSE`). Run logs and figures: CC BY 4.0. To cite, see `CITATION.cff`. Archive snapshots leave out
`portal/`, `_site/` and `.github/`.
