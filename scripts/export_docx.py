#!/usr/bin/env python3
"""Tabele Word z plików docs/lekcje. Teoria i, gdy są, kroki ćwiczeń."""

from __future__ import annotations

import re
from pathlib import Path

import yaml
from docx import Document
from docx.enum.section import WD_ORIENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Cm, Pt

ROOT = Path(__file__).resolve().parents[1]
LEKCJE = ROOT / "docs" / "lekcje"
OUT = ROOT / "docs" / "docx"
KEEP = {"egzamin.docx", "README.md"}


def load_steps(text: str) -> list[dict]:
    marker = "\nkroki:\n"
    if marker not in text:
        return []
    _, tail = text.split(marker, 1)
    data = yaml.safe_load("kroki:\n" + tail)
    return data.get("kroki") or []


def consultation_names(value: object) -> str:
    if isinstance(value, str):
        return value.strip()
    if isinstance(value, list):
        names: list[str] = []
        for item in value:
            if isinstance(item, str) and item.strip():
                names.append(item.strip())
            elif isinstance(item, dict):
                name = str(item.get("imie") or "").strip()
                if name:
                    names.append(name)
        return ", ".join(names)
    return ""


def credit(data: dict) -> str:
    author = "Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska"
    name = consultation_names(data.get("konsultacjeStudenckie"))
    slot = f"Konsultacje studenckie: {name}" if name else "Konsultacje studenckie:"
    return f"{author}. {slot}"


def narr_text(narration) -> str:
    if isinstance(narration, str):
        body = narration.strip()
        return body or "(cichy krok aktywacji)"
    if not isinstance(narration, dict):
        return ""
    a = str(narration.get("A") or "")
    b = str(narration.get("B") or "")
    c = str(narration.get("C") or "")
    if not a.strip() and not b.strip() and not c.strip():
        return "(cichy krok aktywacji)"
    return f"A — młodzież: {a}\nB — student: {b}\nC — student+: {c}"


def objects(scene: dict) -> str:
    if not isinstance(scene, dict):
        return ""
    bits = [f"wymiar {scene.get('dim', '')}"]
    for point in scene.get("points") or []:
        bits.append(f"punkt {point.get('label') or point.get('id')}")
    for vector in scene.get("vectors") or []:
        name = vector.get("label") or vector.get("id")
        bits.append(f"odcinek {name}" if vector.get("segment") else f"wektor {name}")
    board = scene.get("board") or {}
    if board.get("title"):
        bits.append(f"tablica {board.get('title')}")
    if scene.get("formula"):
        bits.append(f"wzór {scene.get('formula')}")
    if scene.get("cube"):
        bits.append("sześcian")
    if scene.get("matrix"):
        bits.append("macierz")
    return ", ".join(str(bit) for bit in bits if bit)


def interaction(goal: dict) -> str:
    if not isinstance(goal, dict):
        return ""
    kind = goal.get("type")
    if kind == "quiz":
        options = goal.get("options") or []
        correct = goal.get("correct")
        answer = options[correct] if isinstance(correct, int) and 0 <= correct < len(options) else ""
        listed = " | ".join(str(option) for option in options)
        return f"Quiz. {listed}. Poprawna: {answer}"
    if kind == "touch":
        return f"Dotknij {goal.get('id')}"
    if kind == "touch-all":
        return "Dotknij: " + ", ".join(str(item) for item in (goal.get("ids") or []))
    if kind == "touch-any":
        return "Dotknij dowolnego: " + ", ".join(str(item) for item in (goal.get("ids") or []))
    if kind == "continue":
        return "Dalej"
    if kind == "none":
        return "Aktywacja"
    if kind == "play-motion":
        return "Start laboratorium ruchu"
    extra = []
    for key in ("id", "objectId", "value", "mode"):
        if key in goal and key != "type":
            extra.append(f"{key}={goal[key]}")
    tail = (", " + ", ".join(extra)) if extra else ""
    return f"{kind}{tail}"


def add_table(doc: Document, headers: list[str], rows: list[list[str]]) -> None:
    table = doc.add_table(rows=1, cols=len(headers))
    table.style = "Table Grid"
    for index, header in enumerate(headers):
        cell = table.rows[0].cells[index]
        cell.text = header
        for paragraph in cell.paragraphs:
            for run in paragraph.runs:
                run.bold = True
                run.font.size = Pt(10)
    for row in rows:
        cells = table.add_row().cells
        for index, value in enumerate(row):
            cells[index].text = value
            for paragraph in cells[index].paragraphs:
                for run in paragraph.runs:
                    run.font.size = Pt(10)


