/**
 * email/commands.ts — HTML email template generation
 *
 * Generates self-contained, inline-CSS HTML emails compatible with:
 *   Gmail, Apple Mail, Outlook (table-based layout)
 *
 * Template types: newsletter, announcement, transactional, invite
 */

import fs from 'node:fs';
import path from 'node:path';
import { parseHandbookArgs, fatal, info, success } from '../../cli/lib/args';
import { loadStyle, getStyleCSS, getStyleFonts } from '../../core/style-loader';

type TemplateType = 'newsletter' | 'announcement' | 'transactional' | 'invite';

const TEMPLATES: TemplateType[] = ['newsletter', 'announcement', 'transactional', 'invite'];

/* ---------- style helpers ---------- */

interface StyleVars {
  accent: string;
  accentSecondary: string;
  paper: string;
  ink: string;
  inkLight: string;
  fontBody: string;
  fontHeading: string;
}

function extractVar(css: string, name: string, fallback: string): string {
  const re = new RegExp(`--${name}\\s*:\\s*([^;]+);`);
  const m = css.match(re);
  return m ? m[1].trim() : fallback;
}

function parseStyleVars(cssBlock: string): StyleVars {
  return {
    accent:          extractVar(cssBlock, 'accent', '#2563eb'),
    accentSecondary: extractVar(cssBlock, 'accent-secondary', '#1e40af'),
    paper:           extractVar(cssBlock, 'paper', '#ffffff'),
    ink:             extractVar(cssBlock, 'ink', '#1a1a1a'),
    inkLight:        extractVar(cssBlock, 'ink-light', '#6b7280'),
    fontBody:        extractVar(cssBlock, 'font-body', 'Georgia, serif'),
    fontHeading:     extractVar(cssBlock, 'font-heading', 'Georgia, serif'),
  };
}

function fontsImport(slug: string): string {
  const families = getStyleFonts(slug);
  if (!families) return '';
  return `<link href="https://fonts.googleapis.com/css2?family=${families}&display=swap" rel="stylesheet">`;
}

/* ---------- shared fragments ---------- */

function doctype(): string {
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en" xml:lang="en">`;
}

function headBlock(title: string, preheader: string, fontLink: string, v: StyleVars): string {
  return `<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no" />
  <title>${title}</title>
  ${fontLink}
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    /* Reset */
    body, table, td, p, a, li { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
    body { margin: 0; padding: 0; width: 100% !important; }

    /* Gmail responsive */
    @media only screen and (max-width: 620px) {
      .container { width: 100% !important; }
      .mobile-full { width: 100% !important; display: block !important; }
      .mobile-pad { padding-left: 20px !important; padding-right: 20px !important; }
      .mobile-hide { display: none !important; }
      .mobile-text-center { text-align: center !important; }
    }

    /* Dark mode */
    @media (prefers-color-scheme: dark) {
      .body-bg { background-color: #1a1a1a !important; }
      .content-bg { background-color: #2d2d2d !important; }
      .dark-text { color: #e5e5e5 !important; }
      .dark-text-light { color: #a3a3a3 !important; }
      .dark-border { border-color: #404040 !important; }
    }
  </style>
</head>
<body class="body-bg" style="margin:0;padding:0;background-color:#f4f4f5;font-family:${v.fontBody};">
  <!-- Preheader (hidden preview text) -->
  <div style="display:none;font-size:1px;color:#f4f4f5;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
    ${preheader}&#847; &#847; &#847; &#847; &#847; &#847; &#847; &#847; &#847;
  </div>`;
}

function wrapperStart(): string {
  return `
  <!-- Outer wrapper -->
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f4f4f5;" class="body-bg">
    <tr>
      <td align="center" style="padding:40px 10px;">
        <!-- 600px container -->
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="600" class="container" style="max-width:600px;width:100%;">`;
}

function wrapperEnd(): string {
  return `
        </table>
        <!-- /container -->
      </td>
    </tr>
  </table>`;
}

