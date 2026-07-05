from pathlib import Path
import shutil

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "ardjun-debi-tewarie-cv.pdf"
PUBLIC_COPY = ROOT / "public" / "downloads" / "Ardjun-Debi-Tewarie-CV.pdf"
HEADSHOT = ROOT / "public" / "images" / "ardjun-headshot.png"

W, H = A4
SIDEBAR_W = 178
MARGIN = 28
MAIN_X = SIDEBAR_W + 28
MAIN_W = W - MAIN_X - MARGIN

INK = colors.HexColor("#263141")
MUTED = colors.HexColor("#586171")
SOFT = colors.HexColor("#f4f6f8")
SIDEBAR = colors.HexColor("#1c1b1a")
ACCENT = colors.HexColor("#2f9e57")
ACCENT_2 = colors.HexColor("#7c8cff")
LINE = colors.HexColor("#d9dee6")
WHITE = colors.white


profile = {
    "name": "Ardjun Debi-Tewarie",
    "title": "Applied Data Science & Artificial Intelligence Student",
    "summary": (
        "Currently studying Applied Data Science & Artificial Intelligence at Haagse Hogeschool. "
        "I bring MBO Software Development training from Grafisch Lyceum Rotterdam, and I like to "
        "understand the demands first before turning wishes into practical, useful fixes."
    ),
}

contact = [
    ("Email", "ardjundebitewarie@outlook.com"),
    ("LinkedIn", "linkedin.com/in/ardjun-debi-tewarie-05340b2a9"),
]

details = [
    ("Location", "The Hague, Netherlands"),
    ("Current study", "Applied Data Science & Artificial Intelligence at Haagse Hogeschool"),
]

skills = [
    ("Data & AI", "Python, NumPy, Pandas, Scikit-learn, PyTorch, Matplotlib"),
    ("Analysis", "Requirements thinking, problem framing, data questions, research mindset"),
    ("Development", "React, Next.js, JavaScript, PHP, MySQL, WordPress, Docker"),
    ("Workflow", "Git, GitHub Actions, documentation, communication, project ownership"),
]

education = [
    ("Current", "Applied Data Science & Artificial Intelligence", "Haagse Hogeschool"),
    ("2022 - 2025", "Software Development - MBO", "Grafisch Lyceum Rotterdam"),
    ("2018 - 2022", "MAVO / VMBO", "Rijswijks Lyceum"),
]

experience = [
    (
        "2024",
        "ICT Intern",
        "Buro CITE",
        [
            "Developed modern responsive frontend pages with WordPress, Divi, HTML, CSS, and JavaScript.",
            "Wrote clear project plans and kept builds flexible for later optimization.",
            "Implemented regular backup routines and learned Docker basics for containerized development.",
            "Focused on stable, visually clear interfaces for civil engineering web applications.",
        ],
    ),
    (
        "2024",
        "ICT Intern",
        "Korenhof en Partners",
        [
            "Built frontend web pages with WordPress, HTML, CSS, and JavaScript.",
            "Implemented PHP backend features, including automatic PDF generation and email sending.",
            "Strengthened the ability to learn new techniques quickly and apply them in production environments.",
        ],
    ),
]

projects = [
    ("ReplicaMD", "Markdown-first notes product focused on clarity, speed, and connected writing workflows."),
    ("BTM.CarCrew", "Car community website with a branded loader, event routes, and community-first presentation."),
    ("Ardjun6.nl", "Personal portfolio with background, education, skills, projects, and contact routes."),
]

languages = ["Dutch - native", "English"]


def set_font(pdf, name="Helvetica", size=10, color=INK):
    pdf.setFont(name, size)
    pdf.setFillColor(color)


def wrap_text(pdf, text, width, font="Helvetica", size=10):
    words = []
    for raw_word in text.split():
        if pdf.stringWidth(raw_word, font, size) <= width:
            words.append(raw_word)
            continue
        chunk = ""
        for char in raw_word:
            trial = f"{chunk}{char}"
            if pdf.stringWidth(trial, font, size) <= width:
                chunk = trial
            else:
                if chunk:
                    words.append(chunk)
                chunk = char
        if chunk:
            words.append(chunk)

    lines = []
    line = ""
    for word in words:
        trial = f"{line} {word}".strip()
        if pdf.stringWidth(trial, font, size) <= width:
            line = trial
        else:
            if line:
                lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def draw_wrapped(pdf, text, x, y, width, size=10, leading=14, color=INK, font="Helvetica"):
    set_font(pdf, font, size, color)
    for line in wrap_text(pdf, text, width, font, size):
        pdf.drawString(x, y, line)
        y -= leading
    return y


def section_title(pdf, title, x, y, width=MAIN_W):
    set_font(pdf, "Helvetica-Bold", 16, INK)
    pdf.drawString(x, y, title)
    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(1)
    pdf.line(x, y - 7, x + width, y - 7)
    return y - 24


