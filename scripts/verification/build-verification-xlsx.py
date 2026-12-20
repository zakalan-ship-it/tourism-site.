import json, re, sys, datetime
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
from openpyxl.utils import get_column_letter
from openpyxl.comments import Comment

d = json.load(open(sys.argv[1])); out = sys.argv[2]
T, A, V, TR = d['T'], d['A'], d['V'], d['TR']
BASE = 'https://zakalan-ship-it.github.io/tourism-site./en/'
FONT = 'Arial'
HEAD = PatternFill('solid', fgColor='1D6F6B'); INPUT = PatternFill('solid', fgColor='FFF2CC'); FORMULA = PatternFill('solid', fgColor='EAF3F2')
P1F = PatternFill('solid', fgColor='F8D7D3'); P2F = PatternFill('solid', fgColor='FCE9C8'); P3F = PatternFill('solid', fgColor='E9EEF0')
thin = Side(style='thin', color='C9D1D4'); BORDER = Border(top=thin, bottom=thin, left=thin, right=thin)
WRAP = Alignment(wrap_text=True, vertical='top')

core = set()
sec = None
for l in open(__import__('os').path.join(__import__('os').path.dirname(__file__), '../../src/data/tours.ts')).read().split('\n'):
    if '// ---- Core Istanbul' in l: sec = 'core'
    elif '// ---- Cappadocia day' in l: sec = 'cap'
    m = re.search(r"slug: '([^']+)'", l)
    if m and sec == 'core': core.add(m.group(1))

FILE_NOTE = {
    'tours.ts': 'File note: Istanbul guide-only days are WellXplore rates ($250/day for up to 6, 2 days $480); car with driver +$200. Other tours are PLACEHOLDERS (2026 market benchmarks).',
    'tours-istanbul.ts': 'File note: guide days follow WellXplore rates where they exist (guide $250/day, car with driver about $200); everything else is a PLACEHOLDER (2026 market benchmarks).',
    'tours-cappadocia.ts': 'File note: PRICES ARE PLACEHOLDERS based on 2026 market benchmarks.',
    'tours-d400.ts': 'File note: PRICES ARE PLACEHOLDERS for the whole car (up to 6), unless the tour says per person.',
    'tours-kusadasi.ts': 'File note: PRICES ARE PLACEHOLDERS for the whole private party (up to 6).',
    'tours-pamukkale-antalya.ts': 'File note: PRICES ARE PLACEHOLDERS based on 2026 market rates; private tours for the whole party (up to 6).',
    'tours-photo.ts': 'File note: run with partner photographers; PRICES ARE PLACEHOLDERS for the whole party (up to 4 people in the photos).',
    'activities.ts': 'File note: PRICES ARE PLACEHOLDERS — replace with your real rates.',
    'activities-cappadocia.ts': "File note: PRICES ARE PLACEHOLDERS — replace with your partners' rates.",
    'activities-pamukkale-antalya.ts': "File note: PRICES ARE PLACEHOLDERS — replace with your partners' rates.",
}

def money(n): return f'${n:,.0f}'
WD = ['Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays', 'Sundays']
def dfmt(s): return datetime.date.fromisoformat(s).strftime('%-d %B %Y')
def dep_text(dep):
    if not dep: return 'On request'
    days = dep.get('weekdays')
    wd = ('Departs every ' + (', '.join(WD[i - 1] for i in days[:-1]) + ' and ' + WD[days[-1] - 1] if len(days) > 1 else WD[days[0] - 1]) + '.') if days else 'Departs daily.'
    return f"Guaranteed departures from {dfmt(dep['from'])} to {dfmt(dep['to'])}. {wd}"

def components(texts, extra=''):
    texts = [x for x in texts if not x.lower().startswith(('advice on buying', 'recommendations for local'))]
    s = ' | '.join(texts).lower() + ' ' + extra.lower()
    c = []
    for key, label in [('domestic flights', 'Domestic flights'), ('flight to', 'Domestic flights'), ('accommodation', 'Hotels'), ('cave hotel', 'Hotels'), ('night in', 'Hotels'), ('balloon', 'Balloon operator'), ('cruise', 'Boat / cruise'), ('boat', 'Boat / cruise'), ('yacht', 'Boat / cruise'),
                       ('entrance', 'Entrance tickets'), ('ticket', 'Entrance tickets'), ('photographer', 'Photographer'), ('lunch', 'Restaurant meals'), ('dinner', 'Restaurant meals'), ('meal', 'Restaurant meals'),
                       ('jeep', 'Activity operator'), ('atv', 'Activity operator'), ('horse', 'Activity operator'), ('hammam', 'Activity operator'), ('paraglid', 'Activity operator'), ('rafting', 'Activity operator'), ('workshop', 'Activity operator'),
                       ('vehicle', 'Vehicle / driver'), ('car with driver', 'Vehicle / driver'), ('transfer', 'Vehicle / driver'), ('pickup', 'Vehicle / driver'), ('partner guide', 'Partner guide'), ('partner driver', 'Partner driver'), ('insurance', 'Activity insurance')]:
        if key in s and label not in c: c.append(label)
    return c

def write_sheet(ws, headers, rows, widths, input_cols=(), formula_cols=(), freeze='C2', notes=None):
    ws.append(headers)
    for i, h in enumerate(headers, 1):
        c = ws.cell(1, i); c.font = Font(name=FONT, bold=True, color='FFFFFF', size=9); c.fill = HEAD; c.alignment = Alignment(wrap_text=True, vertical='center'); c.border = BORDER
        if notes and h in notes: c.comment = Comment(notes[h], 'WellXplore')
    for r in rows: ws.append(r)
    for row in ws.iter_rows(min_row=2, max_row=ws.max_row):
        for c in row:
            c.font = Font(name=FONT, size=9); c.alignment = WRAP; c.border = BORDER
            if c.column in input_cols: c.fill = INPUT
            if c.column in formula_cols: c.fill = FORMULA
    for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
    ws.row_dimensions[1].height = 42
    ws.freeze_panes = freeze
    ws.auto_filter.ref = f'A1:{get_column_letter(len(headers))}{ws.max_row}'

def priority_fill(ws, col='A'):
    rng = f'{col}2:{col}{ws.max_row}'
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'LEFT(${col}2,2)="P1"'], fill=P1F))
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'LEFT(${col}2,2)="P2"'], fill=P2F))
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'LEFT(${col}2,2)="P3"'], fill=P3F))

def dv_list(ws, items, ref):
    dv = DataValidation(type='list', formula1='"' + ','.join(items) + '"', allow_blank=True); ws.add_data_validation(dv); dv.add(ref)

STATUS = ['Confirmed', 'Estimated', 'Supplier-dependent', 'Custom quotation']
UNITS = ['per person', 'per group', 'per vehicle', 'per boat']
wb = Workbook()

