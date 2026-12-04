#!/usr/bin/env python3
"""Word z arkusza korekty narracji. Sam stdlib: JSON na stdin, ścieżka docx w argv."""

from __future__ import annotations

import json
import sys
import zipfile
from pathlib import Path
from xml.sax.saxutils import escape


def xml_text(value: str) -> str:
    cleaned = "".join(ch for ch in value if ch >= " " or ch in "\n\t")
    return escape(cleaned)


def paragraph(text: str, style: str | None = None, bold: bool = False, bordered: bool = False) -> str:
    props: list[str] = []
    if style:
        props.append(f'<w:pStyle w:val="{style}"/>')
    if bordered:
        props.append(
            '<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="94A3B8"/></w:pBdr>'
        )
    if not style:
        props.append('<w:spacing w:after="80" w:line="276" w:lineRule="auto"/>')
    ppr = f"<w:pPr>{''.join(props)}</w:pPr>" if props else ""
    runs: list[str] = []
    lines = (text or " ").split("\n")
    for index, line in enumerate(lines):
        if index:
            runs.append("<w:r><w:br/></w:r>")
        rpr = "" if style else (
            "<w:rPr>"
            + ("<w:b/>" if bold else "")
            + "<w:rFonts w:ascii=\"Calibri\" w:hAnsi=\"Calibri\" w:cs=\"Calibri\"/>"
            + "<w:sz w:val=\"22\"/><w:szCs w:val=\"22\"/>"
            + "</w:rPr>"
        )
        runs.append(f'<w:r>{rpr}<w:t xml:space="preserve">{xml_text(line) or " "}</w:t></w:r>')
    return f"<w:p>{ppr}{''.join(runs)}</w:p>"


def labeled(label: str, body: str) -> str:
    return paragraph(label, bold=True) + paragraph(body)


def step_block(row: dict) -> str:
    flags = []
    if row.get("ab") == "tak":
        flags.append("A różni się od B")
    if row.get("bc") == "tak":
        flags.append("B różni się od C")
    meta = " · ".join(
        [
            f"moduł {row.get('modul', '')}",
            str(row.get("sekcja") or ""),
            f"tryb {row.get('tryb', '')}",
            f"cel {row.get('cel', '')}",
            *flags,
        ]
    )
    parts = [
        paragraph(f"{row.get('id', '')} · {row.get('tytul', '')}", style="Heading2"),
        paragraph(meta),
        labeled("Interakcja", str(row.get("interakcja") or "—")),
        labeled("A — młodzież", str(row.get("A") or "—")),
        labeled("B — student", str(row.get("B") or "—")),
        labeled("C — student+", str(row.get("C") or "—")),
    ]
    if str(row.get("hint") or "").strip():
        parts.append(labeled("Hint", str(row["hint"])))
    if str(row.get("wzor") or "").strip():
        parts.append(labeled("Wzór", str(row["wzor"])))
    if str(row.get("poBledzie") or "").strip():
        parts.append(labeled("Po błędzie", str(row["poBledzie"])))
    parts.append(paragraph("Korekta", bold=True))
    parts.append(paragraph(" ", bordered=True))
    parts.append(paragraph(" ", bordered=True))
    return "".join(parts)


def document_xml(payload: dict) -> str:
    rows: list[dict] = payload["rows"]
    body = [
        paragraph("Korekta narracji", style="Heading1"),
        paragraph("MechanicsVR. Teoria lekcji, ścieżki A (młodzież), B (student) i C (student+)."),
        paragraph(str(payload.get("attribution") or "")),
        paragraph(str(payload.get("annotation") or "")),
        paragraph(
            "Pod każdym krokiem jest puste pole Korekta. Ćwiczenia i egzamin są w osobnych plikach, nie w tym arkuszu."
        ),
        paragraph(f"Kroków: {len(rows)}."),
    ]
    current = None
    for row in rows:
        lekcja = str(row.get("lekcja") or row.get("modul") or "")
        if lekcja != current:
            current = lekcja
            body.append(paragraph(lekcja, style="Heading1"))
        body.append(step_block(row))
    sect = (
        "<w:sectPr>"
        '<w:footerReference w:type="default" r:id="rIdFooter"/>'
        '<w:pgSz w:w="11906" w:h="16838"/>'
        '<w:pgMar w:top="851" w:right="851" w:bottom="993" w:left="851" w:header="454" w:footer="568"/>'
        "</w:sectPr>"
    )
    return (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
        f"<w:body>{''.join(body)}{sect}</w:body></w:document>"
    )


