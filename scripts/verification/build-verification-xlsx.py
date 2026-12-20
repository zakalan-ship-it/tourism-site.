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
    s = ' | '.join(texts).lower() + ' ' + extra.lower()
    c = []
    for key, label in [('domestic flights', 'Domestic flights'), ('flight to', 'Domestic flights'), ('hotel', 'Hotels'), ('balloon', 'Balloon operator'), ('cruise', 'Boat / cruise'), ('boat', 'Boat / cruise'), ('yacht', 'Boat / cruise'),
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
    ('Purpose', 'Confirm or correct every price, group capacity, departure statement and commercial claim that customers can see today. No price on the website has been confirmed by you yet: all are marked "Yes – unconfirmed" until you mark them Confirmed.'),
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
    ('Sheets', None),
    ('Summary', 'Counts update automatically as you fill in the sheets.'),
    ('Tours', 'All 115 tours: price shown, unit, capacity, guide claim, supplier components, checks, and your confirmation.'),
    ('Experiences', 'All 43 experiences.'),
    ('Per-group capacity', 'The 78 tours priced "per group": current maximum guests and checks.'),
    ('Departures', 'Every "Guaranteed departures" statement (115 tour pages + homepage).'),
    ('Offers', 'The 3 discounted offers currently advertised.'),
    ('Claims to confirm', 'Prioritised list of other commercial claims: availability, inclusions, cancellation and service delivery.'),
    ('Transfers (extra)', 'Not requested, but also visible prices: 231 route and vehicle prices, plus vehicle capacities.'),
]
for i, (a, b) in enumerate(lines, 1):
    rm.cell(i, 1, a).font = Font(name=FONT, bold=True, size=14 if i == 1 else 10, color='7F5C22' if i == 1 else ('1D6F6B' if b is None else '0F1C24'))
    if b is not None:
        c = rm.cell(i, 2, b); c.font = Font(name=FONT, size=10); c.alignment = WRAP
rm['A6'].fill = INPUT; rm['A7'].fill = FORMULA

# ------------------------------------------------------------------ Tours
def tour_rows():
    rows = []
    for t in T:
        texts = t['included'] + t['important'] + t['hotels']
        comp = components(t['included'] + t['hotels'], t['ledBy'])
        led = t['ledBy'] or 'Led in person by Mesut or Özlem, depending on your dates. Both guide in English and 中文. (default text)'
        if t['unit'] == 'group' and not t['hotels'] and not any('flight' in x.lower() for x in t['included']) and (
                ('guideDay' in t['includedKeys'] and t['price'] in (250, 450)) or (t['slug'] == 'istanbul-2-day-private-guide' and t['price'] == 480)):
            cur = 'WellXplore rate (code note) – re-confirm'  # guide $250/day, +$200 car, 2 days $480
        elif [c for c in comp if c not in ('Vehicle / driver',)] or t['ledBy']:
            cur = 'Supplier-dependent estimate'
        else:
            cur = 'Estimate (placeholder)'
        checks = []
        if t['offer']: checks.append(f"Discount of {t['offer']['discount']}% advertised on an unconfirmed price")
        if t['unit'] == 'group' and t['hotels']: checks.append('Priced per group but includes hotels: hotel cost changes with the number of guests')
        if any('Entrance fees' in s for s in t['included']): checks.append('Entrance fees included in price: check ticket costs are covered')
        if any('full refund' in s or 'fully refunded' in s for s in t['important']): checks.append('Balloon full-refund wording (flagged, supplier verification pending)')
        if any('Children under 2' in s for s in t['important']): checks.append('Child pricing promise shown')
        if not t['ledBy']: checks.append('Shows "Led in person by Mesut or Özlem": confirm for this tour')
        if any('Chinese' in s for s in t['included']) and t['ledBy']: checks.append('Chinese-speaking partner guide promised: confirm availability')
        if any('24/7' in s for s in t['included']): checks.append('24/7 assistance promised')
        if any('No jewellery' in s for s in t['important'] + t['included']): checks.append('No-shopping-stop promise with partner: confirm')
        if any('Domestic flights' in s for s in t['included']): checks.append('Flights included: fares change by date')
        prio = 'P1' if (t['featured'] or t['offer'] or cur.startswith('WellXplore')) else ('P2' if (t['days'] > 1 or 'Balloon operator' in comp) else 'P3')
        offer = f"-{t['offer']['discount']}% until {t['offer']['validUntil']} → {money(round(t['price'] * (1 - t['offer']['discount'] / 100) / 5) * 5)}" if t['offer'] else ''
        rows.append([prio, t['slug'], t['title'], BASE + f"tours/{t['slug']}/", t['file'], t['category'], t['type'], f"{t['days']} d / {t['nights']} n", t['destinations'],
                     t['price'], 'per ' + t['unit'], offer, t['maxGroup'], t['minTravellers'], led, ', '.join(comp), FILE_NOTE.get(t['file'], ''), cur,
                     'Yes – EN & ZH tour page, cards, search' + (', homepage (featured)' if t['featured'] else ''), '; '.join(checks),
                     None, None, None, None, None, None, None, None, None])
    rows.sort(key=lambda r: (r[0], r[4], r[1]))
    return rows