# ------------------------------------------------------------------ Read me
rm = wb.active; rm.title = 'Read me'
rm.column_dimensions['A'].width = 30; rm.column_dimensions['B'].width = 110
lines = [
    ('WellXplore price & claims verification', None),
    ('Prepared', 'December 2026, from the live development site data (src/data). Nothing on the website has been changed.'),
    ('Purpose', 'The WellXplore commercial source of truth. Confirm or correct every price, group capacity, departure statement and commercial claim that customers can see today. No price on the website has been confirmed by you yet: all are marked "Yes – unconfirmed" until you mark them Confirmed.'),
    ('', ''),
    ('How to fill in', None),
    ('Yellow cells', 'Your input. Use the drop-down lists where offered. Leave blank if unknown.'),
    ('Light green cells', 'Calculated automatically from your input (do not type in them).'),
    ('White cells', 'What the website shows today (read-only reference).'),
    ('Priority', 'P1 = review first (featured on the homepage, discounted offer, or a WellXplore rate to re-confirm); P2 = high-value or supplier-dependent; P3 = the rest.'),
    ('', ''),
    ('Status definitions (your column)', None),
    ('Confirmed', 'You have checked the price and its conditions; it can be shown as a "from" price.'),
    ('Estimated', 'Price is a reasonable estimate but not yet checked. It should not be advertised as an established price.'),
    ('Supplier-dependent', 'Price depends on a supplier (balloon, hotel, flight, partner guide, boat, photographer…) and must be confirmed with them first.'),
    ('Custom quotation', 'No fixed price on the website; the guest receives a personal quote ("price on request").'),
    ('', ''),
    ('Current status (from code)', 'What the code itself says about the price: "WellXplore rate (code note) – re-confirm", "Estimate (placeholder)" or "Supplier-dependent estimate". This is the starting point only; your column decides.'),
    ('', ''),
    ('Example (how a filled row looks)', 'Your status: Confirmed · Your price: 250 · Your unit: per group · Your max guests: 6 · Valid until: 31 Dec 2027 · Source: WellXplore guide day rate · Notes: Entrance tickets not included.'),
    ('', ''),
    ('Decision type (purple)', '"Commercial decision" means you must choose a rule, price or wording, not just confirm what the site says. "Confirm fact" means only checking that it is true.'),
    ('Recommended status', 'My recommendation for your status column, based on what the price includes. It is only a suggestion; your column decides.'),
    ('Approval check', 'Per row: shows what is missing (price, unit, validity date) or flags a price change over 30% to double-check.'),
    ('', ''),
    ('Sheets (suggested order)', None),
    ('Summary', 'Counts update automatically as you fill in the sheets.'),
    ('Approval checks', 'Must all show OK before anything is transferred to the website.'),
    ('Offers', 'The 4 discounted offers currently advertised (3 tours, 1 experience), with what must be verified first.'),
    ('Tours', 'All 115 tours: price shown, unit, capacity, guide claim, supplier components, checks, decisions and your confirmation.'),
    ('Experiences', 'All 43 experiences.'),
    ('Cost breakdown', 'Every tour and experience with empty cost lines for you to fill in (whole group, USD). Calculates contribution and margin. No cost is assumed.'),
    ('Per-group capacity', 'The 78 tours priced "per group": current maximum guests, checks and the recommended way to show it.'),
    ('Departures', 'Every "Guaranteed departures" statement (115 tour pages + homepage) with recommended wording.'),
    ('Guide & delivery', 'Who actually delivers each product, and the exact pages where the wording could mislead.'),
    ('Claims to confirm', 'Prioritised list of other commercial claims: availability, inclusions, cancellation and service delivery.'),
    ('Transfers (extra)', 'Not requested, but also visible prices: 231 route and vehicle prices, plus vehicle capacities.'),
]
for i, (a, b) in enumerate(lines, 1):
    rm.cell(i, 1, a).font = Font(name=FONT, bold=True, size=14 if i == 1 else 10, color='7F5C22' if i == 1 else ('1D6F6B' if b is None else '0F1C24'))
    if b is not None:
        c = rm.cell(i, 2, b); c.font = Font(name=FONT, size=10); c.alignment = WRAP
rm['A6'].fill = INPUT; rm['A7'].fill = FORMULA


# ================================================================== v2 body
ZH = BASE.replace('/en/', '/zh/')
RECS = ['Confirmed – after cost check', 'Supplier-dependent', 'Supplier-dependent – consider custom quotation', 'Custom quotation', 'Estimated']

def colmap(headers): return {h: get_column_letter(i + 1) for i, h in enumerate(headers)}
def has(lst, *keys): return any(k in s.lower() for s in lst for k in keys)

def founders_default_outside(t): return (not t['ledBy']) and t['destinations'] != 'istanbul'

def tour_decisions(t, cur, comp):
    dec = []
    hotels = bool(t['hotels']); flights = has(t['included'], 'domestic flights', 'flight to'); tickets = has(t['included'], 'entrance fee')
    C, F = True, False
    if t['offer']: dec.append(('Keep, change or remove the discount (Offers sheet)', C))
    if t['unit'] == 'group' and hotels: dec.append(('Pricing rule: hotels cannot sit in one fixed per-group price (per person by group size, or quote)', C))
    elif t['unit'] == 'group': dec.append(('Confirm how many guests the group price covers', F))
    if flights: dec.append(('Flight rule: fixed allowance, "from" price with a date caveat, or quote', C))
    if hotels and t['unit'] != 'group': dec.append(('Hotel level and season rule for the "from" price', C))
    if tickets: dec.append(('Keep entrance tickets included (re-cost) or exclude them', C))
    if 'Balloon operator' in comp: dec.append(('Balloon terms: wait for the operators\u2019 written answers', F))
    if founders_default_outside(t): dec.append(('Guide wording: you in person throughout, or partner guides for parts', C))
    elif not t['ledBy']: dec.append(('Confirm you lead in person (or that a partner may lead in busy weeks)', F))
    if t['type'] == 'group': dec.append(('Departure guarantee and minimum participants', C))
    if cur.startswith('WellXplore'): dec.append(('Check the rate still covers guide time, car, fuel, tolls and parking', C))
    if has(t['important'], 'children under 2'): dec.append(('Child pricing rule', C))
    return dec

def tour_rec(t, cur, comp):
    hotels = bool(t['hotels']); flights = has(t['included'], 'domestic flights', 'flight to')
    if hotels and flights: return 'Supplier-dependent – consider custom quotation'
    if t['unit'] == 'group' and hotels: return 'Supplier-dependent – consider custom quotation'
    if cur.startswith('WellXplore'): return 'Confirmed – after cost check'
    if cur.startswith('Supplier'): return 'Supplier-dependent'
    return 'Estimated'

def cost_priority(t, cur):
    hotels = bool(t['hotels']); flights = has(t['included'], 'domestic flights', 'flight to'); tickets = has(t['included'], 'entrance fee')
    if t['offer'] or (t['unit'] == 'group' and hotels) or (tickets and t['unit'] == 'person' and t['price'] / max(t['days'], 1) <= 120) or cur.startswith('WellXplore'): return 'P1'
    if hotels or flights or tickets: return 'P2'
    return 'P3'

# ------------------------------------------------------------------ Tours
TH = ['Priority', 'Tour ID (page address)', 'Tour name (EN)', 'Live page (EN)', 'Live page (ZH)', 'Source file', 'Category', 'Service type', 'Duration', 'Destinations',
      'Price shown (USD)', 'Unit shown', 'Offer shown', 'Max guests (site)', 'Min travellers (site)', 'Guide shown', 'Supplier components (detected)', 'Price basis (code note)', 'Current status (from code)',
      'Visible to customers', 'Checks', 'Decision type', 'Decisions to make', 'Recommended status', 'Cost breakdown priority',
      'Your status', 'Your price (USD)', 'Your unit', 'Your max guests', 'Price valid until', 'Supplier / price source', 'Notes',
      'Visible but unconfirmed?', 'Change vs website', 'Approval check']
