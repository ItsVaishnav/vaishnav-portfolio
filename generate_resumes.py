import os
import shutil

class SinglePageResumeBuilder:
    def __init__(self, page_width=595.28, page_height=841.89): # A4 standard (595.28 x 841.89 pt)
        self.width = page_width
        self.height = page_height
        self.stream = []
        self.margin = 36 # 0.5 inch margins
        self.content_width = self.width - 2 * self.margin
        self.y = self.height - 36

    def escape_text(self, text):
        # Pure ASCII escaping for PDF standard fonts
        text = text.replace('\\', '\\\\').replace('(', '\\(').replace(')', '\\)')
        # Replace any potential Unicode dashes or bullets with clean ASCII equivalents
        text = text.replace('–', '-').replace('—', '-').replace('•', '-')
        text = text.replace('‘', "'").replace('’', "'").replace('“', '"').replace('”', '"')
        return text

    def draw_line(self, x1, y1, x2, y2, width=0.8, r=0.15, g=0.38, b=0.85):
        self.stream.append(f"{r:.3f} {g:.3f} {b:.3f} RG {width:.2f} w {x1:.2f} {y1:.2f} m {x2:.2f} {y2:.2f} l S\n")

    def draw_circle(self, cx, cy, radius=1.4, r=0.15, g=0.38, b=0.85):
        # Draw clean vector bullet circle using Bezier curves (completely immune to font encoding)
        k = 0.5522847498 * radius
        self.stream.append(
            f"{r:.3f} {g:.3f} {b:.3f} rg\n"
            f"{cx - radius:.2f} {cy:.2f} m\n"
            f"{cx - radius:.2f} {cy + k:.2f} {cx - k:.2f} {cy + radius:.2f} {cx:.2f} {cy + radius:.2f} c\n"
            f"{cx + k:.2f} {cy + radius:.2f} {cx + radius:.2f} {cy + k:.2f} {cx + radius:.2f} {cy:.2f} c\n"
            f"{cx + radius:.2f} {cy - k:.2f} {cx + k:.2f} {cy - radius:.2f} {cx:.2f} {cy - radius:.2f} c\n"
            f"{cx - k:.2f} {cy - radius:.2f} {cx - radius:.2f} {cy - k:.2f} {cx - radius:.2f} {cy:.2f} c\n"
            f"f\n"
        )

    def draw_text(self, text, x, y, font="F1", size=9, r=0.1, g=0.1, b=0.1):
        clean_text = self.escape_text(text)
        self.stream.append(
            f"BT\n/{font} {size:.2f} Tf\n{r:.3f} {g:.3f} {b:.3f} rg\n1 0 0 1 {x:.2f} {y:.2f} Tm\n({clean_text}) Tj\nET\n"
        )

    def draw_section_header(self, title):
        self.y -= 11.5
        self.draw_text(title.upper(), self.margin, self.y, font="F2", size=10.5, r=0.08, g=0.18, b=0.38)
        self.y -= 3.5
        self.draw_line(self.margin, self.y, self.margin + self.content_width, self.y, width=0.9, r=0.15, g=0.38, b=0.85)
        self.y -= 9.5

    def wrap_text(self, text, max_chars):
        words = text.split()
        lines = []
        cur_line = []
        cur_len = 0
        for w in words:
            if cur_len + len(w) + (1 if cur_line else 0) <= max_chars:
                cur_line.append(w)
                cur_len += len(w) + (1 if cur_line else 0)
            else:
                if cur_line:
                    lines.append(" ".join(cur_line))
                cur_line = [w]
                cur_len = len(w)
        if cur_line:
            lines.append(" ".join(cur_line))
        return lines

    def draw_paragraph(self, text, size=8.6, line_spacing=11.4, max_chars=108):
        lines = self.wrap_text(text, max_chars)
        for line in lines:
            self.draw_text(line, self.margin, self.y, font="F1", size=size, r=0.18, g=0.18, b=0.18)
            self.y -= line_spacing

    def draw_bullet(self, bold_prefix, text, size=8.5, line_spacing=11.2, max_chars=102):
        full_text = (bold_prefix + " " if bold_prefix else "") + text
        lines = self.wrap_text(full_text, max_chars)
        for i, line in enumerate(lines):
            if i == 0:
                # 1. Draw native vector bullet point at margin + 6 (never encodes as mojibake â€¢)
                self.draw_circle(self.margin + 6, self.y + 2.7, radius=1.45, r=0.15, g=0.38, b=0.85)
                
                # 2. Draw text cleanly indented at margin + 15
                if bold_prefix and line.startswith(bold_prefix):
                    prefix_part = bold_prefix
                    remainder = line[len(bold_prefix):]
                    self.draw_text(prefix_part, self.margin + 15, self.y, font="F2", size=size, r=0.08, g=0.12, b=0.2)
                    offset = len(prefix_part) * (size * 0.52)
                    self.draw_text(remainder, self.margin + 15 + offset, self.y, font="F1", size=size, r=0.18, g=0.18, b=0.18)
                else:
                    self.draw_text(line, self.margin + 15, self.y, font="F1", size=size, r=0.18, g=0.18, b=0.18)
            else:
                self.draw_text(line, self.margin + 15, self.y, font="F1", size=size, r=0.18, g=0.18, b=0.18)
            self.y -= line_spacing

    def draw_item_header(self, title, company_or_sub, location, dates):
        self.draw_text(title, self.margin, self.y, font="F2", size=9.3, r=0.08, g=0.15, b=0.3)
        offset1 = len(title) * 5.2 + 8
        if company_or_sub:
            self.draw_text(f"|   {company_or_sub}", self.margin + offset1, self.y, font="F3", size=9.0, r=0.22, g=0.35, b=0.55)
        
        right_str = f"{location}   |   {dates}" if location else dates
        offset2 = len(right_str) * 4.6
        self.draw_text(right_str, self.margin + self.content_width - offset2, self.y, font="F2", size=8.6, r=0.28, g=0.28, b=0.28)
        self.y -= 11.5

    def build_pdf(self, output_path):
        p_stream = "".join(self.stream)
        s_bytes = p_stream.encode('ascii') # Guaranteed 100% ASCII - zero mojibake

        objects = []
        def add_obj(content_bytes):
            objects.append(content_bytes)
            return len(objects)

        add_obj(b"<< /Type /Catalog /Pages 3 0 R >>")
        add_obj(b"<< /Type /Outlines /Count 0 >>")
        add_obj(b"<< /Type /Pages /Kids [4 0 R] /Count 1 >>")
        add_obj(
            f"<< /Type /Page /Parent 3 0 R\n"
            f"/MediaBox [0 0 {self.width:.2f} {self.height:.2f}]\n"
            f"/Contents 5 0 R\n"
            f"/Resources << /Font << /F1 6 0 R /F2 7 0 R /F3 8 0 R >> >>\n"
            f">>".encode('ascii')
        )
        add_obj(f"<< /Length {len(s_bytes)} >>\nstream\n{p_stream}\nendstream".encode('ascii'))
        add_obj(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
        add_obj(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")
        add_obj(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>")

        with open(output_path, "wb") as f:
            f.write(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
            offsets = []
            for i, obj in enumerate(objects):
                offsets.append(f.tell())
                f.write(f"{i+1} 0 obj\n".encode('ascii'))
                f.write(obj)
                f.write(b"\nendobj\n")
            xref_pos = f.tell()
            f.write(f"xref\n0 {len(objects)+1}\n0000000000 65535 f \n".encode('ascii'))
            for off in offsets:
                f.write(f"{off:010d} 00000 n \n".encode('ascii'))
            f.write(f"trailer\n<< /Size {len(objects)+1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode('ascii'))
        print(f"Generated clean ATS PDF: {output_path} (Remaining bottom margin: {self.y:.1f}pt)")

def generate_perfect_single_page_resume(role_title, summary_text, output_pdf):
    b = SinglePageResumeBuilder()

    # 1. Header (Centered / Left Aligned Modern Executive Layout)
    b.draw_text("VAISHNAV GHADGE", b.margin, b.y, font="F2", size=22, r=0.08, g=0.12, b=0.22)
    b.y -= 14
    b.draw_text(role_title.upper(), b.margin, b.y, font="F2", size=10.5, r=0.15, g=0.38, b=0.85)
    b.y -= 12

    contact_line = "Pune, Maharashtra, India   |   +91 7218329602   |   vaishnavghadge99@gmail.com"
    b.draw_text(contact_line, b.margin, b.y, font="F1", size=8.7, r=0.32, g=0.32, b=0.32)
    b.y -= 11

    links_line = "LinkedIn: linkedin.com/in/vaishnav-ghadge   |   Portfolio: vaishnav-portfolio-tau.vercel.app"
    b.draw_text(links_line, b.margin, b.y, font="F1", size=8.7, r=0.15, g=0.38, b=0.85)
    b.y -= 6
    b.draw_line(b.margin, b.y, b.margin + b.content_width, b.y, width=1.1, r=0.15, g=0.38, b=0.85)
    b.y -= 4

    # 2. Professional Summary
    b.draw_section_header("Professional Summary")
    b.draw_paragraph(summary_text, size=8.5, line_spacing=11.2, max_chars=108)

    # 3. Technical Skills
    b.draw_section_header("Technical Skills")
    skills = [
        ("Frontend:", "React.js, React Native, Vite, JavaScript, HTML5, CSS3, Bootstrap, Tailwind CSS"),
        ("Backend:", "Java, Spring Boot, Node.js, Express.js, JSP, RESTful APIs"),
        ("Databases:", "PostgreSQL, MongoDB, MySQL, Oracle SQL"),
        ("Languages:", "Java, JavaScript, Python, C, C++"),
        ("Tools & Platforms:", "Git, GitHub, Postman, Maven, npm"),
        ("Core Competencies:", "Full Stack Development, API Integration, Database Design, Authentication, RBAC, Responsive UI")
    ]
    for cat, items in skills:
        b.draw_bullet(cat, items, size=8.4, line_spacing=11.2)

    # 4. Professional Experience
    b.draw_section_header("Professional Experience")
    
    # Krutikalpa Solutions
    b.draw_item_header("Software Developer", "Krutikalpa Solutions (Formerly SPW Healthcare)", "Pune, India", "Nov 2025 - Present")
    b.draw_bullet("", "Develop and maintain full-stack web and mobile applications using React.js, React Native, Java, Spring Boot, Node.js, and Express.js.", size=8.3, line_spacing=11.0)
    b.draw_bullet("", "Design and integrate RESTful APIs, backend services, and database operations using PostgreSQL and other relational databases.", size=8.3, line_spacing=11.0)
    b.draw_bullet("", "Develop responsive user interfaces and implement multi-role application workflows to optimize business processes.", size=8.3, line_spacing=11.0)
    b.draw_bullet("", "Implement secure authentication, authorization, role-based access control (RBAC), and protected API workflows.", size=8.3, line_spacing=11.0)
    b.draw_bullet("", "Collaborate with cross-functional development teams on debugging, testing, integration, and continuous deployment.", size=8.3, line_spacing=11.0)
    b.y -= 3

    # Velopace Tech
    b.draw_item_header("Software Development Intern", "Velopace Tech", "Pune, India", "May 2025 - Nov 2025")
    b.draw_bullet("", "Contributed to 'Delta School ERP' platform development using the MERN stack (MongoDB, Express.js, React.js, and Node.js).", size=8.3, line_spacing=11.0)
    b.draw_bullet("", "Developed reusable React components, backend controllers, and database query integrations.", size=8.3, line_spacing=11.0)
    b.draw_bullet("", "Worked on user authorization, role-based access control (RBAC), and application feature workflows.", size=8.3, line_spacing=11.0)
    b.y -= 3

    # Freelance
    b.draw_item_header("Freelance Full Stack Developer", "Independent Client Projects", "Pune, India", "2024 - Present")
    b.draw_bullet("", "Developed customized software solutions covering end-to-end frontend, backend, database integration, testing, and deployment.", size=8.3, line_spacing=11.0)
    b.y -= 3

    # 5. Key Projects
    b.draw_section_header("Key Projects")
    b.draw_item_header("CampusOS", "AI-Integrated Campus ERP Platform", "", "React, Spring Boot, PostgreSQL")
    b.draw_bullet("", "Enterprise ERP platform automating academic and administrative operations with AI-assisted question paper generation and RBAC.", size=8.3, line_spacing=11.0)
    b.y -= 2

    b.draw_item_header("Mejwani", "Food Business Management Platform", "", "React, Node.js, Express, MongoDB")
    b.draw_bullet("", "Digital management platform for food operations, covering menu catalogs, customer order tracking, and transaction workflows.", size=8.3, line_spacing=11.0)
    b.y -= 3

    # 6. Education
    b.draw_section_header("Education")
    b.draw_item_header("Master of Computer Applications (MCA)", "Savitribai Phule Pune University (Zeal Education Society)", "CGPA: 8.50", "2024 - 2026")
    b.draw_item_header("Bachelor of Computer Applications (BCA)", "Shivaji University", "82.36% (Distinction)", "2021 - 2024")
    b.draw_item_header("Higher Secondary Certificate (HSC - 12th)", "Maharashtra State Board", "90.50%", "2019 - 2021")
    b.y -= 3

    # 7. Awards & Achievements
    b.draw_section_header("Awards & Achievements")
    b.draw_bullet("1st Prize: Coding Competition", "BDC College, Patan (2024) and DG College, Satara (2023).", size=8.3, line_spacing=11.0)
    b.draw_bullet("Runner-up: Technical Competitions", "KBP College, YC College, and Yashodha Technical Campus (2023 - 2024).", size=8.3, line_spacing=11.0)

    b.build_pdf(output_pdf)

if __name__ == "__main__":
    fs_summary = (
        "Full Stack Developer with 1+ year of professional experience and 6 months of internship experience in developing web and mobile applications. "
        "Skilled in Java, Spring Boot, Node.js, Express.js, React.js, React Native, and database management. Experienced in developing RESTful APIs, "
        "responsive user interfaces, database integrations, authentication, role-based access control (RBAC), and scalable software applications."
    )
    generate_perfect_single_page_resume("Full Stack Developer", fs_summary, "public/Vaishnav_Ghadge_FullStack_Resume.pdf")
    shutil.copy("public/Vaishnav_Ghadge_FullStack_Resume.pdf", "public/Vaishnav_Ghadge_Resume.pdf")
    shutil.copy("public/Vaishnav_Ghadge_FullStack_Resume.pdf", "public/resume.pdf")

    se_summary = (
        "Software Engineer with 1+ year of professional experience and 6 months of internship experience in designing, developing, and maintaining "
        "software applications. Strong foundation in Java, JavaScript, object-oriented programming, backend development, database management, "
        "and RESTful API development. Experienced in building backend services, implementing application security, integrating databases, "
        "and developing scalable web and mobile solutions using modern software development technologies."
    )
    generate_perfect_single_page_resume("Software Engineer", se_summary, "public/Vaishnav_Ghadge_SoftwareEngineer_Resume.pdf")
