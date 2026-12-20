import json, re, sys
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_COLOR_INDEX, WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

data = json.load(open(sys.argv[1]))
out = sys.argv[2]
EN, ZH, SUM = data['c']['en'], data['c']['zh'], data['s']

INK = RGBColor(0x0F, 0x1C, 0x24); TEAL = RGBColor(0x1D, 0x6F, 0x6B); GOLD = RGBColor(0x7F, 0x5C, 0x22); GREY = RGBColor(0x5D, 0x69, 0x70); RED = RGBColor(0xB3, 0x26, 0x1E)

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21), Cm(29.7)
for m in ('left_margin', 'right_margin'): setattr(sec, m, Cm(2))
sec.top_margin = sec.bottom_margin = Cm(1.8)
st = doc.styles['Normal']; st.font.name = 'Liberation Sans'; st.font.size = Pt(10); st.font.color.rgb = INK
st.element.rPr.rFonts.set(qn('w:eastAsia'), 'WenQuanYi Zen Hei')
hp = sec.header.paragraphs[0]; hp.text = 'WELLXPLORE  •  CANCELLATION & REFUND POLICY  •  DRAFT FOR INTERNAL REVIEW, NOT PUBLISHED'
hp.runs[0].font.size = Pt(7.5); hp.runs[0].font.color.rgb = GREY

def shade(cell, hexcolor):
    tcPr = cell._tc.get_or_add_tcPr(); sh = OxmlElement('w:shd')
    sh.set(qn('w:val'), 'clear'); sh.set(qn('w:color'), 'auto'); sh.set(qn('w:fill'), hexcolor); tcPr.append(sh)

def runs(par, text, size=None, bold=False, color=None):
    """Write text, highlighting every [bracketed] proposal in yellow bold."""
    for part in re.split(r'(\[[^\]]+\])', text):
        if not part: continue
        r = par.add_run(part)
        if size: r.font.size = Pt(size)
        r.bold = bold
        if color: r.font.color.rgb = color
        if part.startswith('['):
            r.bold = True; r.font.highlight_color = WD_COLOR_INDEX.YELLOW
    return par

def p(text='', size=10, bold=False, color=None, after=6, align=None, italic=False):
    par = doc.add_paragraph(); par.paragraph_format.space_after = Pt(after)
    if align: par.alignment = align
    runs(par, text, size, bold, color)
    if italic:
        for r in par.runs: r.italic = True
    return par

def h(text, level=1):
    size = {1: 15, 2: 12, 3: 10.5}[level]
    par = p(text, size=size, bold=True, color=TEAL if level == 1 else INK, after=6)
    par.paragraph_format.space_before = Pt(14 if level == 1 else 8)
    par.paragraph_format.keep_with_next = True
    return par

def bullet(text, size=10):
    par = doc.add_paragraph(style='List Bullet'); par.paragraph_format.space_after = Pt(3)
    runs(par, text, size)
    return par

def table(headers, rows, widths, size=8.5, head_fill='1D6F6B'):
    t = doc.add_table(rows=1, cols=len(headers)); t.style = 'Table Grid'; t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, txt in enumerate(headers):
        c = t.rows[0].cells[i]; c.text = ''; shade(c, head_fill)
        r = c.paragraphs[0].add_run(txt); r.bold = True; r.font.size = Pt(size); r.font.color.rgb = RGBColor(255, 255, 255)
    for row in rows:
        cells = t.add_row().cells
        for i, txt in enumerate(row):
            cells[i].text = ''
            runs(cells[i].paragraphs[0], txt, size)
    t.autofit = False
    tblPr = t._tbl.tblPr; lay = OxmlElement('w:tblLayout'); lay.set(qn('w:type'), 'fixed'); tblPr.append(lay)
    for i, gc in enumerate(t._tbl.tblGrid.findall(qn('w:gridCol'))): gc.set(qn('w:w'), str(int(widths[i] * 567)))
    for row in t.rows:
        for i, w in enumerate(widths): row.cells[i].width = Cm(w)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)
    return t