TC = colmap(TH)
rows = []
for t in T:
    comp = components(t['included'], t['ledBy'])
    if t['hotels'] and 'Hotels' not in comp: comp.append('Hotels')
    led = t['ledBy'] or 'Led in person by Mesut or Özlem, depending on your dates. Both guide in English and 中文. (default text)'
    if t['unit'] == 'group' and not t['hotels'] and not has(t['included'], 'flight') and (
            ('guideDay' in t['includedKeys'] and t['price'] in (250, 450)) or (t['slug'] == 'istanbul-2-day-private-guide' and t['price'] == 480)):
        cur = 'WellXplore rate (code note) – re-confirm'
    elif [c for c in comp if c not in ('Vehicle / driver',)] or t['ledBy']:
        cur = 'Supplier-dependent estimate'
    else:
        cur = 'Estimate (placeholder)'
    checks = []
    if t['offer']: checks.append(f"Discount of {t['offer']['discount']}% advertised on an unconfirmed price")
    if t['unit'] == 'group' and t['hotels']: checks.append('Priced per group but includes hotels')
    if has(t['included'], 'entrance fee'): checks.append('Entrance fees included in price')
    if has(t['important'], 'full refund', 'fully refunded'): checks.append('Balloon full-refund wording (flagged)')
    if has(t['important'], 'children under 2'): checks.append('Child pricing promise shown')
    if founders_default_outside(t): checks.append('Says "Led in person by Mesut or Özlem" for days outside Istanbul')
    elif not t['ledBy']: checks.append('Shows "Led in person by Mesut or Özlem"')
    if has(t['included'], 'chinese') and t['ledBy']: checks.append('Chinese-speaking partner guide promised')
    if has(t['included'], '24/7'): checks.append('24/7 assistance promised')
    if has(t['important'] + t['included'], 'no jewellery'): checks.append('No-shopping-stop promise with partner')
    if has(t['included'], 'domestic flights'): checks.append('Flights included')
    dec = tour_decisions(t, cur, comp)
    prio = 'P1' if (t['featured'] or t['offer'] or cur.startswith('WellXplore') or founders_default_outside(t)) else ('P2' if (t['days'] > 1 or 'Balloon operator' in comp) else 'P3')
    offer = f"-{t['offer']['discount']}% until {t['offer']['validUntil']} → {money(round(t['price'] * (1 - t['offer']['discount'] / 100) / 5) * 5)}" if t['offer'] else ''
    rows.append([prio, t['slug'], t['title'], BASE + f"tours/{t['slug']}/", ZH + f"tours/{t['slug']}/", t['file'], t['category'], t['type'], f"{t['days']} d / {t['nights']} n", t['destinations'],
                 t['price'], 'per ' + t['unit'], offer, t['maxGroup'], t['minTravellers'], led, ', '.join(comp), FILE_NOTE.get(t['file'], ''), cur,
                 'Yes – EN & ZH tour page, cards, search' + (', homepage (featured)' if t['featured'] else ''), '; '.join(checks),
                 'Commercial decision' if any(x[1] for x in dec) else 'Confirm fact', '\n'.join(('DECIDE: ' if x[1] else 'Confirm: ') + x[0] for x in dec), tour_rec(t, cur, comp), cost_priority(t, cur)] + [None] * 10)
rows.sort(key=lambda r: (r[0], r[5], r[1]))
ws = wb.create_sheet('Tours')
inputs = [TH.index(h) + 1 for h in TH[25:32]]; forms = [TH.index(h) + 1 for h in TH[32:]]
write_sheet(ws, TH, rows, [8, 30, 34, 20, 20, 16, 11, 9, 9, 18, 10, 11, 18, 8, 8, 30, 24, 30, 20, 18, 40, 13, 46, 22, 10, 16, 11, 11, 10, 12, 20, 24, 16, 12, 22], input_cols=inputs, formula_cols=forms,
            notes={'Supplier components (detected)': 'Detected automatically from the inclusions and guide text. Check it.', 'Recommended status': 'A recommendation only. Your status column decides.',
                   'Decision type': '"Commercial decision" = you must choose a rule or price, not just confirm what the site says.', 'Cost breakdown priority': 'See the Cost breakdown sheet.'})
c = TC
for r in range(2, ws.max_row + 1):
    st, pr, un, vu, sh = f"{c['Your status']}{r}", f"{c['Your price (USD)']}{r}", f"{c['Your unit']}{r}", f"{c['Price valid until']}{r}", f"{c['Price shown (USD)']}{r}"
    ws[f"{c['Visible but unconfirmed?']}{r}"] = f'=IF({st}="Confirmed","No",IF({st}="Custom quotation","No price to show","Yes – unconfirmed"))'
    ws[f"{c['Change vs website']}{r}"] = f'=IF(OR({pr}="",{sh}=""),"",{pr}-{sh})'; ws[f"{c['Change vs website']}{r}"].number_format = '$#,##0;-$#,##0;-'
    ws[f"{c['Approval check']}{r}"] = (f'=IF({st}="","Not reviewed",IF(AND({st}="Confirmed",{pr}=""),"Price missing",IF(AND({st}="Confirmed",{un}=""),"Unit missing",'
                                       f'IF(AND({st}="Confirmed",{vu}=""),"Validity date missing",IF(AND({pr}<>"",{sh}<>"",ABS({pr}-{sh})>0.3*{sh}),"Change over 30%: double-check","OK")))))')
    for k in ('Price shown (USD)', 'Your price (USD)'): ws[f"{c[k]}{r}"].number_format = '$#,##0'
    ws[f"{c['Price valid until']}{r}"].number_format = 'd mmm yyyy'
    for k in ('Live page (EN)', 'Live page (ZH)'):
        cell = ws[f"{c[k]}{r}"]; cell.hyperlink = cell.value; cell.font = Font(name=FONT, size=9, color='1D6F6B', underline='single')
dv_list(ws, STATUS, f"{c['Your status']}2:{c['Your status']}{ws.max_row}"); dv_list(ws, UNITS, f"{c['Your unit']}2:{c['Your unit']}{ws.max_row}"); priority_fill(ws)
ws.conditional_formatting.add(f"{c['Decision type']}2:{c['Decision type']}{ws.max_row}", FormulaRule(formula=[f'${c["Decision type"]}2="Commercial decision"'], fill=PatternFill('solid', fgColor='F3E2F7')))
tours_n = ws.max_row

# ------------------------------------------------------------------ Experiences
AH = ['Priority', 'Experience ID (page address)', 'Experience name (EN)', 'Live page (EN)', 'Live page (ZH)', 'Source file', 'Category', 'Destination', 'Hours',
      'Price shown (USD)', 'Unit shown', 'Price options shown', 'Offer shown', 'Includes (as shown)', 'Supplier components (detected)', 'Price basis (code note)', 'Current status (from code)', 'Visible to customers', 'Checks',
      'Decision type', 'Decisions to make', 'Recommended status', 'Cost breakdown priority',
      'Your status', 'Your price (USD)', 'Your unit', 'Your max guests', 'Price valid until', 'Supplier / price source', 'Notes', 'Visible but unconfirmed?', 'Change vs website', 'Approval check']
