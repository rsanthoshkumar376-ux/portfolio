import zipfile
from xml.sax.saxutils import escape
import sys


def make_docx(out_path: str) -> None:
    paragraphs = [
        ("SANTHOSH KUMAR R.", True, 28),
        ("Aspiring AI & ML Engineer | Software Developer", True, 22),
        ("Rajalakshmi Institute of Technology (RIT), Chennai | rsanthoshkumar376@gmail.com", False, 18),
        ("LinkedIn: linkedin.com/in/santhosh-kumar-r-1892553b4 | Portfolio: rsanthoshkumar376-ux.github.io/portfolio", False, 18),
        ("GitHub: github.com/rsanthoshkumar376-ux | github.com/santhoshkumarr376", False, 18),
        ("", False, 18),
        ("CAREER OBJECTIVE", True, 22),
        ("To become a skilled AI and Machine Learning Engineer by developing practical software applications, exploring artificial intelligence, participating in hackathons and solving real-world problems through technology.", False, 19),
        ("", False, 18),
        ("EDUCATION", True, 22),
        ("Rajalakshmi Institute of Technology (RIT), Chennai — B.Tech / B.E. in Artificial Intelligence and Machine Learning (AIML)", True, 19),
        ("Core Coursework: Data Structures & Algorithms, DBMS & SQL, OOP (Java/Python), Machine Learning, Artificial Intelligence", False, 19),
        ("", False, 18),
        ("TECHNICAL SKILLS", True, 22),
        ("Programming: Python, Java, SQL", False, 19),
        ("Frontend: HTML5, CSS3, JavaScript (ES6+), React, Tailwind CSS", False, 19),
        ("Backend & Database: Node.js, MySQL", False, 19),
        ("AI Technologies: Google Gemini API, AI Integration, Prompt Engineering, Image Recognition Concepts", False, 19),
        ("Tools & Platforms: Visual Studio Code, Git, GitHub", False, 19),
        ("", False, 18),
        ("FEATURED PROJECTS", True, 22),
        ("1. MRS SOLAR — Solar Loan Management & Clean Energy Tracking Platform (Flagship)", True, 19),
        ("Multi-role web/mobile platform (Customer, Manager, Worker, Owner portals) with CRM, Solar Generation Tracking, Gemini AI Chatbot & TNEB Bill Integration. 100% Grid-Tied system exporting directly to the TNEB EB grid without battery storage.", False, 19),
        ("Tech: React, TypeScript, Node.js, MySQL, Google Gemini API | Repo: github.com/rsanthoshkumar376-ux/mrs-solar", False, 18),
        ("2. AICTE Application Validation System — Institutional Compliance Prototype", True, 19),
        ("SIH compliance scrutiny system with document verification, anomaly detection, and evidence-linked audit trails.", False, 19),
        ("Live Demo: ai-verify-db.vercel.app | Repo: github.com/rsanthoshkumar376-ux/ai-verify-db", False, 18),
        ("3. Nourish Network — Real-Time Surplus Food Allocation Ecosystem", True, 19),
        ("Architectural design connecting farmers, restaurants, and verified NGOs to minimize perishable food waste.", False, 19),
        ("", False, 18),
        ("VERIFIED CERTIFICATIONS (13 INFOSYS SPRINGBOARD COURSES — MAY 2026)", True, 22),
        ("AI & GenAI: Artificial Intelligence, Intro to AI, Generative AI Unleashing, Generative Models for Developers, OpenAI GPT-3 for Developers, Prompt Engineering, Introduction to Deep Learning, Deep Learning for Developers", False, 18),
        ("Data & Automation: Introduction to Data Science, Intro to NLP, Computer Vision 101, Intro to RPA, Agile Scrum in Practice", False, 18),
        ("", False, 18),
        ("HACKATHONS & AVAILABILITY", True, 22),
        ("Hackathons: Smart India Hackathon (SIH) Participant; Designathon 2.0 Participant; RIT Technical Symposia.", False, 19),
        ("Availability: Fresher candidate immediately available for AI/ML & Full-Stack Internships.", False, 19),
    ]

    p_xml = []
    for text, bold, size_half_pts in paragraphs:
        b_tag = "<w:b/>" if bold else ""
        sz_tag = f'<w:sz w:val="{size_half_pts}"/><w:szCs w:val="{size_half_pts}"/>'
        p_xml.append(
            f'<w:p><w:r><w:rPr>{b_tag}{sz_tag}</w:rPr>'
            f'<w:t xml:space="preserve">{escape(text)}</w:t></w:r></w:p>'
        )

    document_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
        f'<w:body>{"".join(p_xml)}<w:sectPr/></w:body></w:document>'
    )

    content_types = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        '<Default Extension="xml" ContentType="application/xml"/>'
        '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
        '</Types>'
    )

    rels = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
        '</Relationships>'
    )

    with zipfile.ZipFile(out_path, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", content_types)
        zf.writestr("_rels/.rels", rels)
        zf.writestr("word/document.xml", document_xml)
    print("Created Word resume successfully at", out_path)


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "resume.docx"
    make_docx(out)
