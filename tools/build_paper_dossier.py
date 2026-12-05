#!/usr/bin/env python3
import re, json, html, os, sys, textwrap
from pathlib import Path
from io import BytesIO

import requests
from PIL import Image as PILImage, ImageOps
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.cidfonts import UnicodeCIDFont
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle,
    Image, KeepTogether, HRFlowable
)
from reportlab.lib.utils import ImageReader

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "papers" / "1208-1210" / "index.html"
OUTDIR = ROOT / "dist"
IMGDIR = OUTDIR / "paper_figures"
OUTDIR.mkdir(exist_ok=True)
IMGDIR.mkdir(exist_ok=True)
OUTPUT = OUTDIR / "NeurIPS_2026_Research_Reading_Guide.pdf"

CATEGORY = {
    "OPD / 蒸馏": "OPD & Knowledge Distillation",
    "Agentic RL / Training": "Agentic RL & Training Systems",
    "Code / Harness / 评测": "Coding Agents, SWE & Harness Evaluation",
    "RSI / 记忆 / 多智能体": "Agent Memory, Skills & Self-Evolution",
    "RSI / 自博弈 / 演化": "Agentic Self-Play & Co-Evolution",
}
# Primary categories reflect the paper's main contribution in the deployed AussieGo guide.
CATEGORY_BY_CODE = {
    "RLSD":"OPD & Knowledge Distillation","SSPO":"OPD & Knowledge Distillation",
    "Memento No More":"OPD & Knowledge Distillation","CaRE-KD":"OPD & Knowledge Distillation",
    "MoE-to-Dense":"OPD & Knowledge Distillation","f-OPD":"OPD & Knowledge Distillation",
    "AntiSD":"OPD & Knowledge Distillation","OPHSD":"OPD & Knowledge Distillation",
    "SKIM":"OPD & Knowledge Distillation","EventLens (MT-OPD)":"OPD & Knowledge Distillation",
    "vOPD":"OPD & Knowledge Distillation","SSD":"OPD & Knowledge Distillation",

    "Survive or Collapse":"Agentic RL & Training Systems","AEM":"Agentic RL & Training Systems",
    "Seirênes":"Agentic RL & Training Systems","Missing Old Logits":"Agentic RL & Training Systems",
    "Nemotron-Cascade":"Agentic RL & Training Systems","Attacker in the Mirror":"Agentic RL & Training Systems",
    "SCOPE":"Agentic RL & Training Systems","ExComm":"Agentic RL & Training Systems",
    "GASP":"Agentic RL & Training Systems",

    "Test-Driven Code Gen":"Coding Agents, SWE & Harness Evaluation","CodeScaler":"Coding Agents, SWE & Harness Evaluation",
    "SETA-Env":"Coding Agents, SWE & Harness Evaluation","ClawBenchPro":"Coding Agents, SWE & Harness Evaluation",
    "FrontierSmith":"Coding Agents, SWE & Harness Evaluation","TACO":"Coding Agents, SWE & Harness Evaluation",
    "AgentLens":"Coding Agents, SWE & Harness Evaluation","SWE-Chain":"Coding Agents, SWE & Harness Evaluation",
    "GCC":"Coding Agents, SWE & Harness Evaluation","SWE Atlas":"Coding Agents, SWE & Harness Evaluation",
    "M2A":"Coding Agents, SWE & Harness Evaluation","SWE-Git-Bench":"Coding Agents, SWE & Harness Evaluation",
    "Learning to Commit":"Coding Agents, SWE & Harness Evaluation","SRC":"Coding Agents, SWE & Harness Evaluation",
    "SPE / SPELL":"Coding Agents, SWE & Harness Evaluation","IDS":"Coding Agents, SWE & Harness Evaluation",
    "SWE-Crafter":"Coding Agents, SWE & Harness Evaluation",

    "Hyperagents (DGM-H)":"Agent Memory, Skills & Self-Evolution","FGSE":"Agent Memory, Skills & Self-Evolution",
    "MemRL":"Agent Memory, Skills & Self-Evolution","SMART":"Agent Memory, Skills & Self-Evolution",
    "SkillOpt":"Agent Memory, Skills & Self-Evolution","PREPING":"Agent Memory, Skills & Self-Evolution",
    "CL-Bench":"Agent Memory, Skills & Self-Evolution",
}
CATEGORY_ORDER = [
    "OPD & Knowledge Distillation",
    "Agentic RL & Training Systems",
    "Coding Agents, SWE & Harness Evaluation",
    "Agent Memory, Skills & Self-Evolution",
]
CATEGORY_COLORS = {
    "OPD & Knowledge Distillation": colors.HexColor("#8D302B"),
    "Agentic RL & Training Systems": colors.HexColor("#B36A34"),
    "Coding Agents, SWE & Harness Evaluation": colors.HexColor("#355A68"),
    "Agent Memory, Skills & Self-Evolution": colors.HexColor("#68734D"),
}
PRIORITY = [
    ("OPHSD","Harness-aware OPD: a multi-step harness is used as a training-time teacher, then removed at inference."),
    ("f-OPD","Long-horizon asynchronous OPD on SWE-bench; freshness-aware control for stale rollouts and supervision."),
    ("Memento No More","Targeted hints are internalised into model weights instead of being repeated in a long prompt."),
    ("RLSD","Separates verifier-grounded update direction from privileged-teacher token weighting."),
    ("AntiSD","Studies how answer-aware self-distillation can suppress reflection and exploration tokens."),
    ("vOPD","A low-variance, unbiased control-variate route to cheaper on-policy distillation."),
    ("EventLens (MT-OPD)","Specialist GRPO teachers are merged into one student with multi-teacher OPD."),
    ("Missing Old Logits","Separates train–inference numerical mismatch from policy staleness in asynchronous Agentic RL."),
    ("ClawBenchPro","Directly benchmarks how much the Harness changes agent reliability and cost."),
    ("AgentLens","Trace-level evaluation catches lucky passes that outcome-only SWE-bench scoring misses."),
    ("SRC","Candidate-aware verification: compare multiple patches and compressed trajectory evidence."),
    ("GCC","Git-like branching, commits and rollback for long-horizon agent context."),
    ("FGSE","Tests a proposed memory update against transfer, falsification and regression probes before commit."),
    ("SkillOpt","Optimises skill files with bounded edits and held-out validation gates."),
    ("SPE / SPELL","Lets the model program its own execution harness and context management."),
    ("SWE-Crafter","Scales executable multilingual SWE environments and verified trajectory data.")
]