# ---------------------------------------------------------------- Cover
p('WellXplore', size=22, bold=True, color=GOLD, after=0)
p('Cancellation & Refund Policy', size=18, bold=True, after=2)
p('Complete draft for management and supplier review  •  Version 0.1  •  20 December 2026', size=10, color=GREY, after=10)
box = doc.add_table(rows=1, cols=1); box.style = 'Table Grid'; c = box.rows[0].cells[0]; shade(c, 'F6E4DC'); c.text = ''
runs(c.paragraphs[0], 'STATUS: NOT APPROVED, NOT PUBLISHED. ', 9.5, True, RED)
runs(c.paragraphs[0], 'Nothing in this document is visible on the website. Every value in [yellow brackets] is a proposal that must be checked against WellXplore’s commercial policy and each supplier agreement before approval.', 9.5)
doc.add_paragraph()

h('1. How this document works')
bullet('Section 2 lists every decision to make, with the proposed value, the commercial implication and which supplier terms to check. Write your decision in the last column.')
bullet('Section 3 lists refund promises that are ALREADY live on the website and need verification with suppliers. They are flagged in the code (search “VERIFY-”) and have not been changed.')
bullet('Section 4 lists topics the draft does not cover yet. Decide whether each should be added.')
bullet('Sections 5 and 6 are the complete policy text in English and Simplified Chinese, exactly as it would be published, including the one-line summaries for product pages.')
bullet('What happens on approval: one setting publishes the policy page in both languages, adds it to the footer and shows the matching one-line summary on every tour, experience and transfer page. Until then, product pages say only: “Cancellation conditions depend on the service and your travel dates. They are written in your personal offer, so you can read them before you confirm anything.” This matches the current Terms & Conditions.')
p('Note: this draft is a business proposal, not legal advice. Have the final text reviewed by a lawyer (Turkish Package Tour Contracts Regulation; EU Package Travel Directive 2015/2302 if you sell packages to EU residents).', size=9, color=GREY, italic=True)