function footerBlock(companyName: string, v: StyleVars): string {
  return `
          <!-- Footer -->
          <tr>
            <td style="padding:30px 40px;background-color:#f9fafb;border-top:1px solid #e5e7eb;" class="content-bg dark-border mobile-pad">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="font-family:${v.fontBody};font-size:12px;line-height:18px;color:#9ca3af;" class="dark-text-light mobile-text-center">
                    <p style="margin:0 0 8px;">&copy; ${new Date().getFullYear()} ${companyName}. All rights reserved.</p>
                    <p style="margin:0 0 8px;">123 Street Name, City, State 00000</p>
                    <p style="margin:0;">
                      <a href="{{UNSUBSCRIBE_URL}}" style="color:#9ca3af;text-decoration:underline;">Unsubscribe</a>
                      &nbsp;&middot;&nbsp;
                      <a href="{{PREFERENCES_URL}}" style="color:#9ca3af;text-decoration:underline;">Email preferences</a>
                      &nbsp;&middot;&nbsp;
                      <a href="{{VIEW_IN_BROWSER_URL}}" style="color:#9ca3af;text-decoration:underline;">View in browser</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>`;
}

function ctaButton(label: string, v: StyleVars): string {
  return `
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin:0 auto;">
                      <tr>
                        <td align="center" style="border-radius:6px;background-color:${v.accent};">
                          <!--[if mso]>
                          <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="{{CTA_URL}}" style="height:48px;v-text-anchor:middle;width:220px;" arcsize="13%" strokecolor="${v.accent}" fillcolor="${v.accent}">
                            <w:anchorlock/>
                            <center style="color:#ffffff;font-family:${v.fontBody};font-size:16px;font-weight:bold;">
                              ${label}
                            </center>
                          </v:roundrect>
                          <![endif]-->
                          <!--[if !mso]><!-->
                          <a href="{{CTA_URL}}" target="_blank" style="display:inline-block;padding:14px 36px;font-family:${v.fontBody};font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:6px;background-color:${v.accent};line-height:1;">
                            ${label}
                          </a>
                          <!--<![endif]-->
                        </td>
                      </tr>
                    </table>`;
}

/* ---------- template builders ---------- */

function buildNewsletter(title: string, v: StyleVars, fontLink: string): string {
  return `${doctype()}
${headBlock(title, `${title} — Your weekly roundup of what matters.`, fontLink, v)}
${wrapperStart()}
          <!-- Header with logo -->
          <tr>
            <td style="padding:30px 40px;background-color:${v.accent};border-radius:8px 8px 0 0;" class="mobile-pad">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="font-family:${v.fontHeading};font-size:24px;font-weight:bold;color:#ffffff;line-height:1.2;">
                    ${title}
                  </td>
                  <td align="right" style="font-family:${v.fontBody};font-size:13px;color:rgba(255,255,255,0.8);">
                    {{ISSUE_DATE}}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero image -->
          <tr>
            <td style="padding:0;">
              <img src="{{HERO_IMAGE_URL}}" alt="{{HERO_IMAGE_ALT}}" width="600" style="width:100%;height:auto;display:block;border:0;" />
            </td>
          </tr>

          <!-- Content block 1 -->
          <tr>
            <td style="padding:32px 40px;background-color:#ffffff;" class="content-bg mobile-pad">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <h2 style="margin:0 0 12px;font-family:${v.fontHeading};font-size:20px;font-weight:bold;color:${v.ink};line-height:1.3;" class="dark-text">
                      {{ARTICLE_1_TITLE}}
                    </h2>
                    <p style="margin:0 0 16px;font-family:${v.fontBody};font-size:15px;line-height:1.6;color:${v.inkLight};" class="dark-text-light">
                      {{ARTICLE_1_EXCERPT}}
                    </p>
                    <a href="{{ARTICLE_1_URL}}" style="font-family:${v.fontBody};font-size:14px;font-weight:600;color:${v.accent};text-decoration:none;">
                      Read more &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 40px;background-color:#ffffff;" class="content-bg mobile-pad">
              <div style="border-top:1px solid #e5e7eb;" class="dark-border"></div>
            </td>
          </tr>

          <!-- Content block 2 -->
          <tr>
            <td style="padding:32px 40px;background-color:#ffffff;" class="content-bg mobile-pad">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <h2 style="margin:0 0 12px;font-family:${v.fontHeading};font-size:20px;font-weight:bold;color:${v.ink};line-height:1.3;" class="dark-text">
                      {{ARTICLE_2_TITLE}}
                    </h2>
                    <p style="margin:0 0 16px;font-family:${v.fontBody};font-size:15px;line-height:1.6;color:${v.inkLight};" class="dark-text-light">
                      {{ARTICLE_2_EXCERPT}}
                    </p>
                    <a href="{{ARTICLE_2_URL}}" style="font-family:${v.fontBody};font-size:14px;font-weight:600;color:${v.accent};text-decoration:none;">
                      Read more &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 40px;background-color:#ffffff;" class="content-bg mobile-pad">
              <div style="border-top:1px solid #e5e7eb;" class="dark-border"></div>
            </td>
          </tr>

          <!-- Content block 3 -->
          <tr>
            <td style="padding:32px 40px;background-color:#ffffff;" class="content-bg mobile-pad">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <h2 style="margin:0 0 12px;font-family:${v.fontHeading};font-size:20px;font-weight:bold;color:${v.ink};line-height:1.3;" class="dark-text">
                      {{ARTICLE_3_TITLE}}
                    </h2>
                    <p style="margin:0 0 16px;font-family:${v.fontBody};font-size:15px;line-height:1.6;color:${v.inkLight};" class="dark-text-light">
                      {{ARTICLE_3_EXCERPT}}
                    </p>
                    <a href="{{ARTICLE_3_URL}}" style="font-family:${v.fontBody};font-size:14px;font-weight:600;color:${v.accent};text-decoration:none;">
                      Read more &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td align="center" style="padding:24px 40px 32px;background-color:#ffffff;" class="content-bg mobile-pad">
${ctaButton('View all articles', v)}
            </td>
          </tr>

${footerBlock(title, v)}
${wrapperEnd()}
</body>
</html>`;
}