def clean(value):
    value = re.sub(r"<[^>]+>", " ", str(value or ""))
    value = html.unescape(value)
    value = value.replace(chr(160), " ").replace("|", "/")
    replacements = {
        "·":" | ", "×":" x ", "→":" -> ", "←":" <- ", "↔":" <-> ",
        "−":"-", "–":"-", "—":"-", "≥":">=", "≤":"<=", "≈":"~",
        "≠":"!=", "±":"+/-", "√":"sqrt", "∈":" in ", "∉":" not in ",
        "∩":" intersect ", "∪":" union ", "∧":" and ", "∨":" or ",
        "∥":"||", "⊥":"perp", "∅":"empty", "∝":" proportional to ",
        "∑":"sum", "∇":"grad", "π":"pi", "θ":"theta", "τ":"tau",
        "ε":"epsilon", "Δ":"Delta", "α":"alpha", "λ":"lambda",
        "κ":"kappa", "ρ":"rho", "σ":"sigma", "μ":"mu", "φ":"phi",
        "β":"beta", "γ":"gamma", "η":"eta", "ω":"omega", "ŷ":"y_hat",
        "ₜ":"_t", "ₛ":"_s", "ₖ":"_k", "ᵢ":"_i", "₁":"_1", "₂":"_2",
        "₀":"_0", "⁺":"+", "⁻":"-", "⁰":"0", "¹":"1", "²":"2",
        "³":"3", "⁴":"4", "⁵":"5", "⁶":"6", "⁷":"7", "⁸":"8", "⁹":"9",
        "✓":"OK", "✗":"X", "⚠":"NOTE", "▶":">", "•":"-"
    }
    for src, dst in replacements.items():
        value = value.replace(src, dst)
    value = "".join(ch for ch in value if ord(ch) <= 0xFFFF)
    value = " ".join(value.split()).strip()
    return value