# ---------------------------------------------------------------- Decision sheet
h('2. Decision sheet')
D = [
 ('D1', '§1 Day tours & experiences: free cancellation deadline', '[24 hours] before start; later = 100% charged',
  '24 hours is the common market standard for day tours and the easiest for guests to accept. Risk: if a partner (guide, vehicle, restaurant) charges you for cancellations inside 48 h, you carry that cost between 48 h and 24 h.',
  'Cappadocia partner guides (Red/Green tours), drivers, restaurants, museum tickets bought in advance'),
 ('D2', '§2 Private tours: deadline and late fee', '[48 hours]; later = [100%]',
  'Protects a guide and vehicle reserved only for one party. Pre-bought tickets (e.g. Topkapı, Hagia Sophia upper gallery) may be non-refundable even before 48 h. Option: “free up to 48 h, minus non-refundable tickets”.',
  'Partner guides, vehicle suppliers, ticket purchases'),
 ('D3', '§3 Multi-day: deposit-only window', 'More than [30 days] before departure: loss of the deposit only',
  'The DEPOSIT AMOUNT IS NOT DEFINED anywhere yet (Terms say “agreed deposit”). Decide the % or fixed amount and when it is due. The deposit must cover your costs that are already non-refundable 30+ days out (e.g. domestic flights, peak-season hotel deposits).',
  'Hotels (deposit and release dates), domestic airlines, Cappadocia balloon pre-payments'),
 ('D4', '§3 Multi-day: 30–15 days', '[50%] of total price',
  'Must be at least what hotels and suppliers charge you at that stage, otherwise you lose money on each late cancellation.', 'Hotel cancellation schedules, peak-season rules'),
 ('D5', '§3 Multi-day: 14–7 days', '[75%]', 'Same check as D4.', 'Hotels, transport, guides'),
 ('D6', '§3 Multi-day: under 7 days or no-show', '[100%]', 'Standard. Consider whether unused services that suppliers do refund to you should be passed on.', 'All suppliers'),
 ('D7', '§4 Balloon: flight cancelled by weather / authority', '[Outcome to be confirmed: refund, or new date if still in Cappadocia]',
  'The website currently promises a FULL REFUND (see Section 3). Only keep that if every balloon supplier refunds you in full, quickly and in the same currency. If a supplier only offers a new date, the website text must change.',
  'Each balloon company: weather-cancellation terms, refund timing and currency, re-flight rules'),
 ('D8', 'Balloon: cancelled by the GUEST', 'Not in the draft yet: currently falls under §1 (24 h)',
  'Balloon companies often charge 100% for guest cancellations inside 24–72 h. If their deadline is longer than 24 h, the balloon needs its own deadline, or you carry the gap.',
  'Balloon companies: guest-cancellation deadline'),
 ('D9', '§5 Supplier cancels a service', 'Alternative offered; [refund of unused service per supplier’s conditions]',
  'Passing on only what the supplier refunds keeps your risk low but can upset guests. Alternative: commit to refunding the unused service in full (higher cost, stronger trust).',
  'All suppliers'),
 ('D10', '§6 Date changes', 'Free up to [7 days] before departure, price differences at cost',
  'Generous and attractive. Risk: repeated changes and hotel rebooking fees. Option: “one free change”.',
  'Hotels, airlines (change fees)'),
 ('D11', '§8 Refund timing', 'Within [14 days], original payment method; third-party fees not refunded',
  '14 days matches EU package-travel rules; confirm with your lawyer for Turkish rules. Decide who pays currency-conversion differences (USD/EUR/TRY).',
  'Bank / card processor timing and fees'),
 ('D12', 'Transfers (summary line)', 'Free up to [24 hours] before pick-up',
  'Market standard. Check that your transfer partners do not charge you inside 24 h, especially for airport pick-ups at night.',
  'Transfer / vehicle partners'),
 ('D13', '§9 Non-refundable items', 'Marked in the offer before confirmation',
  'An operational commitment: every offer template must show which items are non-refundable.', 'Internal offer template'),
 ('D14', '§10 Exceptional circumstances', 'No automatic refund rule; “fairest solution”',
  'Flexible for WellXplore but vague for guests. For packages sold to EU residents, the law may give a right to cancel without a fee when extraordinary circumstances occur at the destination. Lawyer to confirm.',
  'Legal review'),
]
table(['No.', 'Clause', 'Proposed', 'Commercial implication', 'Check with', 'Your decision'],
      [list(d) + [''] for d in D], [1.0, 2.6, 3.0, 5.2, 2.8, 2.4])

# ---------------------------------------------------------------- Live statements
h('3. Refund statements already live on the website (to verify)')
p('These statements were on the website before this review. As instructed, their wording has NOT been changed and no new promises were added. Each one is flagged in the code with “VERIFY-BALLOON-REFUND” or “VERIFY-PROMISE” (run: npm run list:verify).', after=6)
L = [
 ('“Flights depend on the weather and are confirmed the evening before. Cancelled flights are fully refunded.”',
  'Experiences: Cappadocia hot air balloon; Comfort balloon flight; Private balloon flight; Pamukkale balloon flight', 'EN + ZH (航班取消将全额退款)'),
 ('“Balloon flights depend on weather…; if cancelled, you receive a full refund.”',
  '18 tours with a balloon option, incl. Cappadocia 2- and 3-day tours from Istanbul (private and small group), Cappadocia Escape 3 days, Istanbul & Cappadocia 4/6 days, Istanbul–Ephesus–Cappadocia 5 days, Cappadocia–Ephesus(–Pamukkale) 3/4 days, Erciyes ski 3 days, Grand Türkiye 11 days, D400 8- and 12-day tours, Pamukkale balloon & Hierapolis', 'EN + ZH'),
 ('“If the balloons cannot fly, you receive a full refund for the flight and the day tour runs as normal.”', 'Tour: Cappadocia balloon & Red Tour in one day', 'EN + ZH'),
 ('“Flights are confirmed the evening before, and cancelled flights are fully refunded.” and FAQ “You get a full refund, or we move you to the next morning if you are still here.”', 'Destination page: Cappadocia (tips and FAQ)', 'EN + ZH'),
 ('“Balloons fly only in good weather; on no-fly days we refund or rebook.”', 'Experience: Cappadocia balloon watching', 'EN + ZH'),
 ('“In rain we move the shoot to another day at no cost.”', 'Tour: Istanbul photo tour (not balloon; free rescheduling promise)', 'EN + ZH'),
]
table(['Statement (as published)', 'Where', 'Languages'], [list(x) for x in L], [6.2, 8.4, 2.8])
p('Once suppliers confirm, I will either keep these exactly as they are or rewrite them to match the approved policy, in both languages, in one change.', size=9, color=GREY)

