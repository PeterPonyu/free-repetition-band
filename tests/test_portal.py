"""The project page: addresses, links, words, numbers, privacy. Run portal/build.sh first."""

from __future__ import annotations

import json
import re

import pytest

from conftest import BASE_PATH, CHAPTERS, CONCEPT_DOI, GITHUB_URL, HOME, MOVED, PORTAL_DIR, SITE
from pagecheck import Page, built_pages, dead_links, head_faults, other_hosts, reading_faults

LEAK_RE = re.compile(
    r"R_free|R_\{free\}|R<sub>free|218 runs|WikiText|20M-token|"
    r"Figure(?:1[0-2]|[1-9])\.pdf|manuscript\.pdf|"
    r"nearly free for four|copied-canary|8/9 cells|"
    r"4–10 epoch|4-10 epoch|4–10 free|R_free 4",
    re.I,
)
UNPUBLISHED = re.compile(
    r"\bdocuments?\b|\bpapers?\b|\bjournals?\b|\bmanuscripts?\b|"
    r"\bsubmissions?\b|Figure(?:1[0-2]|[1-9])(?:\.pdf)?|"
    r"main\.tex|FIGURE-INDEX|\bPIPELINE\b|\bwarehouse\b",
    re.I,
)
CODE_RE = re.compile(r"\bE1_|\bE1\b|FIGURE-INDEX|PIPELINE\.md|figs/summaries|papers/E1|venue_flat_name", re.I)
INTERNAL = re.compile(
    r"\bHOLD\b|\bVERIFIED\b|\b(?:redacted|receipt|canonical|companion|flagship|curated|seamless|powerful|comprehensive)\b|"
    r"public-safe|proof ceiling|evidence rail|state-of-the-art|\bstub\b",
    re.I,
)
EMOJI = re.compile(r"[\U0001F300-\U0001FAFF]")
TEXT = {".html", ".js", ".css", ".json", ".svg", ".txt"}


@pytest.fixture(scope="module")
def pages() -> dict[str, Page]:
    assert (SITE / "index.html").is_file(), "run portal/build.sh first"
    return built_pages(SITE)


@pytest.fixture(scope="module")
def beds(pages) -> dict[str, dict]:
    data = json.loads((SITE / "data" / "figures.json").read_text(encoding="utf-8"))
    return {bed["chapter"]: bed for bed in data["beds"]}


def section(page: Page, name: str) -> str:
    # the opening is called "band" too, so the experiment on model size has its own name
    raw = page.raw[page.raw.index(f'<section id="{"by-size" if name == "band" else name}"') :]
    return raw[: raw.index("</section>")]


def test_all_addresses_exist(pages) -> None:
    assert (SITE / ".nojekyll").is_file()
    assert (SITE / "404.html").is_file()
    for slug, part in MOVED.items():
        page = pages[f"{slug}/index.html"]
        assert page.refresh() == f"../#{part}"
        assert any(a.get("href") == page.refresh() for t, a in page.tags if t == "a"), slug


def test_links_and_anchors_lead_somewhere() -> None:
    assert not dead_links(SITE, BASE_PATH)


def test_nothing_is_loaded_from_other_hosts() -> None:
    assert not other_hosts(SITE)


def test_head_data() -> None:
    assert not head_faults(SITE, "index.html", HOME)


def test_front_page_reads_well(pages) -> None:
    assert not reading_faults(pages["index.html"])
    assert not reading_faults(pages["404.html"])
    first = [a for t, a in pages["index.html"].tags if t == "a"][0]
    assert first["href"] == "#main" and first["class"] == "skip"


def test_published_questions_are_clean(beds) -> None:
    assert tuple(beds) == CHAPTERS
    for name, bed in beds.items():
        blob = json.dumps(bed)
        assert len(bed["asks"]) == 4, name
        assert "caption" not in bed and "summary" not in bed
        assert not CODE_RE.search(blob) and not LEAK_RE.search(blob), name


def test_page_shows_the_questions_of_the_index(pages, beds) -> None:
    for name, bed in beds.items():
        html = section(pages["index.html"], name)
        assert re.findall(r"<dd>([^<]+)</dd>", html) == bed["asks"], name
        labels = [x.lower().replace("–", "-") for x in re.findall(r"<dt>([^<]+)</dt>", html)]
        assert labels == [x.lower() for x in bed["layers"]], name


def test_no_new_number_about_the_study(pages) -> None:
    raw = pages["index.html"].raw
    study = raw[raw.index('id="study"') : raw.index('id="again"')].split(">", 1)[1]
    text = re.sub(r"<[^>]+>", " ", re.sub(r"<svg class=.core.*?</svg></svg>", " ", study, flags=re.S))
    assert re.findall(r"\d+(?:\.\d+)?", re.sub(r"<[^>]+>", " ", text)) == ["4"]  # the question about n=4


def test_gauge_carries_no_numbers(pages) -> None:
    text = pages["index.html"].text
    assert "drawing of the definition, not data" in text
    assert "The scales carry no numbers" in text
    assert "not a setting of the study" in text


def test_no_findings_leak() -> None:
    hits = []
    for root in (SITE, PORTAL_DIR / "site"):
        for path in root.rglob("*"):
            if path.suffix.lower() not in TEXT:
                continue
            text = path.read_text(encoding="utf-8", errors="replace")
            for pattern in (LEAK_RE, CODE_RE, EMOJI):
                match = pattern.search(text)
                if match:
                    hits.append(f"{path.name}: {match.group(0)}")
    assert not hits, hits


def test_words(pages) -> None:
    hits = [f"{name}: {m.group(0)}" for name, page in pages.items() for m in [*UNPUBLISHED.finditer(page.text), *INTERNAL.finditer(page.text)]]
    assert not hits, hits


def test_doi_code_and_licence(pages) -> None:
    raw = pages["index.html"].raw
    assert f"https://doi.org/{CONCEPT_DOI}" in raw and GITHUB_URL in raw
    assert "MIT" in raw and "CC BY 4.0" in raw
    assert (PORTAL_DIR / "site" / "fonts" / "OFL.txt").is_file()


def test_no_pdf_in_portal() -> None:
    assert not list(PORTAL_DIR.rglob("*.pdf"))


def test_page_is_light() -> None:
    files = [p for p in (PORTAL_DIR / "site").rglob("*") if p.is_file() and p.name != "og.png"]
    assert sum(p.stat().st_size for p in files) < 350_000
    assert sum(p.stat().st_size for p in files if p.suffix == ".js") < 30_000