def esc(value):
    return html.escape(clean(value), quote=False)

def link_markup(label, url, color="#8D302B"):
    if not url:
        return ""
    safe_url = html.escape(url, quote=True)
    return f'<link href="{safe_url}" color="{color}">{esc(label)}</link>'

def get_papers():
    source = SOURCE.read_text(encoding="utf-8")
    match = re.search(r"const PAPERS = (\[.*?\]);\s*const QUICK_TAGS", source, re.S)
    if not match:
        raise RuntimeError("Could not parse the deployed AussieGo paper dataset.")
    papers = json.loads(match.group(1))
    if len(papers) != 45:
        raise RuntimeError(f"Expected 45 papers in deployed guide, found {len(papers)}.")
    for p in papers:
        p["category"] = CATEGORY_BY_CODE.get(p["short"], "Other")
        if p["category"] == "Other":
            raise RuntimeError("No category assigned for " + p["short"])
    return papers

def download_figure(paper):
    candidates = paper.get("figures") or []
    for i, fig in enumerate(candidates[:3]):
        url = fig.get("url")
        if not url:
            continue
        try:
            response = requests.get(url, timeout=35, headers={"User-Agent":"Mozilla/5.0 AussieGo Research Guide"})
            response.raise_for_status()
            image = PILImage.open(BytesIO(response.content))
            image.load()
            if image.width < 120 or image.height < 70:
                continue
            image.thumbnail((1800, 1150), PILImage.Resampling.LANCZOS)
            if image.mode not in ("RGB", "L"):
                bg = PILImage.new("RGB", image.size, "white")
                if image.mode == "RGBA":
                    bg.paste(image, mask=image.getchannel("A"))
                else:
                    bg.paste(image.convert("RGB"))
                image = bg
            elif image.mode == "L":
                image = image.convert("RGB")
            path = IMGDIR / f"{paper['idx']:02d}_{re.sub(r'[^A-Za-z0-9]+','_',paper['short'])}.jpg"
            image.save(path, "JPEG", quality=88, optimize=True)
            return str(path), fig.get("caption",""), url
        except Exception as exc:
            print(f"[figure-skip] {paper['short']}: {url} :: {exc}")
    return None, "", (candidates[0].get("url") if candidates else "")