AC = colmap(AH)
arows = []
for a in A:
    comp = components(a['includes'], a['title'] + ' ' + a['category'])
    cur = 'Supplier-dependent estimate' if (a['file'] != 'activities.ts' or [x for x in comp if x not in ('Vehicle / driver',)]) else 'Estimate (placeholder)'
    checks, dec = [], []
    if has(a['goodToKnow'], 'refund'): checks.append('Refund wording (flagged)')
    if has(a['includes'], 'ntrance'): checks.append('Entrance fees included in price'); dec.append(('Keep entrance tickets included (re-cost) or exclude them', True))
    if has(a['includes'], 'insurance'): checks.append('"Activity insurance" included'); dec.append(('The operator provides the insurance', False))
    if a['offer']: checks.append('Discount advertised on an unconfirmed price'); dec.append(('Keep, change or remove the discount', True))
    if a['category'] == 'balloon' or 'Balloon operator' in comp: dec.append(('Balloon terms: wait for the operators\u2019 written answers', False))
    if a['unit'] in ('group', 'boat'): dec.append(('How many guests the price covers', False))
    if a['options']: dec.append(('Each duration option price', False))
    if has(a['includes'], 'professional licensed guide'): dec.append(('Who guides it: you, or a partner guide', False))
    rec = 'Supplier-dependent' if cur.startswith('Supplier') else 'Estimated'
    cp = 'P1' if (a['offer'] or has(a['includes'], 'ntrance')) else ('P2' if cur.startswith('Supplier') else 'P3')
    prio = 'P1' if (a['featured'] or a['offer']) else ('P2' if a['category'] == 'balloon' or cur.startswith('Supplier') else 'P3')
    opts = '; '.join(f"{o['hours']} h: {money(o['price'])}" for o in a['options']) if a['options'] else ''
    arows.append([prio, a['slug'], a['title'], BASE + f"activities/{a['slug']}/", ZH + f"activities/{a['slug']}/", a['file'], a['category'], a['destination'], a['hours'], a['price'], 'per ' + a['unit'], opts,
                  (f"-{a['offer']['discount']}% until {a['offer']['validUntil']}" if a['offer'] else ''), '; '.join(a['includes']), ', '.join(comp), FILE_NOTE.get(a['file'], ''), cur,
                  'Yes – EN & ZH page, cards' + (', homepage (featured)' if a['featured'] else ''), '; '.join(checks),
                  'Commercial decision' if any(x[1] for x in dec) else 'Confirm fact', '\n'.join(('DECIDE: ' if x[1] else 'Confirm: ') + x[0] for x in dec), rec, cp] + [None] * 10)
arows.sort(key=lambda r: (r[0], r[5], r[1]))
wa = wb.create_sheet('Experiences')
inputs = [AH.index(h) + 1 for h in AH[23:30]]; forms = [AH.index(h) + 1 for h in AH[30:]]
write_sheet(wa, AH, arows, [8, 30, 32, 20, 20, 18, 11, 11, 7, 10, 10, 18, 14, 38, 22, 28, 20, 18, 34, 13, 40, 20, 10, 16, 11, 11, 10, 12, 20, 24, 16, 12, 22], input_cols=inputs, formula_cols=forms)
c = AC
for r in range(2, wa.max_row + 1):
    st, pr, un, vu, sh = f"{c['Your status']}{r}", f"{c['Your price (USD)']}{r}", f"{c['Your unit']}{r}", f"{c['Price valid until']}{r}", f"{c['Price shown (USD)']}{r}"
    wa[f"{c['Visible but unconfirmed?']}{r}"] = f'=IF({st}="Confirmed","No",IF({st}="Custom quotation","No price to show","Yes – unconfirmed"))'
    wa[f"{c['Change vs website']}{r}"] = f'=IF(OR({pr}="",{sh}=""),"",{pr}-{sh})'; wa[f"{c['Change vs website']}{r}"].number_format = '$#,##0;-$#,##0;-'
    wa[f"{c['Approval check']}{r}"] = (f'=IF({st}="","Not reviewed",IF(AND({st}="Confirmed",{pr}=""),"Price missing",IF(AND({st}="Confirmed",{un}=""),"Unit missing",'
                                       f'IF(AND({st}="Confirmed",{vu}=""),"Validity date missing",IF(AND({pr}<>"",{sh}<>"",ABS({pr}-{sh})>0.3*{sh}),"Change over 30%: double-check","OK")))))')
    for k in ('Price shown (USD)', 'Your price (USD)'): wa[f"{c[k]}{r}"].number_format = '$#,##0'
    wa[f"{c['Price valid until']}{r}"].number_format = 'd mmm yyyy'
    for k in ('Live page (EN)', 'Live page (ZH)'):
        cell = wa[f"{c[k]}{r}"]; cell.hyperlink = cell.value; cell.font = Font(name=FONT, size=9, color='1D6F6B', underline='single')
dv_list(wa, STATUS, f"{c['Your status']}2:{c['Your status']}{wa.max_row}"); dv_list(wa, UNITS, f"{c['Your unit']}2:{c['Your unit']}{wa.max_row}"); priority_fill(wa)
wa.conditional_formatting.add(f"{c['Decision type']}2:{c['Decision type']}{wa.max_row}", FormulaRule(formula=[f'${c["Decision type"]}2="Commercial decision"'], fill=PatternFill('solid', fgColor='F3E2F7')))

# ------------------------------------------------------------------ Cost breakdown
COSTS = ['Guide fees', 'Partner / operator fees', 'Vehicle & driver', 'Fuel, tolls, parking', 'Entrance tickets', 'Accommodation', 'Flights', 'Meals & drinks', 'Boats / activities', 'Other costs']
KH = ['Priority', 'Product ID', 'Type', 'Product name (EN)', 'Cost lines that apply (detected)', 'Unit shown', 'Price shown (USD)', 'Your price (from sheet)', 'Your status (from sheet)', 'Selling price used',
      'Costed for how many guests'] + [c + ' (whole group, USD)' for c in COSTS] + ['Total direct costs', 'Revenue for that group', 'Sales commission %', 'Card / bank fees %', 'Taxes on the sale % (ask accountant)',
      'Commission, fees & taxes (USD)', 'Contribution (USD)', 'Margin %', 'Your minimum margin %', 'Cost check', 'Cost source / date']
KC = colmap(KH)
krows = []
def cost_lines(comp, extra):
    m = {'Partner guide': 'Partner / operator fees', 'Partner driver': 'Vehicle & driver', 'Vehicle / driver': 'Vehicle & driver', 'Entrance tickets': 'Entrance tickets', 'Hotels': 'Accommodation', 'Domestic flights': 'Flights',
         'Restaurant meals': 'Meals & drinks', 'Boat / cruise': 'Boats / activities', 'Balloon operator': 'Partner / operator fees', 'Photographer': 'Partner / operator fees', 'Activity operator': 'Partner / operator fees', 'Activity insurance': 'Partner / operator fees'}
    out = list(dict.fromkeys(extra + [m[x] for x in comp if x in m]))
    return ', '.join(out)
for r in rows:
    t = next(x for x in T if x['slug'] == r[1]); comp = r[TH.index('Supplier components (detected)')].split(', ') if r[TH.index('Supplier components (detected)')] else []
    extra = ['Guide fees'] if (not t['ledBy'] or 'Mesut or Özlem' in t['ledBy']) else []
    if 'Vehicle & driver' in cost_lines(comp, []) or 'Vehicle / driver' in comp: extra.append('Fuel, tolls, parking')
    krows.append([r[TH.index('Cost breakdown priority')], t['slug'], 'Tour', t['title'], cost_lines(comp, extra), 'per ' + t['unit'], t['price']] + [None] * (len(KH) - 7))
for r in arows:
    a = next(x for x in A if x['slug'] == r[1]); comp = r[AH.index('Supplier components (detected)')].split(', ') if r[AH.index('Supplier components (detected)')] else []
    extra = ['Guide fees'] if has(a['includes'], 'guide') else []
    krows.append([r[AH.index('Cost breakdown priority')], a['slug'], 'Experience', a['title'], cost_lines(comp, extra), 'per ' + a['unit'], a['price']] + [None] * (len(KH) - 7))
