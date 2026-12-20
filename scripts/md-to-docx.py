"""Convert a docs/*.md file to a styled DOCX (pandoc + python-docx). Usage: md-to-docx.py in.md out.docx"""
import subprocess, sys
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

src, out = sys.argv[1], sys.argv[2]
subprocess.run(['pandoc', src, '-o', out], check=True)
d = Document(out)
TEAL, INK = RGBColor(0x1D, 0x6F, 0x6B), RGBColor(0x0F, 0x1C, 0x24)
sec = d.sections[0]
sec.page_width, sec.page_height = Cm(21), Cm(29.7)
sec.left_margin = sec.right_margin = Cm(2); sec.top_margin = sec.bottom_margin = Cm(1.8)
for name in ['Normal', 'Body Text', 'First Paragraph', 'Compact']:
    st = next((x for x in d.styles if x.name and x.name.lower() == name.lower()), None)
    if st is not None:
        st.font.name = 'Liberation Sans'; st.font.size = Pt(10); st.font.color.rgb = INK
        rpr = st.element.get_or_add_rPr(); f = rpr.find(qn('w:rFonts'))
        if f is None: f = OxmlElement('w:rFonts'); rpr.append(f)
        for a in ('w:ascii', 'w:hAnsi', 'w:eastAsia', 'w:cs'): f.set(qn(a), 'Liberation Sans')
for name, size, color in [('Title', 20, RGBColor(0x7F, 0x5C, 0x22)), ('Subtitle', 10.5, RGBColor(0x5D, 0x69, 0x70)), ('Heading 1', 15, TEAL), ('Heading 2', 12, INK), ('Heading 3', 10.5, TEAL)]:
    st = next((x for x in d.styles if x.name and x.name.lower() == name.lower()), None)
    if st is not None:
        st.font.name = 'Liberation Sans'; st.font.size = Pt(size); st.font.color.rgb = color; st.font.bold = name != 'Subtitle'
        rpr = st.element.get_or_add_rPr(); f = rpr.find(qn('w:rFonts'))
        if f is None: f = OxmlElement('w:rFonts'); rpr.append(f)
        for a in ('w:ascii', 'w:hAnsi', 'w:eastAsia', 'w:cs'): f.set(qn(a), 'Liberation Sans')
        for a in ('w:asciiTheme', 'w:hAnsiTheme', 'w:eastAsiaTheme', 'w:cstheme'):
            if f.get(qn(a)) is not None: del f.attrib[qn(a)]

def borders(t):
    tblPr = t._tbl.tblPr
    b = OxmlElement('w:tblBorders')
    for e in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        x = OxmlElement(f'w:{e}'); x.set(qn('w:val'), 'single'); x.set(qn('w:sz'), '4'); x.set(qn('w:color'), 'B8C2C6'); b.append(x)
    tblPr.append(b)
    lay = OxmlElement('w:tblLayout'); lay.set(qn('w:type'), 'fixed'); tblPr.append(lay)

for t in d.tables:
    borders(t)
    n = len(t.columns); head = [c.text.strip() for c in t.rows[0].cells]
    if n == 3 and head[0] in ('No', 'No.'): w = [1.3, 9.6, 6.5]
    elif n == 2: w = [6.4, 11.0] if head[0] else [5, 12.4]
    elif n == 6: w = [4.4, 2.4, 3.2, 3.0, 2.2, 2.2]
    elif n == 4 and head[0] in ('No', 'No.'): w = [1.1, 6.4, 4.2, 5.7]
    elif n == 4 and head[0] == 'Question': w = [5.6, 3.9, 3.9, 4.0]
    elif n == 3: w = [3.6, 6.9, 6.9]
    elif n == 4: w = [4.4, 4.4, 4.3, 4.3]
    else: w = [17.4 / n] * n
    grid = t._tbl.tblGrid.findall(qn('w:gridCol'))
    for i, gc in enumerate(grid): gc.set(qn('w:w'), str(int(w[i] * 567)))
    for ri, row in enumerate(t.rows):
        for i, c in enumerate(row.cells):
            c.width = Cm(w[i])
            for p in c.paragraphs:
                for r in p.runs: r.font.size = Pt(9)
            if ri == 0 and head[0]:
                sh = OxmlElement('w:shd'); sh.set(qn('w:val'), 'clear'); sh.set(qn('w:fill'), '1D6F6B'); c._tc.get_or_add_tcPr().append(sh)
                for p in c.paragraphs:
                    for r in p.runs: r.font.color.rgb = RGBColor(255, 255, 255); r.bold = True
        if ri > 0 and head[-1] in ('Answer', 'Cevap', 'Supplier name', 'Operator 3'):
            tr = row._tr; trPr = tr.get_or_add_trPr(); h = OxmlElement('w:trHeight'); h.set(qn('w:val'), '560'); trPr.append(h)
d.save(out)
print('saved', out)