pdfmetrics.registerFont(UnicodeCIDFont("STSong-Light"))
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(
    name="CoverTitle", fontName="STSong-Light", fontSize=27, leading=34,
    textColor=colors.HexColor("#292523"), alignment=TA_LEFT, spaceAfter=8
))
styles.add(ParagraphStyle(
    name="CoverSub", fontName="STSong-Light", fontSize=12, leading=19,
    textColor=colors.HexColor("#625A54"), spaceAfter=10
))
styles.add(ParagraphStyle(
    name="Section", fontName="STSong-Light", fontSize=17, leading=23,
    textColor=colors.HexColor("#8D302B"), spaceBefore=6, spaceAfter=8
))
styles.add(ParagraphStyle(
    name="PaperTitle", fontName="STSong-Light", fontSize=17, leading=22,
    textColor=colors.HexColor("#252321"), spaceAfter=5
))
styles.add(ParagraphStyle(
    name="BodyCN", fontName="STSong-Light", fontSize=8.6, leading=13.2,
    textColor=colors.HexColor("#34302D"), wordWrap="CJK", splitLongWords=1,
    spaceAfter=3
))
styles.add(ParagraphStyle(
    name="SmallCN", fontName="STSong-Light", fontSize=7.4, leading=10.5,
    textColor=colors.HexColor("#5E5853"), wordWrap="CJK", splitLongWords=1
))
styles.add(ParagraphStyle(
    name="Meta", fontName="STSong-Light", fontSize=8, leading=12,
    textColor=colors.HexColor("#6A625D"), wordWrap="CJK"
))
styles.add(ParagraphStyle(
    name="Label", fontName="STSong-Light", fontSize=8, leading=11,
    textColor=colors.HexColor("#8D302B"), spaceAfter=3
))
styles.add(ParagraphStyle(
    name="LinkLine", fontName="STSong-Light", fontSize=7.5, leading=11,
    textColor=colors.HexColor("#8D302B"), wordWrap="CJK"
))
styles.add(ParagraphStyle(
    name="TOC", fontName="STSong-Light", fontSize=9, leading=15,
    textColor=colors.HexColor("#38322E"), wordWrap="CJK"
))
styles.add(ParagraphStyle(
    name="DiagramHead", fontName="STSong-Light", fontSize=7.3, leading=9,
    textColor=colors.HexColor("#8D302B"), alignment=TA_CENTER
))
styles.add(ParagraphStyle(
    name="DiagramBody", fontName="STSong-Light", fontSize=6.8, leading=9.2,
    textColor=colors.HexColor("#34302D"), alignment=TA_CENTER, wordWrap="CJK"
))

def page_decor(canvas, doc):
    canvas.saveState()
    w, h = A4
    canvas.setFillColor(colors.HexColor("#F8F4EC"))
    canvas.rect(0, 0, w, h, fill=1, stroke=0)
    canvas.setStrokeColor(colors.HexColor("#D8CFC1"))
    canvas.setLineWidth(0.45)
    canvas.line(17*mm, h-17*mm, w-17*mm, h-17*mm)
    canvas.setFont("Helvetica", 7)
    canvas.setFillColor(colors.HexColor("#776D65"))
    canvas.drawString(17*mm, h-13*mm, "AUSSIEGO  /  NEURIPS 2026  /  SYDNEY")
    canvas.line(17*mm, 14*mm, w-17*mm, 14*mm)
    canvas.drawString(17*mm, 9*mm, "Research Reading Guide  ·  Source: deployed AussieGo paper hub")
    canvas.drawRightString(w-17*mm, 9*mm, f"{doc.page}")
    canvas.restoreState()

def box_table(title, text, accent):
    cell = [
        Paragraph(f'<font color="{accent}"><b>{esc(title)}</b></font>', styles["DiagramHead"]),
        Spacer(1, 2),
        Paragraph(esc(text[:210]) + ("…" if len(text)>210 else ""), styles["DiagramBody"])
    ]
    return cell

def method_map(p, accent):
    # Editorial schematic derived from the deployed guide's Motivation / Key Idea / Results.
    pain = clean(p.get("pain"))
    idea = clean(p.get("trick"))
    result = clean(p.get("result"))
    cells = [
        box_table("MOTIVATION", pain, "#8D302B"),
        Paragraph("→", ParagraphStyle("Arrow", fontName="Helvetica-Bold", fontSize=16, leading=18, textColor=accent, alignment=TA_CENTER)),
        box_table("KEY IDEA", idea, "#355A68"),
        Paragraph("→", ParagraphStyle("Arrow2", fontName="Helvetica-Bold", fontSize=16, leading=18, textColor=accent, alignment=TA_CENTER)),
        box_table("EVIDENCE", result, "#68734D"),
    ]
    t = Table([cells], colWidths=[56*mm, 5*mm, 56*mm, 5*mm, 56*mm])
    t.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(0,0),colors.HexColor("#F1E6DD")),
        ("BACKGROUND",(2,0),(2,0),colors.HexColor("#E6EEF0")),
        ("BACKGROUND",(4,0),(4,0),colors.HexColor("#E9EDDF")),
        ("BOX",(0,0),(0,0),0.5,colors.HexColor("#D6B8A8")),
        ("BOX",(2,0),(2,0),0.5,colors.HexColor("#B9CBD0")),
        ("BOX",(4,0),(4,0),0.5,colors.HexColor("#C9D1B8")),
        ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
        ("LEFTPADDING",(0,0),(-1,-1),5),
        ("RIGHTPADDING",(0,0),(-1,-1),5),
        ("TOPPADDING",(0,0),(-1,-1),6),
        ("BOTTOMPADDING",(0,0),(-1,-1),6),
    ]))
    return t