krows.sort(key=lambda x: (x[0], x[2], x[1]))
wk2 = wb.create_sheet('Cost breakdown')
first_cost, last_cost = KC[COSTS[0] + ' (whole group, USD)'], KC[COSTS[-1] + ' (whole group, USD)']
inputs = [KH.index(h) + 1 for h in ['Costed for how many guests'] + [x + ' (whole group, USD)' for x in COSTS] + ['Sales commission %', 'Card / bank fees %', 'Taxes on the sale % (ask accountant)', 'Your minimum margin %', 'Cost source / date']]
forms = [KH.index(h) + 1 for h in ['Your price (from sheet)', 'Your status (from sheet)', 'Selling price used', 'Total direct costs', 'Revenue for that group', 'Commission, fees & taxes (USD)', 'Contribution (USD)', 'Margin %', 'Cost check']]
write_sheet(wk2, KH, krows, [8, 30, 10, 32, 30, 10, 10, 10, 13, 10, 10] + [11] * 10 + [11, 11, 10, 10, 11, 12, 12, 9, 10, 22, 18], input_cols=inputs, formula_cols=forms, freeze='E2',
            notes={'Costed for how many guests': 'The group size you cost this product for (e.g. 2). Per-person prices are multiplied by it.',
                   'Taxes on the sale % (ask accountant)': 'Enter only what your accountant confirms. Nothing is assumed.',
                   'Cost lines that apply (detected)': 'Detected from the inclusions on the website. Add any cost the site does not mention.'})
c = KC
for r in range(2, wk2.max_row + 1):
    b, typ = f"$B{r}", f"$C{r}"
    def look(tcol, acol):
        return (f'IF({typ}="Tour",IF(INDEX(Tours!${TC[tcol]}:${TC[tcol]},MATCH({b},Tours!$B:$B,0))="","",INDEX(Tours!${TC[tcol]}:${TC[tcol]},MATCH({b},Tours!$B:$B,0))),'
                f'IF(INDEX(Experiences!${AC[acol]}:${AC[acol]},MATCH({b},Experiences!$B:$B,0))="","",INDEX(Experiences!${AC[acol]}:${AC[acol]},MATCH({b},Experiences!$B:$B,0))))')
    wk2[f"{c['Your price (from sheet)']}{r}"] = f"=IFERROR({look('Your price (USD)', 'Your price (USD)')},\"\")"
    wk2[f"{c['Your status (from sheet)']}{r}"] = f"=IFERROR({look('Your status', 'Your status')},\"\")"
    yp, sp = f"{c['Your price (from sheet)']}{r}", f"{c['Price shown (USD)']}{r}"
    wk2[f"{c['Selling price used']}{r}"] = f'=IF({yp}<>"",{yp},{sp})'
    tot, rev, n, unit, sel = f"{c['Total direct costs']}{r}", f"{c['Revenue for that group']}{r}", f"{c['Costed for how many guests']}{r}", f"{c['Unit shown']}{r}", f"{c['Selling price used']}{r}"
    wk2[tot] = f'=SUM({first_cost}{r}:{last_cost}{r})'
    wk2[rev] = f'=IF({sel}="","",IF({unit}="per person",IF({n}="","",{sel}*{n}),{sel}))'
    pct = f"({c['Sales commission %']}{r}+{c['Card / bank fees %']}{r}+{c['Taxes on the sale % (ask accountant)']}{r})"
    fees = f"{c['Commission, fees & taxes (USD)']}{r}"
    wk2[fees] = f'=IF({rev}="","",{rev}*{pct})'
    con = f"{c['Contribution (USD)']}{r}"
    wk2[con] = f'=IF(OR({rev}="",{tot}=0),"",{rev}-{tot}-{fees})'
    mg = f"{c['Margin %']}{r}"
    wk2[mg] = f'=IF(OR({con}="",{rev}=0),"",{con}/{rev})'
    mn = f"{c['Your minimum margin %']}{r}"
    wk2[f"{c['Cost check']}{r}"] = f'=IF({tot}=0,"Costs not entered",IF({rev}="","Enter number of guests",IF({mn}="","Set your minimum margin",IF({mg}<{mn},"Below your minimum","OK"))))'
    for k in ['Price shown (USD)', 'Your price (from sheet)', 'Selling price used', 'Total direct costs', 'Revenue for that group', 'Commission, fees & taxes (USD)', 'Contribution (USD)'] + [x + ' (whole group, USD)' for x in COSTS]:
        wk2[f"{c[k]}{r}"].number_format = '$#,##0;-$#,##0;-'
    for k in ['Sales commission %', 'Card / bank fees %', 'Taxes on the sale % (ask accountant)', 'Margin %', 'Your minimum margin %']: wk2[f"{c[k]}{r}"].number_format = '0.0%'
priority_fill(wk2)
cost_n = wk2.max_row

# ------------------------------------------------------------------ Guide & delivery
GH = ['Priority', 'Page or product', 'Live page (EN)', 'Live page (ZH)', 'Delivery model (as the site describes it)', 'Wording shown', 'Why it could mislead', 'Actual delivery (your answer)', 'Wording decision', 'Notes']
grows = [
    ['P1', 'Site description (search results, social previews)', BASE, ZH, 'WellXplore in person', '"Founded by two licensed Istanbul guides, Mesut and Özlem. Private and small-group tours across Türkiye in English and Chinese, led by us in person."', '76 of 115 tours say partner guides, drivers or photographers run them.', None, None, None],
    ['P1', 'Footer (every page)', BASE, ZH, 'WellXplore in person', '"Founded by two licensed Istanbul guides, Mesut & Özlem. Private and small-group tours across Türkiye … — led by us in person."', 'Same as above, shown on every page.', None, None, None],
    ['P1', 'Tour page default guide line (39 tours)', BASE + 'tours/', ZH + 'tours/', 'WellXplore in person', '"Led in person by Mesut or Özlem, depending on your dates. Both guide in English and 中文."', 'Appears automatically on every tour without its own guide note, including 9 that go outside Istanbul (see rows below).', None, None, None],
    ['P2', 'About page', BASE + 'about/', ZH + 'about/', 'WellXplore in person, partner in busy weeks', '"the same guide from the airport welcome to the last goodbye" · "Every tour is led by a licensed professional guide — never a driver who translates."', 'Multi-day tours change guides between regions; transfers, cruises and balloon flights are not guided.', None, None, None],
    ['P2', 'Guide profiles (About, homepage)', BASE + 'about/', ZH + 'about/', 'WellXplore in person', '"Mesut leads his guests in person — from the airport welcome to the last goodbye." / "Özlem leads her guests in person, throughout the trip."', 'Correct only for trips they lead from start to finish.', None, None, None],
    ['P3', 'Homepage and FAQ: partner guide note', BASE, ZH, 'WellXplore, partner in busy weeks', '"In our busiest weeks a trusted, licensed partner guide may lead a tour — we always tell you before you book."', 'Accurate if you always tell guests in the offer. Confirm this is your practice.', None, None, None],
]
for t in sorted(T, key=lambda x: (not founders_default_outside(x), bool(x['ledBy']), x['slug'])):
    if not t['ledBy']:
        model = 'WellXplore in person (default text)'
        why = ('Says you lead in person, but the tour goes to ' + t['destinations'] + f" over {t['days']} day(s). Confirm you travel with the guests the whole time.") if founders_default_outside(t) else 'Istanbul tour: confirm you lead in person (or that a partner may lead in busy weeks).'
        pr = 'P1' if founders_default_outside(t) else 'P2'
    elif 'Mesut or Özlem' in t['ledBy'] or 'Mesut and Özlem' in t['ledBy']:
        model, why, pr = 'Mixed: WellXplore and partners', 'Wording separates the parts; check it matches each day.', 'P3'
    elif 'photographer' in t['ledBy'].lower():
        model, why, pr = 'Partner photographer', 'Consistent; but site-wide "led by us in person" contradicts it.', 'P3'
    elif 'driver' in t['ledBy'].lower():
        model, why, pr = 'Partner drivers and guides', 'Consistent; but site-wide "led by us in person" contradicts it.', 'P3'
    else:
        model, why, pr = 'Partner guides', 'Consistent; but site-wide "led by us in person" contradicts it.', 'P3'
    grows.append([pr, t['title'], BASE + f"tours/{t['slug']}/", ZH + f"tours/{t['slug']}/", model, t['ledBy'] or 'Led in person by Mesut or Özlem, depending on your dates. Both guide in English and 中文.', why, None, None, None])
