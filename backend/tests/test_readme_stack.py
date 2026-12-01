"""Keep the README's framework versions in step with requirements.txt."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def _pinned(name):
    text = (ROOT / "backend" / "requirements.txt").read_text(encoding="utf-8")
    match = re.search(rf"^{re.escape(name)}==(\d+)\.(\d+)", text, re.MULTILINE | re.IGNORECASE)
    assert match, f"{name} is not pinned in requirements.txt"
    return f"{match.group(1)}.{match.group(2)}"


def test_readme_names_the_pinned_django_and_drf_versions():
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    assert f"**Django {_pinned('Django')}**" in readme
    assert f"[Django {_pinned('Django')}]" in readme
    assert f"**Django REST Framework {_pinned('djangorestframework')}**" in readme
