# Launch setup

Set variables in Vercel (Project > Settings > Environment Variables), then redeploy.

## 1. Enquiry form (do this first)
The form shows success only when at least one configured channel delivered the enquiry. Use Resend (email),
the Google Sheet webhook (a log you can sort and filter), or both.

### Option A: Resend (email to info@9tivity.com)
1. Sign up at resend.com, then Domains > Add domain > `9tivity.com`.
2. Add the DNS records Resend shows (an MX and TXT on `send.9tivity.com`, and a DKIM TXT) at your DNS host, then Verify.
3. API Keys > Create API key with "Sending access" for 9tivity.com.
4. In Vercel set `RESEND_API_KEY`. Optional: `LEAD_EMAIL_TO` (default info@9tivity.com) and `LEAD_EMAIL_FROM`
   (default "9tivity website <info@9tivity.com>"; the address must be on the verified domain). Redeploy.
5. Send a test enquiry. Replying to the email replies to the visitor.

### Option B: Google Sheet webhook
The form posts JSON to `LEAD_WEBHOOK_URL`, which must reply `{"ok": true}`.

Free option using a Google Sheet: create a sheet, open Extensions > Apps Script, paste the code below,
set your own secret, then Deploy > New deployment > Web app (execute as you, access: anyone).

```js
const SECRET = "choose-a-long-random-string";
const FIELDS = ["receivedAt","name","email","phone","website","service","message","page","utm_source","utm_medium","utm_campaign"];

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return reply(false);
  // Prefix formula-like input so the sheet stores it as text.
  const row = FIELDS.map(k => /^[=+\-@]/.test(d[k] || "") ? "'" + d[k] : d[k] || "");
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(row);
  MailApp.sendEmail("info@9tivity.com", "New enquiry: " + d.name, row.join("\n"));
  return reply(true);
}
function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
}
```
Set `LEAD_WEBHOOK_URL` to the web app URL and `LEAD_WEBHOOK_SECRET` to the same secret.
Send a test enquiry and confirm both the row and the email arrive.

## 2. Measurement
| Tool | Action |
|---|---|
| Tag Manager | Set `NEXT_PUBLIC_GTM_ID`. Do not add a GA4 tag in the container. |
| Clarity | Set `NEXT_PUBLIC_CLARITY_ID`. |
| GA4 | Create a web stream, set `NEXT_PUBLIC_GA4_ID`. Mark `generate_lead`, `contact_whatsapp`, `contact_email` as key events. |
| Search Console | Add a Domain property (DNS record in Vercel), submit `/sitemap.xml`. A URL-prefix property for https://www.9tivity.com/ is verified by the meta tag in `app/layout.tsx`; keep it. GA4 and GTM IDs default in `components/Tracking.tsx`; env vars override them. |
| Meta Pixel | Create in Events Manager, set `NEXT_PUBLIC_META_PIXEL_ID`, check `Lead` and `Contact` in Test Events. |
| Google Business Profile | Create as a service-area business if clients do not visit you. Use the same name, email and phone as the site. |
| Merchant Center | Not needed for 9tivity itself (it lists products, not services). Use it for client online stores. |

## 3. Before sending traffic
- Set `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- Confirm info@9tivity.com receives mail.
- Add social profile links once the pages exist.
- Add case studies and testimonials only from real clients who agreed to be named.