for a in A:
    if has(a['includes'], 'guide'):
        g = next(s for s in a['includes'] if 'guide' in s.lower())
        grows.append(['P2' if a['file'] == 'activities.ts' else 'P3', a['title'], BASE + f"activities/{a['slug']}/", ZH + f"activities/{a['slug']}/", 'Not stated (guide included)', g, 'The page does not say whether you or a partner guides it.', None, None, None])
    else:
        grows.append(['P3', a['title'], BASE + f"activities/{a['slug']}/", ZH + f"activities/{a['slug']}/", 'Operator / supplier (not stated)', a['meeting'], 'Run by a supplier; the page does not name who operates it.', None, None, None])
wg = wb.create_sheet('Guide & delivery')
write_sheet(wg, GH, grows, [8, 36, 22, 22, 24, 50, 46, 22, 26, 22], input_cols=(8, 9, 10), freeze='C2')
for r in range(2, wg.max_row + 1):
    for k in (3, 4):
        cell = wg.cell(r, k); cell.hyperlink = cell.value; cell.font = Font(name=FONT, size=9, color='1D6F6B', underline='single')
dv_list(wg, ['WellXplore in person', 'WellXplore or partner (depends on dates)', 'Mixed by day', 'Partner guide', 'Partner driver + guide', 'Operator only (no guide)'], f'H2:H{wg.max_row}'); priority_fill(wg)

# ------------------------------------------------------------------ Per-group capacity
CH = ['Priority', 'Tour ID', 'Tour name (EN)', 'Price shown (USD)', 'Max guests (site data)', 'Where the capacity is shown', 'Capacity basis (code note)', 'Includes vehicle?', 'Includes hotels?', 'Check',
      'Decision type', 'Recommended display (after confirmation)', 'Your max guests', 'Vehicle used / notes', 'Price for more guests?']
crow = []
for t in T:
    if t['unit'] != 'group': continue
    veh = has(t['included'], 'vehicle', 'car with driver', 'transfer', 'pickup')
    basis = {'tours-photo.ts': 'File note: up to 4 people in the photos', 'tours-d400.ts': 'File note: whole car, up to 6'}.get(t['file'], 'File note: whole private party, up to 6' if t['file'] != 'tours.ts' else 'Code note: guide day for up to 6 guests')
    chk = []
    if t['hotels']: chk.append('Hotels included in a per-group price')
    if not veh and t['maxGroup'] and t['maxGroup'] > 4: chk.append('No vehicle included: on foot / public transport with up to %d guests' % t['maxGroup'])
    if has(t['excluded'] + t['important'], 'groups of more than 6'): chk.append('States "groups of more than 6: price on request"')
    else: chk.append('No statement about larger groups')
    prio = 'P1' if t['hotels'] or t['featured'] else 'P2'
    disp = ('Per person by group size (e.g. 2 guests / 3–4 / 5–6), or "price on request"' if t['hotels'] else
            f"Card: \"From ${t['price']:,} per group (up to [N] guests)\" · Tour page: the same line + \"Larger groups: price on request\"")
    crow.append([prio, t['slug'], t['title'], t['price'], t['maxGroup'], 'Tour page: "Group size: Up to %s guests". NOT shown on cards next to "per group".' % t['maxGroup'], basis, 'Yes' if veh else 'No', 'Yes' if t['hotels'] else 'No', '; '.join(chk),
                 'Commercial decision' if t['hotels'] else 'Confirm fact (capacity)', disp, None, None, None])
crow.sort(key=lambda r: (r[0], r[1]))
wc = wb.create_sheet('Per-group capacity')
write_sheet(wc, CH, crow, [8, 34, 36, 10, 10, 28, 24, 9, 9, 40, 16, 44, 10, 26, 22], input_cols=(13, 14, 15))
for r in range(2, wc.max_row + 1): wc.cell(r, 4).number_format = '$#,##0'
priority_fill(wc)

# ------------------------------------------------------------------ Departures
W_PRIV = 'Private tour: available on the date you choose between [start] and [end], subject to guide, vehicle and hotel availability. We confirm availability in your personal offer.'
W_GROUP = 'Small-group tour: departs on [days] between [start] and [end]. Runs with at least [X] guests. If the minimum is not reached, we tell you by [Y days] before departure and offer [your options].'
W_GUAR = 'Guaranteed departure: runs on [dates] with any number of guests. (Use only if you will operate it with a single booking.)'
DH = ['Priority', 'Tour ID', 'Tour name (EN)', 'Service type', 'Text shown on the tour page', 'Min travellers (site)', 'Max guests (site)', 'What it means in practice (assessment)', 'Decision type', 'Recommended wording (fill the [brackets])',
      'Genuinely guaranteed?', 'Minimum guests to run', 'Wording to use', 'Notes']
drow = [['P1', '(homepage)', 'Homepage, tours section', '—', 'Guaranteed departures with hand-picked hotels, licensed guides and transfers included.', '', '', 'Applies to all tours shown; also implies hotels and transfers are included in every tour, which is not true for day tours.',
         'Commercial decision', 'e.g. "Private and small-group tours with licensed guides. Hotels and transfers where stated." (decide)', None, None, None, None]]
for t in T:
    if t['type'] == 'group':
        ass = 'Scheduled small-group departure. Guaranteed only if it runs regardless of numbers; otherwise depends on the minimum (%s).' % (t['minTravellers'] or 'not stated')
        prio, rec = 'P1', W_GROUP
    else:
        ass = 'Private / on-demand: the date is available on request, subject to guide, vehicle and hotel availability. "Guaranteed" is not an accurate description of a private tour.'
        prio, rec = ('P2' if t['days'] > 1 else 'P3'), W_PRIV
    drow.append([prio, t['slug'], t['title'], t['type'], dep_text(t['departures']), t['minTravellers'], t['maxGroup'], ass, 'Commercial decision' if t['type'] == 'group' else 'Confirm fact', rec, None, None, None, None])
drow = [drow[0]] + sorted(drow[1:], key=lambda r: (r[0], r[1]))
wd = wb.create_sheet('Departures')
write_sheet(wd, DH, drow, [8, 32, 34, 9, 42, 9, 8, 44, 16, 52, 14, 11, 30, 22], input_cols=(11, 12, 13, 14))
dv_list(wd, ['Yes', 'No', 'Yes, with minimum', 'Private – on request'], f'K2:K{wd.max_row}'); priority_fill(wd)

# ------------------------------------------------------------------ Offers
OH = ['Priority', 'Tour ID', 'Tour name (EN)', 'Label shown', 'Original price shown (struck through)', 'Discount', 'Offer price shown', 'Valid until', 'Issue', 'Must be verified before advertising',
      'Keep offer?', 'Confirmed original price', 'Date original price was charged', 'Confirmed discount', 'Resulting offer price', 'Offer cost covered? (from Cost breakdown)', 'Notes']
VERIFY = ('1. The original price is a confirmed price you actually charge (or charged) for this tour, for a real period. '
          '2. The offer price still covers all costs (Cost breakdown sheet). 3. Start and end dates; what happens to bookings after the end date. '
          '4. Which dates of travel it applies to and any blackout dates. 5. Who qualifies (e.g. booking by a date, minimum guests). '
          '6. Whether it combines with other discounts. 7. The same figures in English and Chinese.')
