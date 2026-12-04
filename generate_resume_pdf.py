# Generates a clean, ATS-friendly 1-page PDF resume for Santhosh Kumar R.
import sys


def create_resume_pdf(filename: str) -> None:
    content_stream = b"""BT
/F1 18 Tf
50 785 Td
(SANTHOSH KUMAR R.) Tj
/F1 10.5 Tf
0 -19 Td
(Aspiring AI & ML Engineer | Software Developer) Tj
/F2 9 Tf
0 -14 Td
(Rajalakshmi Institute of Technology, Chennai | rsanthoshkumar376@gmail.com) Tj
0 -12 Td
(LinkedIn: linkedin.com/in/santhosh-kumar-r-1892553b4 | Portfolio: rsanthoshkumar376-ux.github.io/portfolio) Tj
0 -12 Td
(GitHub: github.com/rsanthoshkumar376-ux  |  github.com/santhoshkumarr376) Tj

/F1 11 Tf
0 -22 Td
(CAREER OBJECTIVE) Tj
/F2 9 Tf
0 -14 Td
(To become a skilled AI and Machine Learning Engineer by developing practical software applications,) Tj
0 -12 Td
(exploring artificial intelligence, participating in hackathons and solving real-world problems.) Tj

/F1 11 Tf
0 -22 Td
(EDUCATION) Tj
/F1 9.5 Tf
0 -14 Td
(Rajalakshmi Institute of Technology \\(RIT\\), Chennai - Anna University) Tj
/F2 9 Tf
0 -12 Td
(B.E. Computer Science & Engineering \\(AI & ML\\) - 1st Year \\(2025 - Present\\)) Tj
0 -12 Td
(Higher Secondary \\(Class XII\\): 82% \\(2025, State Board of Tamil Nadu\\) | Class X: 77% \\(2022\\)) Tj
0 -12 Td
(Core Coursework: Data Structures & Algorithms, DBMS & SQL, OOP \\(Java/Python\\), Machine Learning, AI) Tj

/F1 11 Tf
0 -22 Td
(TECHNICAL SKILLS) Tj
/F2 9 Tf
0 -14 Td
(Programming: Python, Java, SQL) Tj
0 -12 Td
(Frontend: HTML5, CSS3, JavaScript \\(ES6+\\), React, Tailwind CSS) Tj
0 -12 Td
(Backend & Database: Node.js, MySQL) Tj
0 -12 Td
(AI Technologies: Google Gemini API, AI Integration, Prompt Engineering, Image Recognition Concepts) Tj
0 -12 Td
(Tools & Platforms: Visual Studio Code, Git, GitHub) Tj

/F1 11 Tf
0 -22 Td
(FEATURED PROJECTS) Tj
/F1 9.5 Tf
0 -14 Td
(1. MRS SOLAR - Solar Loan Management & Clean Energy Tracking Platform \\(Flagship\\)) Tj
/F2 9 Tf
0 -12 Td
(Multi-role web/mobile platform \\(Customer, Manager, Worker, Owner portals\\) with CRM, Solar Generation) Tj
0 -12 Td
(Tracking, Gemini AI Chatbot & TNEB Bill Integration. 100% Grid-Tied system without battery storage.) Tj
0 -12 Td
(Stack: React, TypeScript, Node.js, MySQL, Google Gemini API | Repo: github.com/rsanthoshkumar376-ux/mrs-solar) Tj

/F1 9.5 Tf
0 -16 Td
(2. AICTE Application Validation System - Institutional Compliance Prototype) Tj
/F2 9 Tf
0 -12 Td
(SIH compliance scrutiny system with document verification, anomaly detection, and evidence-linked audit trails.) Tj
0 -12 Td
(Live Demo: ai-verify-db.vercel.app | Repo: github.com/rsanthoshkumar376-ux/ai-verify-db) Tj

/F1 9.5 Tf
0 -16 Td
(3. Nourish Network - Real-Time Surplus Food Allocation Ecosystem) Tj
/F2 9 Tf
0 -12 Td
(Architectural design connecting farmers, restaurants, and verified NGOs to minimize perishable food waste.) Tj

/F1 11 Tf
0 -22 Td
(VERIFIED CERTIFICATIONS \\(13 INFOSYS SPRINGBOARD COURSES - MAY 2026\\)) Tj
/F2 8.8 Tf
0 -14 Td
(AI & GenAI: Artificial Intelligence, Intro to AI, Generative AI Unleashing, Generative Models for Developers,) Tj
0 -12 Td
(OpenAI GPT-3 for Developers, Prompt Engineering, Introduction to Deep Learning, Deep Learning for Developers) Tj
0 -12 Td
(Data & Automation: Introduction to Data Science, Intro to NLP, Computer Vision 101, Intro to RPA, Agile Scrum) Tj

/F1 11 Tf
0 -22 Td
(HACKATHONS & AVAILABILITY) Tj
/F2 9 Tf
0 -14 Td
(Hackathons: Smart India Hackathon \\(SIH\\) Participant; Designathon 2.0 Participant; RIT Technical Symposia.) Tj
0 -12 Td
(Availability: Fresher candidate immediately available for AI/ML & Full-Stack Internships.) Tj
ET"""

    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>",
        b"<< /Length " + str(len(content_stream)).encode("ascii") + b" >>\nstream\n" + content_stream + b"\nendstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    ]

    with open(filename, "wb") as f:
        f.write(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
        offsets = []
        for i, obj in enumerate(objects):
            offsets.append(f.tell())
            f.write(f"{i + 1} 0 obj\n".encode("ascii"))
            f.write(obj)
            f.write(b"\nendobj\n")

        xref_offset = f.tell()
        f.write(b"xref\n")
        f.write(f"0 {len(objects) + 1}\n".encode("ascii"))
        f.write(b"0000000000 65535 f \n")
        for offset in offsets:
            f.write(f"{offset:010d} 00000 n \n".encode("ascii"))

        f.write(b"trailer\n")
        f.write(f"<< /Size {len(objects) + 1} /Root 1 0 R >>\n".encode("ascii"))
        f.write(b"startxref\n")
        f.write(f"{xref_offset}\n".encode("ascii"))
        f.write(b"%%EOF\n")


if __name__ == "__main__":
    out_file = sys.argv[1] if len(sys.argv) > 1 else "resume.pdf"
    create_resume_pdf(out_file)
    print("Created updated resume PDF successfully at", out_file)