TH = ['Priority', 'Tour ID (page address)', 'Tour name (EN)', 'Live page (EN)', 'Source file', 'Category', 'Service type', 'Duration', 'Destinations',
      'Price shown (USD)', 'Unit shown', 'Offer shown', 'Max guests (site)', 'Min travellers (site)', 'Guide shown', 'Supplier components (detected)', 'Price basis (code note)', 'Current status (from code)',
      'Visible to customers', 'Checks', 'Your status', 'Your price (USD)', 'Your unit', 'Your max guests', 'Price valid until', 'Supplier / price source', 'Notes',
      'Visible but unconfirmed?', 'Change vs website']
ws = wb.create_sheet('Tours')
rows = tour_rows()
write_sheet(ws, TH, rows, [8, 30, 36, 22, 16, 11, 10, 10, 18, 10, 11, 18, 9, 9, 30, 24, 34, 20, 20, 44, 16, 11, 11, 10, 12, 20, 24, 16, 12], input_cols=range(21, 28), formula_cols=(28, 29),
            notes={'Supplier components (detected)': 'Detected automatically from the inclusions and guide text. Check it.', 'Visible but unconfirmed?': 'Calculated: Yes until you set Your status to Confirmed.'})
for r in range(2, ws.max_row + 1):
    ws.cell(r, 28, f'=IF(U{r}="Confirmed","No",IF(U{r}="Custom quotation","No price to show","Yes – unconfirmed"))')
    ws.cell(r, 29, f'=IF(OR(V{r}="",J{r}=""),"",V{r}-J{r})'); ws.cell(r, 29).number_format = '$#,##0;-$#,##0;-'
    ws.cell(r, 10).number_format = '$#,##0'; ws.cell(r, 22).number_format = '$#,##0'; ws.cell(r, 25).number_format = 'd mmm yyyy'
    ws.cell(r, 4).hyperlink = ws.cell(r, 4).value; ws.cell(r, 4).font = Font(name=FONT, size=9, color='1D6F6B', underline='single')
dv_list(ws, STATUS, f'U2:U{ws.max_row}'); dv_list(ws, UNITS, f'W2:W{ws.max_row}'); priority_fill(ws)
tours_n = ws.max_row

# ------------------------------------------------------------------ Experiences
AH = ['Priority', 'Experience ID (page address)', 'Experience name (EN)', 'Live page (EN)', 'Source file', 'Category', 'Destination', 'Hours',
      'Price shown (USD)', 'Unit shown', 'Price options shown', 'Offer shown', 'Includes (as shown)', 'Supplier components (detected)', 'Price basis (code note)', 'Current status (from code)', 'Visible to customers', 'Checks',
      'Your status', 'Your price (USD)', 'Your unit', 'Your max guests', 'Price valid until', 'Supplier / price source', 'Notes', 'Visible but unconfirmed?', 'Change vs website']
arows = []
for a in A:
    comp = components(a['includes'], a['title'] + ' ' + a['category'])
    cur = 'Supplier-dependent estimate' if (a['file'] != 'activities.ts' or [c for c in comp if c not in ('Vehicle / driver',)]) else 'Estimate (placeholder)'
    checks = []
    if any('fully refunded' in s or 'refund' in s for s in a['goodToKnow']): checks.append('Refund wording (flagged, supplier verification pending)')
    if any('ntrance' in s for s in a['includes']): checks.append('Entrance fees included in price: check ticket costs are covered')
    if any('insurance' in s.lower() for s in a['includes']): checks.append('"Activity insurance" included: confirm the operator provides it')
    if a['offer']: checks.append('Discount advertised on an unconfirmed price')
    prio = 'P1' if (a['featured'] or a['offer']) else ('P2' if a['category'] == 'balloon' or cur.startswith('Supplier') else 'P3')
    opts = '; '.join(f"{o['hours']} h: {money(o['price'])}" for o in a['options']) if a['options'] else ''
    arows.append([prio, a['slug'], a['title'], BASE + f"activities/{a['slug']}/", a['file'], a['category'], a['destination'], a['hours'], a['price'], 'per ' + a['unit'], opts,
                  (f"-{a['offer']['discount']}% until {a['offer']['validUntil']}" if a['offer'] else ''), '; '.join(a['includes']), ', '.join(comp), FILE_NOTE.get(a['file'], ''), cur,
                  'Yes – EN & ZH page, cards' + (', homepage (featured)' if a['featured'] else ''), '; '.join(checks), None, None, None, None, None, None, None, None, None])