orow = []
for t in T + A:
    if not t['offer']: continue
    o = t['offer']
    orow.append(['P1', t['slug'], ('Experience: ' if t in A else '') + t['title'], (o.get('label') or {}).get('en', 'Special offer'), t['price'], o['discount'] / 100, round(t['price'] * (1 - o['discount'] / 100) / 5) * 5, o['validUntil'],
                 'A "was / now" discount is a price claim. The original price is an unconfirmed placeholder, so the saving cannot be shown as fact.', VERIFY] + [None] * 7)
wo = wb.create_sheet('Offers')
write_sheet(wo, OH, orow, [8, 28, 32, 14, 13, 9, 11, 11, 40, 60, 10, 13, 14, 11, 12, 16, 22], input_cols=(11, 12, 13, 14, 17), formula_cols=(15, 16))
for r in range(2, wo.max_row + 1):
    for col in (5, 7, 12, 15): wo.cell(r, col).number_format = '$#,##0'
    for col in (6, 14): wo.cell(r, col).number_format = '0%'
    wo.cell(r, 15, f'=IF(OR(L{r}="",N{r}=""),"",ROUND(L{r}*(1-N{r})/5,0)*5)')
    wo.cell(r, 16, f"=IFERROR(INDEX('Cost breakdown'!${KC['Cost check']}:${KC['Cost check']},MATCH(B{r},'Cost breakdown'!$B:$B,0)),\"\")")
    wo.row_dimensions[r].height = 150
dv_list(wo, ['Yes', 'No', 'Change'], f'K2:K{wo.max_row}'); priority_fill(wo)

# ------------------------------------------------------------------ Claims
claims = json.load(open(sys.argv[3]))
QH = ['Priority', 'No.', 'Area', 'Claim as shown (EN)', 'Where it appears', 'How many products', 'Why it needs confirmation', 'Depends on', 'Decision type', 'Your decision', 'Corrected wording / notes']
wk = wb.create_sheet('Claims to confirm')
write_sheet(wk, QH, [[x['p'], i + 1, x['area'], x['claim'], x['where'], x['n'], x['why'], x['dep'], x.get('type', 'Commercial decision'), None, None] for i, x in enumerate(claims)], [8, 5, 13, 44, 30, 10, 44, 18, 16, 16, 32], input_cols=(10, 11), freeze='D2')
dv_list(wk, ['Confirmed as is', 'Change wording', 'Remove', 'Check with supplier'], f'J2:J{wk.max_row}'); priority_fill(wk)

# ------------------------------------------------------------------ Transfers (extra)
XH = ['Route ID', 'From', 'To', 'Kind', 'Destination', 'Duration (min)', 'Vehicle', 'Max passengers (site)', 'Max suitcases (site)', 'One-way price shown (USD)', 'Has its own page', 'Current status (from code)', 'Your status', 'Your price (USD)', 'Notes', 'Visible but unconfirmed?']
vm = {v['id']: v for v in V}
xrow = []
for r in TR:
    for vid, p in r['prices'].items():
        v = vm[vid]
        xrow.append([r['id'], r['from'], r['to'], r['kind'], r['destination'], r['minutes'], f"{v['name']} ({v['models']})", v['passengers'], v['luggage'], p, 'Yes' if r['page'] else 'Reverse of another page', 'Estimate (placeholder)', None, None, None, None])
wx = wb.create_sheet('Transfers (extra)')
write_sheet(wx, XH, xrow, [34, 24, 24, 9, 11, 9, 30, 9, 9, 11, 14, 18, 16, 11, 24, 16], input_cols=(13, 14, 15), formula_cols=(16,))
for r in range(2, wx.max_row + 1):
    wx.cell(r, 10).number_format = '$#,##0'; wx.cell(r, 14).number_format = '$#,##0'
    wx.cell(r, 16, f'=IF(M{r}="Confirmed","No",IF(M{r}="Custom quotation","No price to show","Yes – unconfirmed"))')
dv_list(wx, STATUS, f'M2:M{wx.max_row}')

# ------------------------------------------------------------------ Approval checks
ap = wb.create_sheet('Approval checks')
ap.column_dimensions['A'].width = 70; ap.column_dimensions['B'].width = 12; ap.column_dimensions['C'].width = 26
ap['A1'] = 'Approval checks (must all show OK before anything is transferred to the website)'; ap['A1'].font = Font(name=FONT, bold=True, size=13, color='7F5C22')
for i, h in enumerate(['Check', 'Count', 'Result']):
    cell = ap.cell(3, i + 1, h); cell.font = Font(name=FONT, bold=True, color='FFFFFF', size=10); cell.fill = HEAD; cell.border = BORDER
T_, A_ = TC, AC
def both(f): return f"={f('Tours', T_)}+{f('Experiences', A_)}"
checks = [
    ('Products marked Confirmed without a price', both(lambda s, m: f'COUNTIFS({s}!${m["Your status"]}:${m["Your status"]},"Confirmed",{s}!${m["Your price (USD)"]}:${m["Your price (USD)"]},"")'), True),
    ('Products marked Confirmed without a unit', both(lambda s, m: f'COUNTIFS({s}!${m["Your status"]}:${m["Your status"]},"Confirmed",{s}!${m["Your unit"]}:${m["Your unit"]},"")'), True),
    ('Products marked Confirmed without a "price valid until" date', both(lambda s, m: f'COUNTIFS({s}!${m["Your status"]}:${m["Your status"]},"Confirmed",{s}!${m["Price valid until"]}:${m["Price valid until"]},"")'), True),
    ('Products marked Confirmed without a price source', both(lambda s, m: f'COUNTIFS({s}!${m["Your status"]}:${m["Your status"]},"Confirmed",{s}!${m["Supplier / price source"]}:${m["Supplier / price source"]},"")'), True),
    ('Confirmed per-group prices without a maximum number of guests', both(lambda s, m: f'COUNTIFS({s}!${m["Your status"]}:${m["Your status"]},"Confirmed",{s}!${m["Your unit"]}:${m["Your unit"]},"per group",{s}!${m["Your max guests"]}:${m["Your max guests"]},"")'), True),
    ('Price changes over 30% (double-check, not an error)', both(lambda s, m: f'COUNTIF({s}!${m["Approval check"]}:${m["Approval check"]},"Change over 30%*")'), False),
    ('Confirmed products whose costs are not entered (Cost breakdown)', f"=COUNTIFS('Cost breakdown'!${KC['Your status (from sheet)']}:${KC['Your status (from sheet)']},\"Confirmed\",'Cost breakdown'!${KC['Cost check']}:${KC['Cost check']},\"Costs not entered\")", True),
    ('Products below your minimum margin', f"=COUNTIF('Cost breakdown'!${KC['Cost check']}:${KC['Cost check']},\"Below your minimum\")", True),
    ('Offers marked "Yes" without a confirmed original price', "=COUNTIFS(Offers!K:K,\"Yes\",Offers!L:L,\"\")", True),
    ('Offers marked "Yes" without a date the original price was charged', "=COUNTIFS(Offers!K:K,\"Yes\",Offers!M:M,\"\")", True),
    ('Departure statements not yet answered', f"=COUNTA(Departures!B2:B1000)-COUNTA(Departures!K2:K1000)", True),
    ('Per-group tours without your maximum guests', f"=COUNTA('Per-group capacity'!B2:B1000)-COUNTA('Per-group capacity'!M2:M1000)", True),
    ('Guide & delivery rows (P1) without an answer', f"=COUNTIF('Guide & delivery'!A2:A1000,\"P1\")-COUNTIFS('Guide & delivery'!A2:A1000,\"P1\",'Guide & delivery'!H2:H1000,\"<>\")", True),
    ('Commercial claims without a decision', f"=COUNTA('Claims to confirm'!D2:D1000)-COUNTA('Claims to confirm'!J2:J1000)", True),
]
for i, (lab, f, blocking) in enumerate(checks):
    r = 4 + i
    ap.cell(r, 1, lab).font = Font(name=FONT, size=10)
    cell = ap.cell(r, 2, f); cell.font = Font(name=FONT, size=10); cell.fill = FORMULA; cell.border = BORDER
    cell = ap.cell(r, 3, f'=IF(B{r}=0,"OK","{"Fix before transfer" if blocking else "Review"}")'); cell.font = Font(name=FONT, size=10, bold=True); cell.fill = FORMULA; cell.border = BORDER
