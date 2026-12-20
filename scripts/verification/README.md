# Price & claims verification workbook

Regenerates `docs/review/WellXplore_Price_and_Claims_Verification.xlsx` from the live data files.

```bash
npx esbuild scripts/verification/export-products.ts --bundle --platform=node --format=esm --outfile=/tmp/export.mjs
node /tmp/export.mjs /tmp/products.json
python3 scripts/verification/build-verification-xlsx.py /tmp/products.json docs/review/WellXplore_Price_and_Claims_Verification.xlsx scripts/verification/claims.json
```

Needs Python with openpyxl. After building, recalculate once with LibreOffice so formula results are stored in the file.

`claims.json` is the hand-curated list of commercial claims (Claims to confirm sheet). Regenerating overwrites
any answers typed into the workbook, so keep the filled-in copy separately.