function buildAnnouncement(title: string, v: StyleVars, fontLink: string): string {
  return `${doctype()}
${headBlock(title, `${title} — Big news inside.`, fontLink, v)}
${wrapperStart()}
          <!-- Hero banner -->
          <tr>
            <td style="padding:0;border-radius:8px 8px 0 0;overflow:hidden;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:${v.accent};background-image:linear-gradient(135deg, ${v.accent} 0%, ${v.accentSecondary} 100%);">
                <tr>
                  <td style="padding:60px 40px;" class="mobile-pad">
                    <h1 style="margin:0 0 12px;font-family:${v.fontHeading};font-size:32px;font-weight:bold;color:#ffffff;line-height:1.2;">
                      {{HEADLINE}}
                    </h1>
                    <p style="margin:0;font-family:${v.fontBody};font-size:16px;line-height:1.5;color:rgba(255,255,255,0.9);">
                      {{SUBHEADLINE}}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;background-color:#ffffff;" class="content-bg mobile-pad">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <p style="margin:0 0 20px;font-family:${v.fontBody};font-size:16px;line-height:1.7;color:${v.ink};" class="dark-text">
                      {{BODY_PARAGRAPH_1}}
                    </p>
                    <p style="margin:0 0 32px;font-family:${v.fontBody};font-size:16px;line-height:1.7;color:${v.ink};" class="dark-text">
                      {{BODY_PARAGRAPH_2}}
                    </p>
                  </td>
                </tr>
                <tr>
                  <td align="center">
${ctaButton('Learn more', v)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

${footerBlock(title, v)}
${wrapperEnd()}
</body>
</html>`;
}