arows.sort(key=lambda r: (r[0], r[4], r[1]))
wa = wb.create_sheet('Experiences')
write_sheet(wa, AH, arows, [8, 30, 34, 22, 18, 11, 11, 7, 10, 10, 18, 14, 40, 22, 30, 20, 18, 38, 16, 11, 11, 10, 12, 20, 24, 16, 12], input_cols=range(19, 26), formula_cols=(26, 27))
for r in range(2, wa.max_row + 1):
    wa.cell(r, 26, f'=IF(S{r}="Confirmed","No",IF(S{r}="Custom quotation","No price to show","Yes – unconfirmed"))')
    wa.cell(r, 27, f'=IF(OR(T{r}="",I{r}=""),"",T{r}-I{r})'); wa.cell(r, 27).number_format = '$#,##0;-$#,##0;-'
    wa.cell(r, 9).number_format = '$#,##0'; wa.cell(r, 20).number_format = '$#,##0'; wa.cell(r, 23).number_format = 'd mmm yyyy'
    wa.cell(r, 4).hyperlink = wa.cell(r, 4).value; wa.cell(r, 4).font = Font(name=FONT, size=9, color='1D6F6B', underline='single')
dv_list(wa, STATUS, f'S2:S{wa.max_row}'); dv_list(wa, UNITS, f'U2:U{wa.max_row}'); priority_fill(wa)

# ------------------------------------------------------------------ Per-group capacity
CH = ['Priority', 'Tour ID', 'Tour name (EN)', 'Price shown (USD)', 'Max guests (site data)', 'Where the capacity is shown', 'Capacity basis (code note)', 'Includes vehicle?', 'Includes hotels?', 'Check',
      'Your max guests', 'Vehicle used / notes', 'Price for more guests?']
crow = []
for t in T:
    if t['unit'] != 'group': continue
    veh = any(k in ' '.join(t['included']).lower() for k in ('vehicle', 'car with driver', 'transfer', 'pickup'))
    basis = {'tours-photo.ts': 'File note: up to 4 people in the photos', 'tours-d400.ts': 'File note: whole car, up to 6'}.get(t['file'], 'File note: whole private party, up to 6' if t['file'] != 'tours.ts' else 'Code note: guide day for up to 6 guests')
    chk = []
    if t['hotels']: chk.append('Hotels included in a per-group price: price per group cannot stay fixed for 1–6 guests')
    if not veh and t['maxGroup'] and t['maxGroup'] > 4: chk.append('No vehicle included: on foot / public transport with up to %d guests' % t['maxGroup'])
    if any('Groups of more than 6' in s for s in t['excluded'] + t['important']): chk.append('States "groups of more than 6: price on request"')
    if not any('Groups of more than' in s for s in t['excluded'] + t['important']): chk.append('No statement about larger groups')
    prio = 'P1' if t['hotels'] or t['featured'] else 'P2'
    crow.append([prio, t['slug'], t['title'], t['price'], t['maxGroup'], 'Tour page: "Group size: Up to %s guests". NOT shown on cards next to "per group".' % t['maxGroup'], basis, 'Yes' if veh else 'No', 'Yes' if t['hotels'] else 'No', '; '.join(chk), None, None, None])
crow.sort(key=lambda r: (r[0], r[1]))
wc = wb.create_sheet('Per-group capacity')
write_sheet(wc, CH, crow, [8, 34, 38, 10, 10, 30, 26, 9, 9, 46, 10, 26, 22], input_cols=(11, 12, 13))
for r in range(2, wc.max_row + 1): wc.cell(r, 4).number_format = '$#,##0'
priority_fill(wc)