last = 4 + len(checks) - 1
ap.conditional_formatting.add(f'C4:C{last}', FormulaRule(formula=['C4="OK"'], fill=PatternFill('solid', fgColor='D7EFE2')))
ap.conditional_formatting.add(f'C4:C{last}', FormulaRule(formula=['C4<>"OK"'], fill=P1F))
ap.cell(last + 2, 1, 'Note: the English and Chinese consistency checks run on the website data after transfer (see the Commercial Verification Guide, section 9).').font = Font(name=FONT, size=9, italic=True)

# ------------------------------------------------------------------ Summary
sm = wb.create_sheet('Summary', 1)
sm.column_dimensions['A'].width = 48
for col in 'BCDE': sm.column_dimensions[col].width = 16
def H(r, vals):
    for i, v in enumerate(vals):
        cell = sm.cell(r, i + 1, v); cell.font = Font(name=FONT, bold=True, color='FFFFFF', size=10); cell.fill = HEAD; cell.border = BORDER
sm['A1'] = 'Summary (updates as you fill in the sheets)'; sm['A1'].font = Font(name=FONT, bold=True, size=14, color='7F5C22')
H(3, ['Products', 'Tours', 'Experiences', 'Transfers (extra)', 'Total'])
spec = [('Tours', TC['Your status'], TC['Visible but unconfirmed?'], TC['Current status (from code)'], tours_n), ('Experiences', AC['Your status'], AC['Visible but unconfirmed?'], AC['Current status (from code)'], wa.max_row), ('Transfers (extra)', 'M', 'P', 'L', wx.max_row)]
def q(s): return f"'{s}'"
labels = [('Products with a price visible to customers', lambda s, st, vis, cur, n: f'=COUNTA({q(s)}!B2:B{n})'),
          ('Visible but not confirmed by you', lambda s, st, vis, cur, n: f'=COUNTIF({q(s)}!{vis}2:{vis}{n},"Yes – unconfirmed")'),
          ('Your status: Confirmed', lambda s, st, vis, cur, n: f'=COUNTIF({q(s)}!{st}2:{st}{n},"Confirmed")'),
          ('Your status: Estimated', lambda s, st, vis, cur, n: f'=COUNTIF({q(s)}!{st}2:{st}{n},"Estimated")'),
          ('Your status: Supplier-dependent', lambda s, st, vis, cur, n: f'=COUNTIF({q(s)}!{st}2:{st}{n},"Supplier-dependent")'),
          ('Your status: Custom quotation', lambda s, st, vis, cur, n: f'=COUNTIF({q(s)}!{st}2:{st}{n},"Custom quotation")'),
          ('Not yet reviewed', lambda s, st, vis, cur, n: f'=COUNTBLANK({q(s)}!{st}2:{st}{n})'),
          ('Code says: WellXplore rate (re-confirm)', lambda s, st, vis, cur, n: f'=COUNTIF({q(s)}!{cur}2:{cur}{n},"WellXplore rate*")'),
          ('Code says: Supplier-dependent estimate', lambda s, st, vis, cur, n: f'=COUNTIF({q(s)}!{cur}2:{cur}{n},"Supplier-dependent*")'),
          ('Code says: Estimate (placeholder)', lambda s, st, vis, cur, n: f'=COUNTIF({q(s)}!{cur}2:{cur}{n},"Estimate*")'),
          ('Rows needing a commercial decision', lambda s, st, vis, cur, n: f'=COUNTIF({q(s)}!{TC["Decision type"] if s == "Tours" else AC["Decision type"]}2:{TC["Decision type"] if s == "Tours" else AC["Decision type"]}{n},"Commercial decision")' if s != 'Transfers (extra)' else '=0'),
          ('Priority P1 rows', lambda s, st, vis, cur, n: f'=COUNTIF({q(s)}!A2:A{n},"P1")' if s != 'Transfers (extra)' else '=0')]
for i, (lab, f) in enumerate(labels):
    r = 4 + i
    sm.cell(r, 1, lab).font = Font(name=FONT, size=10)
    for j, (s, st, vis, cur, n) in enumerate(spec):
        cell = sm.cell(r, 2 + j, f(s, st, vis, cur, n)); cell.font = Font(name=FONT, size=10); cell.border = BORDER; cell.fill = FORMULA
    cell = sm.cell(r, 5, f'=SUM(B{r}:D{r})'); cell.font = Font(name=FONT, size=10, bold=True); cell.border = BORDER; cell.fill = FORMULA
r0 = 4 + len(labels) + 1
H(r0, ['Other checks', 'Count', '', '', ''])
extra = [('Tours priced per group', "=COUNTA('Per-group capacity'!B2:B1000)"),
         ('…of which include hotels (price cannot be fixed per group)', "=COUNTIF('Per-group capacity'!I2:I1000,\"Yes\")"),
         ('Departure statements to review (incl. homepage)', "=COUNTA(Departures!B2:B1000)"),
         ('…answered by you', "=COUNTA(Departures!K2:K1000)"),
         ('Discounted offers advertised', "=COUNTA(Offers!B2:B100)"),
         ('Products in the cost breakdown, P1', f"=COUNTIF('Cost breakdown'!A2:A{cost_n},\"P1\")"),
         ('…with costs entered', f"=COUNTIF('Cost breakdown'!{KC['Total direct costs']}2:{KC['Total direct costs']}{cost_n},\">0\")"),
         ('Guide & delivery rows to answer (P1)', "=COUNTIF('Guide & delivery'!A2:A1000,\"P1\")"),
         ('Commercial claims to confirm', "=COUNTA('Claims to confirm'!D2:D1000)"),
         ('…P1 claims', "=COUNTIF('Claims to confirm'!A2:A1000,\"P1\")"),
         ('…decided by you', "=COUNTA('Claims to confirm'!J2:J1000)"),
         ('Approval checks not yet OK', f"=COUNTIF('Approval checks'!C4:C{4 + len(checks) - 1},\"<>OK\")")]
for i, (lab, f) in enumerate(extra):
    r = r0 + 1 + i
    sm.cell(r, 1, lab).font = Font(name=FONT, size=10)
    cell = sm.cell(r, 2, f); cell.font = Font(name=FONT, size=10); cell.border = BORDER; cell.fill = FORMULA

# Sheet order
order = ['Read me', 'Summary', 'Approval checks', 'Offers', 'Tours', 'Experiences', 'Cost breakdown', 'Per-group capacity', 'Departures', 'Guide & delivery', 'Claims to confirm', 'Transfers (extra)']
wb._sheets = [wb[n] for n in order]
wb.save(out)
print('saved', out, 'tours', len(rows), 'acts', len(arows), 'cost', len(krows), 'guide', len(grows), 'groups', len(crow), 'deps', len(drow), 'claims', len(claims), 'transfers', len(xrow))
