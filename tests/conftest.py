"""Warehouse-root fixtures for Paper E1 contract tests."""

from __future__ import annotations

from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parents[1]
INDEX_PATH = REPO_ROOT / "papers" / "FIGURE-INDEX.json"
SCHEMA_PATH = REPO_ROOT / "papers" / "FIGURE-INDEX.schema.json"
PORTAL_DIR = REPO_ROOT / "portal"
WORKFLOWS_DIR = REPO_ROOT / ".github" / "workflows"
SITE = REPO_ROOT / "out"
BASE_PATH = "/free-repetition-band/"
HOME = "https://peterponyu.github.io/free-repetition-band/"

CONCEPT_DOI = "10.5281/zenodo.21020378"
VERSION_DOI = "10.5281/zenodo.24341844"
GITHUB_REPO = "PeterPonyu/free-repetition-band"
GITHUB_URL = f"https://github.com/{GITHUB_REPO}"
PIPELINE_POINTER = "papers/figs/PIPELINE.md"

# addresses of the earlier version; each forwards to its part of the front page
MOVED = {"onset": "onset", "capacity": "capacity", "exposure": "exposure", "scale": "scale", "reproduce": "again"}
CHAPTERS = ("band", "onset", "capacity", "exposure", "scale")
YAML_OR_SCHEMATIC = {
    "E1_landscape",
    "E1_scheme",
    "E1_repeat",
    "E1_large_completion",
    "E1_capxl",
    "E1_grid",
    "E1_scale",
    "E1_scale_band",
    "E1_capacity_bridge",
    "E1_case",
    "E1_within_run",
    "E1_exposure_control",
}


@pytest.fixture
def repo_root() -> Path:
    return REPO_ROOT


def workflow_path(name: str) -> Path:
    return WORKFLOWS_DIR / name