# ------------------------------------------------------------------ Departures
DH = ['Priority', 'Tour ID', 'Tour name (EN)', 'Service type', 'Text shown on the tour page', 'Min travellers (site)', 'Max guests (site)', 'What it means in practice (assessment)', 'Genuinely guaranteed?', 'Minimum guests to run', 'Wording to use', 'Notes']
drow = [['P1', '(homepage)', 'Homepage, tours section', '—', 'Guaranteed departures with hand-picked hotels, licensed guides and transfers included.', '', '', 'Applies to all tours shown; also implies hotels and transfers are included in every tour, which is not true for day tours.', None, None, None, None]]
for t in T:
    if t['type'] == 'group':
        ass = 'Scheduled small-group departure. Guaranteed only if it runs regardless of numbers; otherwise depends on the minimum (%s).' % (t['minTravellers'] or 'not stated')
        prio = 'P1'
    else:
        ass = 'Private / on-demand: the date is available on request, subject to guide, vehicle and hotel availability. "Guaranteed" is not an accurate description of a private tour.'
        prio = 'P2' if t['days'] > 1 else 'P3'
    drow.append([prio, t['slug'], t['title'], t['type'], dep_text(t['departures']), t['minTravellers'], t['maxGroup'], ass, None, None, None, None])
drow = [drow[0]] + sorted(drow[1:], key=lambda r: (r[0], r[1]))
wd = wb.create_sheet('Departures')
write_sheet(wd, DH, drow, [8, 32, 36, 9, 46, 10, 9, 50, 14, 11, 30, 22], input_cols=(9, 10, 11, 12))
dv_list(wd, ['Yes', 'No', 'Yes, with minimum', 'Private – on request'], f'I2:I{wd.max_row}'); priority_fill(wd)

# ------------------------------------------------------------------ Offers
OH = ['Priority', 'Tour ID', 'Tour name (EN)', 'Label shown', 'Original price shown (struck through)', 'Discount', 'Offer price shown', 'Valid until', 'Issue', 'Keep offer?', 'Confirmed original price', 'Confirmed discount', 'Resulting offer price', 'Notes']
orow = []
for t in T:
    if not t['offer']: continue
    o = t['offer']
    orow.append(['P1', t['slug'], t['title'], (o.get('label') or {}).get('en', 'Special offer'), t['price'], o['discount'] / 100, round(t['price'] * (1 - o['discount'] / 100) / 5) * 5, o['validUntil'],
                 'A "was / now" discount is a price claim. The original price is an unconfirmed placeholder, so the saving cannot be shown as fact.', None, None, None, None, None])
wo = wb.create_sheet('Offers')
write_sheet(wo, OH, orow, [8, 30, 36, 16, 14, 10, 12, 12, 48, 10, 14, 12, 14, 24], input_cols=(10, 11, 12, 14), formula_cols=(13,))
for r in range(2, wo.max_row + 1):
    for c in (5, 7, 11, 13): wo.cell(r, c).number_format = '$#,##0'
    for c in (6, 12): wo.cell(r, c).number_format = '0%'
    wo.cell(r, 13, f'=IF(OR(K{r}="",L{r}=""),"",ROUND(K{r}*(1-L{r})/5,0)*5)')
dv_list(wo, ['Yes', 'No', 'Change'], f'J2:J{wo.max_row}'); priority_fill(wo)

# ------------------------------------------------------------------ Claims
claims = json.load(open(sys.argv[3]))
KH = ['Priority', 'No.', 'Area', 'Claim as shown (EN)', 'Where it appears', 'How many products', 'Why it needs confirmation', 'Depends on', 'Your decision', 'Corrected wording / notes']
wk = wb.create_sheet('Claims to confirm')
write_sheet(wk, KH, [[c['p'], i + 1, c['area'], c['claim'], c['where'], c['n'], c['why'], c['dep'], None, None] for i, c in enumerate(claims)], [8, 5, 14, 46, 32, 10, 46, 20, 16, 34], input_cols=(9, 10), freeze='D2')
dv_list(wk, ['Confirmed as is', 'Change wording', 'Remove', 'Check with supplier'], f'I2:I{wk.max_row}'); priority_fill(wk)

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

# ------------------------------------------------------------------ Summary
sm = wb.create_sheet('Summary', 1)
sm.column_dimensions['A'].width = 44
for c in 'BCDE': sm.column_dimensions[c].width = 16
def H(r, vals):
    for i, v in enumerate(vals):
        c = sm.cell(r, i + 1, v); c.font = Font(name=FONT, bold=True, color='FFFFFF', size=10); c.fill = HEAD; c.border = BORDER