# ---------------------------------------------------------------- Not covered
h('4. Topics not covered by the draft yet')
for x in [
 'Deposit: amount (% or fixed), when it is due, and when the balance is due (Terms currently say “stated in your confirmation”).',
 'Payment and refund currency, and who bears exchange-rate differences.',
 'Unused services: a guest skips a meal, museum or night. Proposed standard: no refund unless the supplier refunds you.',
 'Changes made by WellXplore: order of visits, replacement guide (your About page already says a licensed partner guide may lead in busy weeks), similar-standard hotel.',
 'Minimum participants for small-group departures: when you cancel a departure that is not full enough, and what the guest gets.',
 'Children and infants: any different conditions.',
 'Travel insurance: recommended (Terms already say “strongly recommend”), or required for multi-day tours?',
 'Complaints: how and within what time guests should report a problem during or after the trip.',
 'Chinese market: whether the same deadlines apply to groups booked through Chinese agencies (usually handled in B2B contracts, not this policy).',
]: bullet(x)

# ---------------------------------------------------------------- Full text
def policy(d, summary_lang, title):
    h(title)
    p(d['title'], size=13, bold=True, after=4)
    p(d['intro'], after=8)
    for s in d['sections']:
        h(s['h'], 3)
        for x in s.get('p', []) or []: p(x, after=4)
        for x in s.get('list', []) or []: bullet(x)
    h('One-line summaries shown on product pages' if summary_lang == 'en' else '产品页面显示的一句话摘要', 3)
    names = {'en': {'standard': 'Day tours & experiences', 'private': 'Private tours', 'multiDay': 'Multi-day tours', 'balloon': 'Balloon flights', 'transfer': 'Transfers'},
             'zh': {'standard': '一日游与体验', 'private': '私人团', 'multiDay': '多日游', 'balloon': '热气球', 'transfer': '接送'}}[summary_lang]
    table(['Page type' if summary_lang == 'en' else '页面类型', 'Text' if summary_lang == 'en' else '文字'], [[names[k], SUM[k][summary_lang]] for k in SUM], [4, 13.4])

doc.add_page_break()
policy(EN, 'en', '5. Complete draft text: English')
doc.add_page_break()
policy(ZH, 'zh', '6. Complete draft text: Simplified Chinese')

# ---------------------------------------------------------------- Approval
h('7. Approval record')
table(['Check', 'Done by', 'Date', 'Notes'], [
 ['Balloon suppliers: weather and guest cancellation terms', '', '', ''],
 ['Cappadocia partner guides / day-tour operators', '', '', ''],
 ['Hotels: deposits and cancellation schedules', '', '', ''],
 ['Transport and transfer partners', '', '', ''],
 ['Deposit amount and payment terms decided', '', '', ''],
 ['Legal review', '', '', ''],
 ['Final approval to publish (EN + ZH)', '', '', ''],
], [7.2, 3.4, 2.4, 4.4], head_fill='7F5C22')

doc.save(out)
print('saved', out)
