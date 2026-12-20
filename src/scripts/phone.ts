/**
 * Country-code picker for phone fields ([data-phone]).
 * The code is pre-selected from the visitor's time zone (then browser language), with no
 * network request; visitors can change it from a native list of every country.
 */

const DIAL =
  'AF93 AX358 AL355 DZ213 AS1 AD376 AO244 AI1 AG1 AR54 AM374 AW297 AU61 AT43 AZ994 BS1 BH973 BD880 BB1 BY375 BE32 BZ501 BJ229 BM1 BT975 BO591 BA387 BW267 BR55 IO246 VG1 BN673 BG359 BF226 BI257 KH855 CM237 CA1 CV238 KY1 CF236 TD235 CL56 CN86 CO57 KM269 CG242 CD243 CK682 CR506 CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1 DO1 EC593 EG20 SV503 GQ240 ER291 EE372 SZ268 ET251 FK500 FO298 FJ679 FI358 FR33 GF594 PF689 GA241 GM220 GE995 DE49 GH233 GI350 GR30 GL299 GD1 GP590 GU1 GT502 GG44 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IE353 IM44 IL972 IT39 JM1 JP81 JE44 JO962 KZ7 KE254 KI686 XK383 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 YT262 MX52 FM691 MD373 MC377 MN976 ME382 MS1 MA212 MZ258 MM95 NA264 NR674 NP977 NL31 NC687 NZ64 NI505 NE227 NG234 NU683 KP850 MK389 MP1 NO47 OM968 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 PR1 QA974 RE262 RO40 RU7 RW250 BL590 SH290 KN1 LC1 MF590 PM508 VC1 WS685 SM378 ST239 SA966 SN221 RS381 SC248 SL232 SG65 SX1 SK421 SI386 SB677 SO252 ZA27 KR82 SS211 ES34 LK94 SD249 SR597 SE46 CH41 SY963 TW886 TJ992 TZ255 TH66 TL670 TG228 TO676 TT1 TN216 TR90 TM993 TC1 TV688 UG256 UA380 AE971 GB44 US1 UY598 UZ998 VU678 VA39 VE58 VN84 VI1 WF681 YE967 ZM260 ZW263';
const CODES = new Map(DIAL.split(' ').map((s) => [s.slice(0, 2), s.slice(2)] as const));
/** Which country a typed "+code" most likely means when several share it. */
const MAIN: Record<string, string> = { '1': 'US', '7': 'RU', '44': 'GB', '39': 'IT', '358': 'FI', '590': 'GP', '262': 'RE', '61': 'AU', '47': 'NO' };
/** Countries whose numbers keep their leading 0 after the country code. */
const KEEP_ZERO = new Set(['IT', 'SM', 'VA']);