def bullet_list(items):
    return "<br/>".join("• " + esc(x) for x in items if x)

def paper_links(p, figure_url):
    rows = []
    for item in p.get("links", []):
        label, url = item.get("label","Link"), item.get("url","")
        if url:
            rows.append(link_markup(label, url))
    if figure_url:
        rows.append(link_markup("Original figure / poster image", figure_url, "#355A68"))
    return "  /  ".join(rows) if rows else "No external link listed in the deployed guide."

def schedule_text(p):
    session = clean(p.get("session_label"))
    board = clean(p.get("board"))
    days = " / ".join(p.get("days") or [])
    base = f"{days}  /  {session}  /  {board}" if len(p.get("days") or []) > 1 else f"{session}  /  {board}"
    alert = clean(p.get("schedule_alert"))
    if alert:
        base += "<br/><font color='#9B4B2E'><b>Schedule note:</b> " + esc(alert[:360]) + ("…" if len(alert)>360 else "") + "</font>"
    return base

def make_paper_page(p, figure_info):
    accent = CATEGORY_COLORS[p["category"]]
    story = []
    top = Table([[
        Paragraph(f'<font color="{accent.hexval()}"><b>{esc(p["category"])}</b></font>', styles["Meta"]),
        Paragraph(f'<font color="#6A625D">{esc(p["short"])}</font>', ParagraphStyle("Code", fontName="Helvetica-Bold", fontSize=8, leading=10, alignment=2, textColor=colors.HexColor("#6A625D")))
    ]], colWidths=[140*mm, 42*mm])
    top.setStyle(TableStyle([("VALIGN",(0,0),(-1,-1),"MIDDLE"),("BOTTOMPADDING",(0,0),(-1,-1),4)]))
    story.append(top)
    story.append(Paragraph(esc(p["title"]), styles["PaperTitle"]))
    story.append(Paragraph(esc(p.get("authors","")), styles["SmallCN"]))
    story.append(Spacer(1, 4))
    meta = Table([[Paragraph("<b>POSTER / ORAL</b><br/>"+schedule_text(p), styles["Meta"])]], colWidths=[182*mm])
    meta.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(-1,-1),colors.HexColor("#EFE8DD")),
        ("BOX",(0,0),(-1,-1),0.5,colors.HexColor("#D8CFC1")),
        ("LEFTPADDING",(0,0),(-1,-1),8),("RIGHTPADDING",(0,0),(-1,-1),8),
        ("TOPPADDING",(0,0),(-1,-1),6),("BOTTOMPADDING",(0,0),(-1,-1),6),
    ]))
    story.append(meta)
    story.append(Spacer(1, 7))
    task = clean(p.get("task_desc"))
    story.append(Paragraph("<b>Research task</b>  " + esc(task), styles["BodyCN"]))
    story.append(Paragraph("<b>Motivation</b>  " + esc(p.get("pain","")), styles["BodyCN"]))
    story.append(Paragraph("<b>Key idea</b>  " + esc(p.get("trick","")), styles["BodyCN"]))
    story.append(Paragraph("<b>Key results</b>  " + esc(p.get("result","")), styles["BodyCN"]))
    benches = p.get("benchmarks") or []
    if benches:
        story.append(Paragraph("<b>Benchmarks</b>  " + esc(" / ".join(benches)), styles["SmallCN"]))
    story.append(Spacer(1, 6))
    story.append(method_map(p, accent))
    story.append(Spacer(1, 6))
    img_path, caption, figure_url = figure_info
    if img_path and Path(img_path).exists():
        try:
            im = Image(img_path, width=178*mm, height=67*mm, kind="proportional", hAlign="CENTER")
            story.append(im)
            if caption:
                story.append(Paragraph("<i>Original figure:</i> " + esc(caption), styles["SmallCN"]))
        except Exception as exc:
            story.append(Paragraph("Original figure is linked below; embedded preview unavailable.", styles["SmallCN"]))
    else:
        msg = "No original figure was embedded for this paper from the deployed guide. Use the figure / paper links below for the source visual."
        story.append(Paragraph("<i>Figure note:</i> " + esc(msg), styles["SmallCN"]))
    links = paper_links(p, figure_url)
    story.append(Spacer(1, 5))
    linkbox = Table([[Paragraph("<b>READ / VIEW</b>  " + links, styles["LinkLine"])]], colWidths=[182*mm])
    linkbox.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(-1,-1),colors.HexColor("#F0E8DE")),
        ("BOX",(0,0),(-1,-1),0.45,colors.HexColor("#D8CFC1")),
        ("LEFTPADDING",(0,0),(-1,-1),7),("RIGHTPADDING",(0,0),(-1,-1),7),
        ("TOPPADDING",(0,0),(-1,-1),5),("BOTTOMPADDING",(0,0),(-1,-1),5),
    ]))
    story.append(linkbox)
    story.append(PageBreak())
    return story