def lesson_rows(steps: list[dict]) -> list[list[str]]:
    rows = []
    for index, step in enumerate(steps, start=1):
        rows.append(
            [
                f"{index}. {step.get('title', '')}\n{step.get('id', '')}",
                objects(step.get("scene") or {}),
                (
                    (str(step.get("goalLabel")).strip() + ". " if str(step.get("goalLabel") or "").strip() else "")
                    + interaction(step.get("goal") or {})
                ),
                narr_text(step.get("narration")),
            ]
        )
    return rows


def write_doc(teoria_path: Path) -> None:
    text = teoria_path.read_text()
    # Nagłówek bywa nie do końca zgodny z bezpiecznym YAML Pythona w plikach ćwiczeń,
    # teoria jest ładowana w całości.
    data = yaml.safe_load(text)
    stem = teoria_path.name.replace("-teoria.yaml", "")
    practice_path = teoria_path.with_name(stem + "-cwiczenia.yaml")
    exercises = load_steps(practice_path.read_text()) if practice_path.exists() else []
    doc = Document()
    section = doc.sections[0]
    section.orientation = WD_ORIENT.LANDSCAPE
    section.page_width = Cm(29.7)
    section.page_height = Cm(21.0)
    section.left_margin = Cm(1.2)
    section.right_margin = Cm(1.2)
    title = doc.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.LEFT
    run = title.add_run(f"{data.get('dzial', '')} · {data.get('title', '')} · {data.get('subtitle', '')}")
    run.bold = True
    run.font.size = Pt(16)
    meta = doc.add_paragraph(credit(data))
    meta.runs[0].italic = True
    if data.get("blurb"):
        doc.add_paragraph(str(data["blurb"]))
    doc.add_paragraph("Legenda obiektów")
    add_table(
        doc,
        ["Rodzaj", "Znaczenie"],
        [
            ["punkt", "położenie, czasem z liczbą"],
            ["wektor", "strzałka z grotem"],
            ["odcinek", "pręt albo linia bez grota"],
            ["tablica", "napis na HUD"],
            ["sześcian", "ilustracja rzędu drugiego"],
        ],
    )
    doc.add_paragraph("Teoria")
    add_table(doc, ["Krok", "Obiekty na scenie", "Interakcja", "Tekst objaśniający"], lesson_rows(data.get("kroki") or []))
    if exercises:
        doc.add_paragraph("Ćwiczenia")
        add_table(
            doc,
            ["Krok", "Obiekty na scenie", "Interakcja", "Tekst objaśniający"],
            lesson_rows(exercises),
        )
    doc.save(OUT / f"{stem}.docx")


def readme(rows: list[tuple[str, str, str]]) -> str:
    lines = [
        "# Dokumentacja DOCX — tabele 4 kolumn",
        "",
        "Każdy plik Word (A4 poziomo) ma tabelę: **Krok | Obiekty na scenie | Interakcja | Tekst objaśniający**.",
        "Gdy lekcja ma klucz `kroki` w pliku ćwiczeń, pod teorią jest druga tabela.",
        "",
        "Autor: dr inż. Anna Sibilska. Prawa majątkowe: Politechnika Warszawska. Konsultacje studenckie: przy modułach 1–5 Maria Bogusz, przy pozostałych lekcjach slot pusty. Dokumentacja: CC BY-SA 4.0. Kod: AGPL-3.0-only.",
        "",
        "| Plik | Dział | Treść |",
        "|---|---|---|",
    ]
    for filename, chapter, subtitle in rows:
        lines.append(f"| [{filename}]({filename}) | {chapter} | {subtitle} |")
    lines += [
        "| [egzamin.docx](egzamin.docx) | Egzamin | 10 pytań × ścieżki A / B / C |",
        "",
        "Most dwuprzęsłowy jest też pod ścieżką nadrzędną: [`../most-zadanie-21.docx`](../most-zadanie-21.docx).",
        "",
        "Regeneracja: `python3 -m pip install python-docx && python3 scripts/export_docx.py`.",
        "",
    ]
    return "\n".join(lines)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    catalog = []
    for path in sorted(LEKCJE.glob("*-teoria.yaml")):
        data = yaml.safe_load(path.read_text())
        write_doc(path)
        filename = path.name.replace("-teoria.yaml", ".docx")
        catalog.append((filename, str(data.get("dzial", "")), str(data.get("subtitle", ""))))
        print(filename)
    expected = {name for name, _, _ in catalog} | KEEP
    for path in OUT.iterdir():
        if path.name not in expected and path.suffix == ".docx":
            path.unlink()
            print("usunięto", path.name)
    (OUT / "README.md").write_text(readme(catalog))


if __name__ == "__main__":
    main()