sm['A1'] = 'Summary (updates as you fill in the sheets)'; sm['A1'].font = Font(name=FONT, bold=True, size=14, color='7F5C22')
H(3, ['Products', 'Tours', 'Experiences', 'Transfers (extra)', 'Total'])
spec = [('Tours', 'U', 'AB', 'R'), ('Experiences', 'S', 'Z', 'P'), ('Transfers (extra)', 'M', 'P', 'L')]
def q(s): return f"'{s}'"
labels = [('Products with a price visible to customers', lambda s, st, vis, cur: f'=COUNTA({q(s)}!B2:B10000)'),
          ('Visible but not confirmed by you', lambda s, st, vis, cur: f'=COUNTIF({q(s)}!{vis}2:{vis}10000,"Yes – unconfirmed")'),
          ('Your status: Confirmed', lambda s, st, vis, cur: f'=COUNTIF({q(s)}!{st}2:{st}10000,"Confirmed")'),
          ('Your status: Estimated', lambda s, st, vis, cur: f'=COUNTIF({q(s)}!{st}2:{st}10000,"Estimated")'),
          ('Your status: Supplier-dependent', lambda s, st, vis, cur: f'=COUNTIF({q(s)}!{st}2:{st}10000,"Supplier-dependent")'),
          ('Your status: Custom quotation', lambda s, st, vis, cur: f'=COUNTIF({q(s)}!{st}2:{st}10000,"Custom quotation")'),
          ('Not yet reviewed', lambda s, st, vis, cur: f'=COUNTBLANK({q(s)}!{st}2:{st}' + str({'Tours': tours_n, 'Experiences': wa.max_row, 'Transfers (extra)': wx.max_row}[s]) + ')'),
          ('Code says: WellXplore rate (re-confirm)', lambda s, st, vis, cur: f'=COUNTIF({q(s)}!{cur}2:{cur}10000,"WellXplore rate*")'),
          ('Code says: Supplier-dependent estimate', lambda s, st, vis, cur: f'=COUNTIF({q(s)}!{cur}2:{cur}10000,"Supplier-dependent*")'),
          ('Code says: Estimate (placeholder)', lambda s, st, vis, cur: f'=COUNTIF({q(s)}!{cur}2:{cur}10000,"Estimate*")'),
          ('Priority P1 rows', lambda s, st, vis, cur: f'=COUNTIF({q(s)}!A2:A10000,"P1")' if s != 'Transfers (extra)' else '=0')]
for i, (lab, f) in enumerate(labels):
    r = 4 + i
    sm.cell(r, 1, lab).font = Font(name=FONT, size=10)
    for j, (s, st, vis, cur) in enumerate(spec):
        c = sm.cell(r, 2 + j, f(s, st, vis, cur)); c.font = Font(name=FONT, size=10); c.border = BORDER; c.fill = FORMULA
    c = sm.cell(r, 5, f'=SUM(B{r}:D{r})'); c.font = Font(name=FONT, size=10, bold=True); c.border = BORDER; c.fill = FORMULA
r0 = 4 + len(labels) + 1
H(r0, ['Other checks', 'Count', '', '', ''])
extra = [('Tours priced per group', f"=COUNTA('Per-group capacity'!B2:B1000)"),
         ('…of which include hotels (price cannot be fixed per group)', f"=COUNTIF('Per-group capacity'!I2:I1000,\"Yes\")"),
         ('Departure statements to review (incl. homepage)', f"=COUNTA(Departures!B2:B1000)"),
         ('…answered by you', f"=COUNTA(Departures!I2:I1000)"),
         ('Discounted offers advertised', f"=COUNTA(Offers!B2:B100)"),
         ('Commercial claims to confirm', f"=COUNTA('Claims to confirm'!D2:D1000)"),
         ('…P1 claims', f"=COUNTIF('Claims to confirm'!A2:A1000,\"P1\")"),
         ('…decided by you', f"=COUNTA('Claims to confirm'!I2:I1000)")]
for i, (lab, f) in enumerate(extra):
    r = r0 + 1 + i
    sm.cell(r, 1, lab).font = Font(name=FONT, size=10)
    c = sm.cell(r, 2, f); c.font = Font(name=FONT, size=10); c.border = BORDER; c.fill = FORMULA
wb.save(out)
print('saved', out, 'tours', len(rows), 'acts', len(arows), 'groups', len(crow), 'deps', len(drow), 'claims', len(claims), 'transfers', len(xrow))