/** Time zone → country, for the zones visitors are likely to be in. */
const TZ: Record<string, string> = Object.fromEntries(
  (
    'Istanbul:TR London:GB Dublin:IE Lisbon:PT Madrid:ES Paris:FR Brussels:BE Amsterdam:NL Luxembourg:LU Berlin:DE Zurich:CH Vienna:AT Rome:IT Malta:MT ' +
    'Copenhagen:DK Oslo:NO Stockholm:SE Helsinki:FI Tallinn:EE Riga:LV Vilnius:LT Warsaw:PL Prague:CZ Bratislava:SK Budapest:HU Ljubljana:SI Zagreb:HR ' +
    'Belgrade:RS Sarajevo:BA Podgorica:ME Skopje:MK Tirane:AL Sofia:BG Bucharest:RO Chisinau:MD Kiev:UA Kyiv:UA Minsk:BY Moscow:RU Athens:GR Nicosia:CY ' +
    'Monaco:MC Andorra:AD Gibraltar:GI Reykjavik:IS Samara:RU Volgograd:RU Kaliningrad:RU Simferopol:UA Guernsey:GG Jersey:JE Isle_of_Man:IM'
  ).split(' ').map((p) => ['Europe/' + p.split(':')[0], p.split(':')[1]])
    .concat(
      (
        'Dubai:AE Riyadh:SA Qatar:QA Bahrain:BH Kuwait:KW Muscat:OM Baghdad:IQ Tehran:IR Amman:JO Beirut:LB Damascus:SY Jerusalem:IL Tel_Aviv:IL Gaza:PS Hebron:PS ' +
        'Baku:AZ Tbilisi:GE Yerevan:AM Almaty:KZ Astana:KZ Qyzylorda:KZ Aqtobe:KZ Aqtau:KZ Oral:KZ Tashkent:UZ Samarkand:UZ Bishkek:KG Dushanbe:TJ Ashgabat:TM ' +
        'Karachi:PK Kabul:AF Kolkata:IN Calcutta:IN Kathmandu:NP Dhaka:BD Thimphu:BT Colombo:LK Yangon:MM Bangkok:TH Ho_Chi_Minh:VN Saigon:VN Phnom_Penh:KH ' +
        'Vientiane:LA Kuala_Lumpur:MY Kuching:MY Singapore:SG Jakarta:ID Makassar:ID Jayapura:ID Pontianak:ID Manila:PH Brunei:BN Dili:TL Shanghai:CN Urumqi:CN ' +
        'Chongqing:CN Harbin:CN Hong_Kong:HK Macau:MO Taipei:TW Seoul:KR Pyongyang:KP Tokyo:JP Ulaanbaatar:MN Hovd:MN Yekaterinburg:RU Omsk:RU Novosibirsk:RU ' +
        'Krasnoyarsk:RU Irkutsk:RU Yakutsk:RU Vladivostok:RU Magadan:RU Kamchatka:RU Aden:YE Famagusta:CY Nicosia:CY'
      ).split(' ').map((p) => ['Asia/' + p.split(':')[0], p.split(':')[1]]),
      (
        'Cairo:EG Casablanca:MA Algiers:DZ Tunis:TN Tripoli:LY Khartoum:SD Juba:SS Addis_Ababa:ET Nairobi:KE Kampala:UG Dar_es_Salaam:TZ Kigali:RW Lagos:NG ' +
        'Accra:GH Abidjan:CI Dakar:SN Bamako:ML Conakry:GN Freetown:SL Monrovia:LR Lome:TG Porto-Novo:BJ Niamey:NE Ndjamena:TD Douala:CM Libreville:GA ' +
        'Kinshasa:CD Lubumbashi:CD Brazzaville:CG Luanda:AO Lusaka:ZM Harare:ZW Maputo:MZ Johannesburg:ZA Windhoek:NA Gaborone:BW Maseru:LS Mbabane:SZ ' +
        'Blantyre:MW Mogadishu:SO Djibouti:DJ Asmara:ER Ouagadougou:BF Nouakchott:MR Banjul:GM Bissau:GW Malabo:GQ Bujumbura:BI Sao_Tome:ST'
      ).split(' ').map((p) => ['Africa/' + p.split(':')[0], p.split(':')[1]]),
      (
        'New_York:US Chicago:US Denver:US Phoenix:US Los_Angeles:US Anchorage:US Detroit:US Boise:US Indiana/Indianapolis:US Kentucky/Louisville:US ' +
        'Toronto:CA Vancouver:CA Edmonton:CA Winnipeg:CA Halifax:CA St_Johns:CA Regina:CA Montreal:CA Mexico_City:MX Cancun:MX Tijuana:MX Monterrey:MX ' +
        'Guatemala:GT El_Salvador:SV Tegucigalpa:HN Managua:NI Costa_Rica:CR Panama:PA Havana:CU Jamaica:JM Port-au-Prince:HT Santo_Domingo:DO Puerto_Rico:PR ' +
        'Bogota:CO Caracas:VE Lima:PE Guayaquil:EC La_Paz:BO Santiago:CL Sao_Paulo:BR Manaus:BR Fortaleza:BR Recife:BR Bahia:BR Belem:BR ' +
        'Argentina/Buenos_Aires:AR Buenos_Aires:AR Montevideo:UY Asuncion:PY Paramaribo:SR Guyana:GY Cayenne:GF Barbados:BB Port_of_Spain:TT Nassau:BS'
      ).split(' ').map((p) => ['America/' + p.split(':')[0], p.split(':')[1]]),
      (
        'Sydney:AU Melbourne:AU Brisbane:AU Perth:AU Adelaide:AU Darwin:AU Hobart:AU'
      ).split(' ').map((p) => ['Australia/' + p.split(':')[0], p.split(':')[1]]),
      [['Pacific/Auckland', 'NZ'], ['Pacific/Fiji', 'FJ'], ['Pacific/Honolulu', 'US'], ['Pacific/Guam', 'GU'], ['Pacific/Port_Moresby', 'PG'], ['Pacific/Tahiti', 'PF'],
       ['Pacific/Noumea', 'NC'], ['Indian/Maldives', 'MV'], ['Indian/Mauritius', 'MU'], ['Indian/Reunion', 'RE'], ['Indian/Mahe', 'SC'], ['Indian/Antananarivo', 'MG'],
       ['Atlantic/Reykjavik', 'IS'], ['Atlantic/Canary', 'ES'], ['Atlantic/Madeira', 'PT'], ['Atlantic/Azores', 'PT'], ['Atlantic/Bermuda', 'BM']],
    ),
);