def main():
    papers = get_papers()
    # Download one original figure per paper where the deployed guide provides one.
    figure_map = {}
    embedded = 0
    for p in papers:
        info = download_figure(p)
        figure_map[p["idx"]] = info
        if info[0]:
            embedded += 1
    print(f"Parsed {len(papers)} papers; embedded {embedded} original figures.")

    doc = SimpleDocTemplate(
        str(OUTPUT), pagesize=A4,
        rightMargin=14*mm, leftMargin=14*mm,
        topMargin=22*mm, bottomMargin=19*mm,
        title="NeurIPS 2026 Sydney Research Reading Guide",
        author="AussieGo",
        subject="Curated paper guide based on the deployed AussieGo NeurIPS 2026 paper hub"
    )
    story = []
    # Cover
    story.append(Spacer(1, 25*mm))
    story.append(Paragraph("NEURIPS 2026", ParagraphStyle("N", fontName="Helvetica-Bold", fontSize=14, leading=18, textColor=colors.HexColor("#8D302B"))))
    story.append(Paragraph("Sydney Research<br/>Reading Guide", styles["CoverTitle"]))
    story.append(Paragraph("三日主会论文 / 按研究方向分类 / 现场看展版", styles["CoverSub"]))
    story.append(HRFlowable(width="100%", thickness=1.2, color=colors.HexColor("#8D302B"), spaceBefore=8, spaceAfter=12))
    story.append(Paragraph("45 papers  /  4 research clusters  /  Dec 8–10, 2026", ParagraphStyle("CoverLine", fontName="Helvetica", fontSize=10, leading=15, textColor=colors.HexColor("#4F4944"))))
    story.append(Spacer(1, 8*mm))
    story.append(Paragraph(
        "这份指南从 AussieGo 已部署的 12.8–12.10 Paper Hub 整理而来。保留网站中的研究动机、方法摘要、实验结果、Benchmark、论文与项目链接，以及 Poster / Oral 时间和地点。按主要贡献归入四类；跨领域论文只计数一次。",
        styles["CoverSub"]
    ))
    story.append(Spacer(1, 10*mm))
    coverbox = Table([
        [Paragraph("<b>01  OPD & Knowledge Distillation</b><br/>On-policy distillation / privileged teachers / model compression", styles["BodyCN"]),
         Paragraph("<b>02  Agentic RL & Training Systems</b><br/>Multi-turn RL / asynchronous training / self-play / test-time scaling", styles["BodyCN"])],
        [Paragraph("<b>03  Coding Agents, SWE & Harness</b><br/>SWE evaluation / verification / terminal agents / tool orchestration", styles["BodyCN"]),
         Paragraph("<b>04  Memory, Skills & Self-Evolution</b><br/>Agent memory / skill optimisation / continual learning / multi-agent teams", styles["BodyCN"])]
    ], colWidths=[89*mm,89*mm], rowHeights=[27*mm,27*mm])
    coverbox.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(0,0),colors.HexColor("#F1E4DC")),
        ("BACKGROUND",(1,0),(1,0),colors.HexColor("#F2E9DE")),
        ("BACKGROUND",(0,1),(0,1),colors.HexColor("#E5ECEE")),
        ("BACKGROUND",(1,1),(1,1),colors.HexColor("#E8EBDD")),
        ("BOX",(0,0),(-1,-1),0.5,colors.HexColor("#D8CFC1")),
        ("INNERGRID",(0,0),(-1,-1),0.5,colors.HexColor("#D8CFC1")),
        ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
        ("LEFTPADDING",(0,0),(-1,-1),9),("RIGHTPADDING",(0,0),(-1,-1),9),
    ]))
    story.append(coverbox)
    story.append(Spacer(1, 8*mm))
    story.append(Paragraph("Editorial note: the mini flow diagrams are guide schematics derived from the site summaries, not original paper figures. Original figures are embedded where retrieval succeeded; otherwise a direct source link is provided.", styles["SmallCN"]))
    story.append(PageBreak())

    # Priority shortlist
    story.append(Paragraph("Priority Reading", styles["Section"]))
    story.append(Paragraph("按你当前的 OPD、Agentic RL、Harness / SWE 与 Critic / Verification 研究主线，建议先读下面这些；这是阅读优先级建议，不是论文质量排名。", styles["BodyCN"]))
    pmap = {p["short"]:p for p in papers}
    rows = [[Paragraph("<b>Paper</b>", styles["Meta"]), Paragraph("<b>Why it is worth your time</b>", styles["Meta"]), Paragraph("<b>When / where</b>", styles["Meta"])]]
    for code, why in PRIORITY:
        p = pmap.get(code)
        if not p: continue
        rows.append([
            Paragraph(esc(code), styles["BodyCN"]),
            Paragraph(esc(why), styles["SmallCN"]),
            Paragraph(esc(clean(p.get("session_label","")) + " · " + clean(p.get("board",""))), styles["SmallCN"])
        ])
    t = Table(rows, colWidths=[39*mm,91*mm,52*mm], repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(-1,0),colors.HexColor("#EDE3D8")),
        ("GRID",(0,0),(-1,-1),0.35,colors.HexColor("#D8CFC1")),
        ("VALIGN",(0,0),(-1,-1),"TOP"),
        ("LEFTPADDING",(0,0),(-1,-1),5),("RIGHTPADDING",(0,0),(-1,-1),5),
        ("TOPPADDING",(0,0),(-1,-1),5),("BOTTOMPADDING",(0,0),(-1,-1),5),
    ]))
    story.append(t)
    story.append(PageBreak())

    # Schedule at a glance
    story.append(Paragraph("Poster & Oral Schedule at a Glance", styles["Section"]))
    schedule_rows = [
        ["Date","Session","Time","Venue / notes"],
        ["Dec 8","Poster Session 1","10:00–13:00","Hall 1–4"],
        ["Dec 8","Oral 1E (SMART)","16:30–16:45","Parkside 1"],
        ["Dec 8","Poster Session 2","17:00–20:00","Hall 1–4"],
        ["Dec 8","MoE-to-Dense Oral","Time TBD in site guide","Poster Session 2 also listed, 17:00–20:00"],
        ["Dec 9","Poster Session 3","10:00–13:00","Hall 1–4"],
        ["Dec 9","Oral 2A (Nemotron-Cascade)","15:45–16:00","TikTok Entertainment Centre"],
        ["Dec 9","Oral 2E (Attacker in the Mirror)","16:15–16:30","Parkside 1; poster also #S812, 10:00–13:00"],
        ["Dec 9","Poster Session 4","17:00–20:00","Hall 1–4; Memento No More actual board #S1302"],
        ["Dec 10","Poster Session 5","10:00–13:00","Hall 1–4; Nemotron-Cascade also has a poster listing"],
        ["Dec 10","Orals 3A: SPE / SPELL","15:30–15:45","TikTok Entertainment Centre"],
        ["Dec 10","Orals 3A: ExComm","15:45–16:00","TikTok Entertainment Centre"],
        ["Dec 10","Orals 3A: IDS","16:00–16:15","TikTok Entertainment Centre"],
        ["Dec 10","Poster Session 6","17:00–20:00","Hall 1–4"],
    ]
    sched_data = [[Paragraph(esc(str(c)), styles["SmallCN"]) for c in row] for row in schedule_rows]
    st = Table(sched_data, colWidths=[19*mm,52*mm,29*mm,82*mm], repeatRows=1)
    st.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(-1,0),colors.HexColor("#EDE3D8")),
        ("GRID",(0,0),(-1,-1),0.35,colors.HexColor("#D8CFC1")),
        ("VALIGN",(0,0),(-1,-1),"TOP"),
        ("LEFTPADDING",(0,0),(-1,-1),5),("RIGHTPADDING",(0,0),(-1,-1),5),
        ("TOPPADDING",(0,0),(-1,-1),5),("BOTTOMPADDING",(0,0),(-1,-1),5),
    ]))
    story.append(st)
    story.append(Spacer(1, 8))
    story.append(Paragraph("Schedule details and board IDs are reproduced from the deployed AussieGo guide. Where the site says 'confirm on site' or 'time TBD', this guide preserves that uncertainty instead of guessing.", styles["SmallCN"]))
    story.append(PageBreak())

    # Category index
    story.append(Paragraph("Contents by Research Type", styles["Section"]))
    for cat in CATEGORY_ORDER:
        items = [p for p in papers if p["category"] == cat]
        accent = CATEGORY_COLORS[cat]
        story.append(Paragraph(f'<font color="{accent.hexval()}"><b>{esc(cat)}  ·  {len(items)} papers</b></font>', styles["BodyCN"]))
        story.append(Paragraph("  ·  ".join(esc(p["short"]) for p in items), styles["SmallCN"]))
        story.append(Spacer(1, 6))
    story.append(PageBreak())

    # Paper entries grouped by category.
    for cat in CATEGORY_ORDER:
        items = [p for p in papers if p["category"] == cat]
        story.append(Paragraph(esc(cat), styles["Section"]))
        story.append(Paragraph(f"{len(items)} papers · grouped by primary contribution in the deployed AussieGo guide", styles["Meta"]))
        story.append(Spacer(1, 5))
        for p in items:
            story.extend(make_paper_page(p, figure_map.get(p["idx"], (None,"",""))))

    doc.build(story, onFirstPage=page_decor, onLaterPages=page_decor)
    size = OUTPUT.stat().st_size
    print(f"PDF_READY={OUTPUT}")
    print(f"PAPERS={len(papers)} EMBEDDED_FIGURES={embedded} SIZE_BYTES={size}")

if __name__ == "__main__":
    main()