function buildTransactional(title: string, v: StyleVars, fontLink: string): string {
  return `${doctype()}
${headBlock(title, `Your receipt from ${title}.`, fontLink, v)}
${wrapperStart()}
          <!-- Header -->
          <tr>
            <td style="padding:30px 40px;background-color:#ffffff;border-radius:8px 8px 0 0;border-bottom:1px solid #e5e7eb;" class="content-bg dark-border mobile-pad">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="font-family:${v.fontHeading};font-size:22px;font-weight:bold;color:${v.ink};line-height:1;" class="dark-text">
                    ${title}
                  </td>
                  <td align="right" style="font-family:${v.fontBody};font-size:13px;color:${v.inkLight};" class="dark-text-light">
                    {{DATE}}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Confirmation message -->
          <tr>
            <td style="padding:32px 40px;background-color:#ffffff;" class="content-bg mobile-pad">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <div style="text-align:center;margin-bottom:24px;">
                      <div style="display:inline-block;width:56px;height:56px;line-height:56px;border-radius:50%;background-color:#ecfdf5;text-align:center;font-size:28px;">
                        &#10003;
                      </div>
                    </div>
                    <h2 style="margin:0 0 8px;font-family:${v.fontHeading};font-size:22px;font-weight:bold;color:${v.ink};text-align:center;line-height:1.3;" class="dark-text">
                      {{CONFIRMATION_TITLE}}
                    </h2>
                    <p style="margin:0 0 24px;font-family:${v.fontBody};font-size:15px;line-height:1.6;color:${v.inkLight};text-align:center;" class="dark-text-light">
                      {{CONFIRMATION_MESSAGE}}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Order details -->
          <tr>
            <td style="padding:0 40px;background-color:#ffffff;" class="content-bg mobile-pad">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e5e7eb;border-radius:8px;" class="dark-border">
                <tr>
                  <td style="padding:16px 20px;border-bottom:1px solid #e5e7eb;" class="dark-border">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td style="font-family:${v.fontBody};font-size:13px;color:${v.inkLight};text-transform:uppercase;letter-spacing:0.05em;" class="dark-text-light">
                          Order number
                        </td>
                        <td align="right" style="font-family:${v.fontBody};font-size:14px;font-weight:600;color:${v.ink};" class="dark-text">
                          {{ORDER_NUMBER}}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <!-- Line item -->
                <tr>
                  <td style="padding:16px 20px;border-bottom:1px solid #e5e7eb;" class="dark-border">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td style="font-family:${v.fontBody};font-size:14px;color:${v.ink};" class="dark-text">
                          {{ITEM_NAME}} &times; {{ITEM_QTY}}
                        </td>
                        <td align="right" style="font-family:${v.fontBody};font-size:14px;color:${v.ink};" class="dark-text">
                          {{ITEM_PRICE}}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <!-- Total -->
                <tr>
                  <td style="padding:16px 20px;">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td style="font-family:${v.fontBody};font-size:14px;font-weight:bold;color:${v.ink};" class="dark-text">
                          Total
                        </td>
                        <td align="right" style="font-family:${v.fontBody};font-size:16px;font-weight:bold;color:${v.ink};" class="dark-text">
                          {{TOTAL}}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Action -->
          <tr>
            <td align="center" style="padding:32px 40px;background-color:#ffffff;" class="content-bg mobile-pad">
${ctaButton('View order', v)}
            </td>
          </tr>

          <!-- Help text -->
          <tr>
            <td style="padding:0 40px 32px;background-color:#ffffff;" class="content-bg mobile-pad">
              <p style="margin:0;font-family:${v.fontBody};font-size:13px;line-height:1.6;color:${v.inkLight};text-align:center;" class="dark-text-light">
                Questions? Reply to this email or contact <a href="mailto:{{SUPPORT_EMAIL}}" style="color:${v.accent};text-decoration:none;">{{SUPPORT_EMAIL}}</a>
              </p>
            </td>
          </tr>

${footerBlock(title, v)}
${wrapperEnd()}
</body>
</html>`;
}