STYLES = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault><w:rPr>
      <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>
      <w:sz w:val="22"/><w:szCs w:val="22"/>
    </w:rPr></w:rPrDefault>
    <w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:qFormat/>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:uiPriority w:val="9"/>
    <w:qFormat/>
    <w:pPr><w:keepNext/><w:outlineLvl w:val="0"/><w:spacing w:before="280" w:after="120"/></w:pPr>
    <w:rPr><w:b/><w:sz w:val="32"/><w:szCs w:val="32"/><w:color w:val="0F172A"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading2">
    <w:name w:val="heading 2"/>
    <w:basedOn w:val="Normal"/>
    <w:uiPriority w:val="9"/>
    <w:qFormat/>
    <w:pPr><w:keepNext/><w:outlineLvl w:val="1"/><w:spacing w:before="240" w:after="60"/></w:pPr>
    <w:rPr><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/><w:color w:val="155E75"/></w:rPr>
  </w:style>
</w:styles>
"""

FOOTER = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:p>
    <w:pPr><w:jc w:val="right"/></w:pPr>
    <w:r><w:rPr><w:sz w:val="18"/><w:szCs w:val="18"/><w:color w:val="64748B"/></w:rPr>
      <w:t xml:space="preserve">Korekta narracji · MechanicsVR · </w:t>
    </w:r>
    <w:r><w:rPr><w:sz w:val="18"/><w:szCs w:val="18"/><w:color w:val="64748B"/></w:rPr>
      <w:fldChar w:fldCharType="begin"/>
    </w:r>
    <w:r><w:rPr><w:sz w:val="18"/><w:szCs w:val="18"/></w:rPr>
      <w:instrText xml:space="preserve"> PAGE </w:instrText>
    </w:r>
    <w:r><w:fldChar w:fldCharType="end"/></w:r>
  </w:p>
</w:ftr>
"""

CONTENT_TYPES = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/word/footer.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>
"""

RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>
"""

DOCUMENT_RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
  <Relationship Id="rIdFooter" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer.xml"/>
</Relationships>
"""

CORE = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <dc:title>Korekta narracji</dc:title>
  <dc:creator>dr inż. Anna Sibilska</dc:creator>
  <dc:description>MechanicsVR — narracja ścieżek A, B i C oraz puste pole korekty.</dc:description>
</cp:coreProperties>
"""

APP = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">
  <Application>MechanicsVR</Application>
</Properties>
"""


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit("użycie: export_korekta_docx.py <plik.docx>")
    payload = json.load(sys.stdin)
    rows = payload.get("rows") or []
    target = Path(sys.argv[1])
    target.parent.mkdir(parents=True, exist_ok=True)
    xml = document_xml(payload)
    parts = {
        "[Content_Types].xml": CONTENT_TYPES,
        "_rels/.rels": RELS,
        "word/_rels/document.xml.rels": DOCUMENT_RELS,
        "word/document.xml": xml,
        "word/styles.xml": STYLES,
        "word/footer.xml": FOOTER,
        "docProps/core.xml": CORE,
        "docProps/app.xml": APP,
    }
    with zipfile.ZipFile(target, "w", compression=zipfile.ZIP_DEFLATED) as package:
        for name, data in parts.items():
            info = zipfile.ZipInfo(filename=name, date_time=(2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            package.writestr(info, data.encode("utf-8"))
    print(f"korekta-narracji.docx: {len(rows)} kroków → {target}")


if __name__ == "__main__":
    main()