def draw_sidebar(pdf, page_no, total_pages):
    pdf.setFillColor(SIDEBAR)
    pdf.rect(0, 0, SIDEBAR_W, H, fill=1, stroke=0)

    img = ImageReader(str(HEADSHOT))
    pdf.drawImage(img, 45, H - 140, width=88, height=96, preserveAspectRatio=True, mask="auto")

    set_font(pdf, "Helvetica-Bold", 9, ACCENT_2)
    pdf.drawString(22, H - 170, "CONTACT")
    y = H - 190
    for label, value in contact:
        set_font(pdf, "Helvetica-Bold", 8.5, WHITE)
        pdf.drawString(22, y, label)
        y -= 12
        y = draw_wrapped(pdf, value, 22, y, SIDEBAR_W - 42, size=8.1, leading=10.5, color=colors.HexColor("#dbe4e6"))
        y -= 8

    y -= 4
    set_font(pdf, "Helvetica-Bold", 9, ACCENT_2)
    pdf.drawString(22, y, "DETAILS")
    y -= 20
    for label, value in details:
        set_font(pdf, "Helvetica-Bold", 8.5, WHITE)
        pdf.drawString(22, y, label)
        y -= 12
        y = draw_wrapped(pdf, value, 22, y, SIDEBAR_W - 42, size=8.1, leading=10.5, color=colors.HexColor("#dbe4e6"))
        y -= 8

    y -= 4
    set_font(pdf, "Helvetica-Bold", 9, ACCENT_2)
    pdf.drawString(22, y, "LANGUAGES")
    y -= 20
    for language in languages:
        set_font(pdf, "Helvetica", 8.5, colors.HexColor("#dbe4e6"))
        pdf.drawString(22, y, language)
        y -= 14

    set_font(pdf, "Helvetica", 8, colors.HexColor("#aab9b8"))
    pdf.drawString(22, 24, f"Page {page_no} of {total_pages}")


def draw_header(pdf):
    set_font(pdf, "Helvetica-Bold", 29, INK)
    pdf.drawString(MAIN_X, H - 62, profile["name"])
    set_font(pdf, "Helvetica", 13, ACCENT)
    pdf.drawString(MAIN_X, H - 82, profile["title"])
    pdf.setFillColor(ACCENT)
    pdf.rect(MAIN_X, H - 95, 78, 3, fill=1, stroke=0)


def draw_bullets(pdf, items, x, y, width):
    for item in items:
        set_font(pdf, "Helvetica-Bold", 9, ACCENT)
        pdf.drawString(x, y, "-")
        y = draw_wrapped(pdf, item, x + 12, y, width - 12, size=9, leading=12, color=MUTED)
        y -= 3
    return y


def page_one(pdf):
    draw_sidebar(pdf, 1, 2)
    draw_header(pdf)

    y = H - 130
    y = section_title(pdf, "Profile", MAIN_X, y)
    y = draw_wrapped(pdf, profile["summary"], MAIN_X, y, MAIN_W, size=10, leading=14, color=MUTED)
    y -= 14

    y = section_title(pdf, "Code and frameworks stack", MAIN_X, y)
    col_w = (MAIN_W - 18) / 2
    col_y = y
    for idx, (group, values) in enumerate(skills):
        x = MAIN_X + (idx % 2) * (col_w + 18)
        if idx == 2:
            col_y = y - 78
        item_y = col_y
        set_font(pdf, "Helvetica-Bold", 10.5, INK)
        pdf.drawString(x, item_y, group)
        item_y -= 16
        draw_wrapped(pdf, values, x, item_y, col_w, size=8.8, leading=11.5, color=MUTED)
    y -= 168

    y = section_title(pdf, "Education and experience", MAIN_X, y)
    for period, title, place in education:
        set_font(pdf, "Helvetica-Bold", 9.5, ACCENT)
        pdf.drawString(MAIN_X, y, period)
        set_font(pdf, "Helvetica-Bold", 10.5, INK)
        pdf.drawString(MAIN_X + 78, y, title)
        y -= 13
        set_font(pdf, "Helvetica", 9, MUTED)
        pdf.drawString(MAIN_X + 78, y, place)
        y -= 20

    y -= 2
    for period, role, company, bullets in experience[:1]:
        set_font(pdf, "Helvetica-Bold", 9.5, ACCENT)
        pdf.drawString(MAIN_X, y, period)
        set_font(pdf, "Helvetica-Bold", 10.5, INK)
        pdf.drawString(MAIN_X + 78, y, f"{role} - {company}")
        y -= 18
        y = draw_bullets(pdf, bullets, MAIN_X + 78, y, MAIN_W - 78)


def page_two(pdf):
    draw_sidebar(pdf, 2, 2)
    draw_header(pdf)

    y = H - 130
    y = section_title(pdf, "Experience", MAIN_X, y)
    for period, role, company, bullets in experience[1:]:
        set_font(pdf, "Helvetica-Bold", 9.5, ACCENT)
        pdf.drawString(MAIN_X, y, period)
        set_font(pdf, "Helvetica-Bold", 10.5, INK)
        pdf.drawString(MAIN_X + 78, y, f"{role} - {company}")
        y -= 18
        y = draw_bullets(pdf, bullets, MAIN_X + 78, y, MAIN_W - 78)
        y -= 12

    y = section_title(pdf, "Selected work", MAIN_X, y)
    for name, detail in projects:
        set_font(pdf, "Helvetica-Bold", 10.5, INK)
        pdf.drawString(MAIN_X, y, name)
        y -= 14
        y = draw_wrapped(pdf, detail, MAIN_X, y, MAIN_W, size=9.2, leading=12.5, color=MUTED)
        y -= 10

    y = section_title(pdf, "Strengths", MAIN_X, y)
    strengths = [
        "Requirements-first thinking: demands before wishes.",
        "Structured problem solving, planning, and documentation.",
        "Comfortable switching between frontend, backend, and data-focused tasks.",
        "Fast learner with internship experience in production-oriented web environments.",
    ]
    draw_bullets(pdf, strengths, MAIN_X, y, MAIN_W)


def main():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    PUBLIC_COPY.parent.mkdir(parents=True, exist_ok=True)
    pdf = canvas.Canvas(str(OUTPUT), pagesize=A4)
    pdf.setTitle("Ardjun Debi-Tewarie CV")
    page_one(pdf)
    pdf.showPage()
    page_two(pdf)
    pdf.save()
    shutil.copyfile(OUTPUT, PUBLIC_COPY)
    print(OUTPUT)
    print(PUBLIC_COPY)


if __name__ == "__main__":
    main()