const flag = (cc: string) => String.fromCodePoint(...[...cc].map((c) => 0x1f1a5 + c.charCodeAt(0)));

/** Best guess at the visitor's country: time zone first, then the browser language's region. */
export function guessCountry(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TZ[tz]) return TZ[tz];
  } catch { /* ignore */ }
  for (const lang of navigator.languages ?? [navigator.language]) {
    const region = lang.split(/[-_]/)[1]?.toUpperCase();
    if (region && CODES.has(region)) return region;
  }
  return '';
}

/** The number as the company should see it: "+90 532 000 00 00". */
export function fullPhone(input: HTMLInputElement): string {
  const v = input.value.trim();
  if (!v) return '';
  if (v.startsWith('+')) return v;
  if (v.startsWith('00')) return '+' + v.slice(2).trim();
  const cc = input.dataset.country ?? '';
  const dial = CODES.get(cc);
  if (!dial) return v;
  return `+${dial} ${KEEP_ZERO.has(cc) ? v : v.replace(/^0+/, '')}`;
}

/** Country whose code a typed international number starts with. */
function countryOf(number: string): string {
  const digits = number.replace(/^(\+|00)/, '').replace(/\D/g, '');
  for (let len = 4; len >= 1; len--) {
    const code = digits.slice(0, len);
    if (MAIN[code]) return MAIN[code];
    for (const [cc, dial] of CODES) if (dial === code) return cc;
  }
  return '';
}

export function initPhoneFields(lang: string, label: string) {
  const inputs = document.querySelectorAll<HTMLInputElement>('input[data-phone]');
  if (!inputs.length) return;
  let names: Intl.DisplayNames | null = null;
  try { names = new Intl.DisplayNames([lang === 'zh' ? 'zh-Hans' : lang], { type: 'region' }); } catch { /* old browser */ }
  const name = (cc: string) => (cc === 'XK' && lang !== 'zh' ? 'Kosovo' : names?.of(cc) ?? cc);
  const list = [...CODES.keys()].map((cc) => ({ cc, n: name(cc) })).sort((a, b) => a.n.localeCompare(b.n, lang));
  const guess = guessCountry();

  inputs.forEach((input) => {
    if (input.closest('.phone-group')) return;
    const group = document.createElement('div');
    group.className = 'phone-group';
    const cc = document.createElement('div');
    cc.className = 'phone-cc input';
    const shown = document.createElement('span');
    shown.setAttribute('aria-hidden', 'true');
    const select = document.createElement('select');
    select.setAttribute('aria-label', label);
    select.dataset.noSummary = '';
    select.add(new Option(`🌐 ${label}`, ''));
    list.forEach(({ cc: c, n }) => select.add(new Option(`${flag(c)} ${n} (+${CODES.get(c)})`, c)));
    cc.append(shown, select);
    input.replaceWith(group);
    group.append(cc, input);

    const set = (c: string) => {
      select.value = c;
      input.dataset.country = c;
      shown.textContent = c ? `${flag(c)} +${CODES.get(c)}` : '🌐 +';
    };
    set(guess);
    select.addEventListener('change', () => { set(select.value); input.focus(); });
    // A pasted or typed international number moves the picker to its country.
    input.addEventListener('input', () => {
      const v = input.value.trim();
      if (!/^(\+|00)\d/.test(v)) return;
      const c = countryOf(v);
      if (c && CODES.get(c) !== CODES.get(input.dataset.country ?? '')) set(c);
    });
  });
}
