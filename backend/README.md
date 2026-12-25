# Lead backend setup (free, about 10 minutes)

The website is a static site, so form submissions go to a small Google Apps Script attached to a
Google Sheet. That gives you, at no cost:

| Requirement | How it is covered |
|---|---|
| Email notification for every lead | Sent to `NOTIFY_EMAIL`; replying goes straight to the visitor |
| Central storage | Google Sheet, one tab per lead category plus an **All Leads** tab |
| Submission date and time | `Submitted At` column |
| Acknowledgement email to the visitor | Sent automatically |
| Admin dashboard | The Sheet itself: filter, sort, and set **Status** (New → Contacted → Won/Lost) |
| Export to Excel | Sheet → File → Download → Microsoft Excel (.xlsx) |
| File uploads (requirement doc, JD, resume, brochure) | Saved to a Google Drive folder, link stored in the row |
| Spam protection | Hidden honeypot field + minimum fill time; consent checkbox on every form |

Lead categories (sheet tabs) are created automatically:
Software Development Leads · AI Automation Leads · Product Demo Requests · Product Sales Partnerships ·
IT Staffing Requirements · Non-IT Bulk Hiring · Vendor Collaborations · Digital Marketing Leads ·
Technology Partnerships · Marketing Partnerships · Business Partnerships · Candidate Applications ·
General Business Inquiries

## Steps

1. Sign in to the Google account that should own the leads, and create a new Google Sheet named
   e.g. **QPod Website Leads**.
2. In the sheet, open **Extensions → Apps Script**.
3. Delete the sample code and paste everything from `google-apps-script.gs`.
4. At the top, set `NOTIFY_EMAIL` to your business inbox (you can list several, comma-separated). Save.
5. Click **Deploy → New deployment** → gear icon → **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**, then **Authorize access** and allow the permissions (Sheets, Drive, Gmail send).
6. Copy the **Web app URL** (ends in `/exec`).
7. In the website code, open `src/config.js` and paste it into `LEADS_ENDPOINT`. Commit and push:
   GitHub Actions redeploys the site automatically.
8. Submit a test form on the live site and check the sheet, your inbox and the visitor email.

If you later change the script, use **Deploy → Manage deployments → Edit → Version: New version**
so the same URL keeps working.

Gmail sending limit on a free Google account is about 100 emails per day (1,500 on Google Workspace).
Each lead uses two (notification + acknowledgement).

## Moving to a CRM later

Zoho CRM, HubSpot and most CRMs can import the sheet, or connect to it with Zapier / Make to create
CRM leads automatically from each new row.