function buildInvite(title: string, v: StyleVars, fontLink: string): string {
  return `${doctype()}
${headBlock(title, `You're invited — ${title}`, fontLink, v)}
${wrapperStart()}
          <!-- Header image -->
          <tr>
            <td style="padding:0;border-radius:8px 8px 0 0;overflow:hidden;">
              <img src="{{EVENT_IMAGE_URL}}" alt="{{EVENT_IMAGE_ALT}}" width="600" style="width:100%;height:auto;display:block;border:0;" />
            </td>
          </tr>

          <!-- Invitation body -->
          <tr>
            <td style="padding:40px;background-color:#ffffff;" class="content-bg mobile-pad">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <p style="margin:0 0 8px;font-family:${v.fontBody};font-size:14px;text-transform:uppercase;letter-spacing:0.08em;color:${v.accent};font-weight:600;">
                      You're invited
                    </p>
                    <h1 style="margin:0 0 20px;font-family:${v.fontHeading};font-size:28px;font-weight:bold;color:${v.ink};line-height:1.3;" class="dark-text">
                      {{EVENT_NAME}}
                    </h1>
                    <p style="margin:0 0 28px;font-family:${v.fontBody};font-size:16px;line-height:1.7;color:${v.inkLight};" class="dark-text-light">
                      {{EVENT_DESCRIPTION}}
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Event details card -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f9fafb;border-radius:8px;" class="content-bg">
                <tr>
                  <td style="padding:24px;">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                      <!-- Date -->
                      <tr>
                        <td width="28" valign="top" style="font-size:18px;padding-right:12px;">&#128197;</td>
                        <td style="padding-bottom:16px;">
                          <p style="margin:0 0 2px;font-family:${v.fontBody};font-size:14px;font-weight:600;color:${v.ink};" class="dark-text">
                            {{EVENT_DATE}}
                          </p>
                          <p style="margin:0;font-family:${v.fontBody};font-size:13px;color:${v.inkLight};" class="dark-text-light">
                            {{EVENT_TIME}}
                          </p>
                        </td>
                      </tr>
                      <!-- Location -->
                      <tr>
                        <td width="28" valign="top" style="font-size:18px;padding-right:12px;">&#128205;</td>
                        <td style="padding-bottom:16px;">
                          <p style="margin:0 0 2px;font-family:${v.fontBody};font-size:14px;font-weight:600;color:${v.ink};" class="dark-text">
                            {{EVENT_LOCATION}}
                          </p>
                          <p style="margin:0;font-family:${v.fontBody};font-size:13px;color:${v.inkLight};" class="dark-text-light">
                            {{EVENT_ADDRESS}}
                          </p>
                        </td>
                      </tr>
                      <!-- Host -->
                      <tr>
                        <td width="28" valign="top" style="font-size:18px;padding-right:12px;">&#128100;</td>
                        <td>
                          <p style="margin:0;font-family:${v.fontBody};font-size:14px;font-weight:600;color:${v.ink};" class="dark-text">
                            Hosted by {{HOST_NAME}}
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- RSVP + Calendar -->
          <tr>
            <td style="padding:0 40px 16px;background-color:#ffffff;" class="content-bg mobile-pad">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center">
${ctaButton('RSVP Now', v)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:0 40px 32px;background-color:#ffffff;" class="content-bg mobile-pad">
              <a href="{{CALENDAR_LINK}}" style="font-family:${v.fontBody};font-size:14px;color:${v.accent};text-decoration:none;">
                &#128197; Add to calendar
              </a>
            </td>
          </tr>

${footerBlock(title, v)}
${wrapperEnd()}
</body>
</html>`;
}

/* ---------- template dispatch ---------- */

const BUILDERS: Record<TemplateType, (title: string, v: StyleVars, fontLink: string) => string> = {
  newsletter:    buildNewsletter,
  announcement:  buildAnnouncement,
  transactional: buildTransactional,
  invite:        buildInvite,
};

/* ---------- CLI command ---------- */

async function newEmail(): Promise<void> {
  const { values, positionals } = parseHandbookArgs({
    style:    { type: 'string', short: 's' },
    title:    { type: 'string' },
    template: { type: 'string' },
  });

  const destDir = positionals.find((p: string) => p !== 'email' && p !== 'new');
  if (!destDir) fatal('Usage: creative email new <dir> --style <slug> --title <name> [--template newsletter|announcement|transactional|invite|all]');

  const dir = path.resolve(destDir);
  const styleSlug: string = (values.style as string) || 'impressionism';
  const titleText: string = (values.title as string) || 'Company Name';
  const templateArg: string = ((values.template as string) || 'all').toLowerCase();

  // Validate style
  let style, cssBlock: string, fontLink: string;
  try {
    style = loadStyle(styleSlug);
    cssBlock = getStyleCSS(styleSlug);
    fontLink = fontsImport(styleSlug);
  } catch (err) {
    fatal((err as Error).message);
  }

  const v = parseStyleVars(cssBlock!);

  // Determine templates
  const templateKeys: TemplateType[] = templateArg === 'all'
    ? [...TEMPLATES]
    : [templateArg as TemplateType];

  for (const key of templateKeys) {
    if (!BUILDERS[key]) fatal(`Unknown template: "${key}". Valid: ${TEMPLATES.join(', ')}, all`);
  }

  info(`Scaffolding email templates (${style!.name}) -> ${dir}`);
  fs.mkdirSync(dir, { recursive: true });

  for (const key of templateKeys) {
    const html = BUILDERS[key](titleText, v, fontLink!);
    const filename = `${key}.html`;
    fs.writeFileSync(path.join(dir, filename), html);
    success(`${key} -> ${filename}`);
  }

  // Write metadata
  const meta = {
    format: 'email',
    style: styleSlug,
    title: titleText,
    templates: templateKeys,
    createdAt: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(dir, 'email.json'), JSON.stringify(meta, null, 2) + '\n');

  success(`Created ${templateKeys.length} email template(s) in ${dir}`);
}

export { newEmail };
