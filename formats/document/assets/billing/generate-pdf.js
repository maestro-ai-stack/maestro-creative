////////////////////////////////////////////////////////////////////////////////
// generate-pdf.js -- Billing document PDF generator
// Responsibility: Read JSON data + HTML template, render PDF via Playwright
// Inputs: --type (quote|invoice|sow), --data (JSON path), --output (PDF path)
// Outputs: A4 PDF file
////////////////////////////////////////////////////////////////////////////////

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 2) {
    const key = argv[i].replace(/^--/, '');
    args[key] = argv[i + 1];
  }
  return args;
}

function renderTemplate(html, data, css) {
  html = html.replace('{{CSS}}', css);

  let prev = '';
  while (prev !== html) {
    prev = html;
    html = html.replace(/\{\{#(\w+)\}\}([\s\S]*?)\{\{\/\1\}\}/g, (match, key, content) => {
      const val = data[key];
      if (val === undefined || val === null || val === false) return '';
      if (Array.isArray(val)) {
        if (val.length === 0) return '';
        return val.map(item => {
          if (typeof item === 'string' || typeof item === 'number') {
            return content.replace(/\{\{\.\}\}/g, String(item));
          }
          let rendered = content;
          for (const [k, v] of Object.entries(item)) {
            rendered = rendered.replace(new RegExp(`\\{\\{${k}\\}\\}`, 'g'), String(v));
          }
          return rendered;
        }).join('');
      }
      return content;
    });
  }

  html = html.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return data[key] !== undefined ? String(data[key]) : '';
  });

  // Typographic cleanup: double hyphen to en-dash (but not in CSS/HTML tags)
  html = html.replace(/>([^<]+)</g, (match, text) => {
    return '>' + text.replace(/--/g, '\u2013') + '<';
  });

  return html;
}

// CSS file mapping: each doc type can have its own CSS, fallback to base.css
const CSS_MAP = {
  invoice: 'invoice.css',
  quote: 'quote.css',
  sow: 'base.css',
};

async function main() {
  const args = parseArgs(process.argv);
  if (!args.type || !args.data || !args.output) {
    console.error('Usage: node generate-pdf.js --type quote|invoice|sow --data <json> --output <pdf>');
    process.exit(1);
  }

  const baseDir = path.join(__dirname, 'templates');

  // Load type-specific CSS (fallback to base.css)
  const cssFile = CSS_MAP[args.type] || 'base.css';
  const cssPath = path.join(baseDir, cssFile);
  const css = fs.existsSync(cssPath)
    ? fs.readFileSync(cssPath, 'utf-8')
    : fs.readFileSync(path.join(baseDir, 'base.css'), 'utf-8');

  const templateHtml = fs.readFileSync(path.join(baseDir, `${args.type}.html`), 'utf-8');
  const data = JSON.parse(fs.readFileSync(args.data, 'utf-8'));

  // Embed logo as base64 data URI
  const logoPath = path.join(baseDir, 'logo.png');
  if (fs.existsSync(logoPath)) {
    const logoB64 = fs.readFileSync(logoPath).toString('base64');
    data.logo_base64 = `data:image/png;base64,${logoB64}`;
  }

  // Auto-generate has_X flags for arrays
  for (const [k, v] of Object.entries(data)) {
    if (Array.isArray(v) && v.length > 0) {
      data[`has_${k}`] = true;
    }
  }

  const html = renderTemplate(templateHtml, data, css);

  fs.mkdirSync(path.dirname(path.resolve(args.output)), { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.pdf({
    path: args.output,
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: false,
    margin: { top: '0', bottom: '0', left: '0', right: '0' },
  });
  await browser.close();

  console.log(`Generated: ${args.output}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
