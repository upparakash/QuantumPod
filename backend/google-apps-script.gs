/**
 * QPod Technologies – website lead backend (Google Apps Script)
 *
 * What it does for every form submission:
 *   1. Saves the lead in this Google Sheet: one tab per lead category + an "All Leads" tab
 *      (date & time, status column, all form fields). The Sheet is your admin dashboard:
 *      filter, sort, update Status, and File → Download → Microsoft Excel to export.
 *   2. Saves any uploaded file (requirement document, JD, resume, brochure) to a Google Drive folder
 *      and stores the link in the sheet.
 *   3. Emails the lead to your business inbox (reply goes straight to the visitor).
 *   4. Sends the visitor an automatic acknowledgement email.
 *   5. Rejects spam caught by the hidden honeypot field.
 *
 * Setup: see backend/README.md
 */

// ====== SETTINGS ======
const NOTIFY_EMAIL = 'quantumpodtech@gmail.com'          // where new leads are sent (comma-separate several)
const COMPANY_NAME = 'QPod Technologies'
const DRIVE_FOLDER_NAME = 'QPod Website Uploads'
const SEND_ACKNOWLEDGEMENT = true
// ======================

const BASE_COLUMNS = ['Submitted At', 'Status', 'Category', 'Form']
const SKIP = ['category', 'form', 'submittedAt', 'file', 'company_website']

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(20000)
  try {
    const data = JSON.parse(e.postData.contents)
    if (data.company_website) return json({ ok: true }) // honeypot: silently drop bots

    const category = String(data.category || 'General Business Inquiries').slice(0, 90)
    const submittedAt = new Date()

    // File upload → Google Drive
    let fileLink = ''
    if (data.file && data.file.data) {
      const blob = Utilities.newBlob(Utilities.base64Decode(data.file.data), data.file.type || 'application/octet-stream', data.file.name)
      const file = getFolder().createFile(blob)
      fileLink = file.getUrl()
    }

    const fields = {}
    Object.keys(data).forEach((k) => { if (!SKIP.includes(k)) fields[label(k)] = String(data[k] ?? '') })
    if (fileLink) fields['Attachment'] = fileLink

    const row = Object.assign({ 'Submitted At': submittedAt, 'Status': 'New', 'Category': category, 'Form': data.form || '' }, fields)

    appendRow(category, row)
    appendRow('All Leads', {
      'Submitted At': submittedAt, 'Status': 'New', 'Category': category, 'Form': data.form || '',
      'Name': data.contactPerson || data.name || data.agency || '',
      'Company': data.company || data.agency || '',
      'Email': data.email || '', 'Mobile': data.mobile || '',
      'Attachment': fileLink,
    })

    notifyTeam(category, data, fields)
    if (SEND_ACKNOWLEDGEMENT && data.email) acknowledge(data)

    return json({ ok: true })
  } catch (err) {
    return json({ ok: false, error: String(err) })
  } finally {
    lock.releaseLock()
  }
}

function doGet() {
  return json({ ok: true, message: 'QPod lead endpoint is running.' })
}

/* ---------- helpers ---------- */

function appendRow(sheetName, row) {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = ss.getSheetByName(sheetName)
  if (!sheet) {
    sheet = ss.insertSheet(sheetName)
    sheet.appendRow(BASE_COLUMNS)
    sheet.setFrozenRows(1)
    sheet.getRange(1, 1, 1, BASE_COLUMNS.length).setFontWeight('bold')
    sheet.getRange('B2:B').setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(['New', 'Contacted', 'In progress', 'Proposal sent', 'Won', 'Lost', 'Spam']).build())
  }
  // Add any new columns this form has
  let headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
  Object.keys(row).forEach((key) => {
    if (!headers.includes(key)) {
      sheet.getRange(1, headers.length + 1).setValue(key).setFontWeight('bold')
      headers.push(key)
    }
  })
  sheet.appendRow(headers.map((h) => (row[h] !== undefined ? row[h] : '')))
}

function notifyTeam(category, data, fields) {
  const rows = Object.keys(fields).map((k) =>
    `<tr><td style="padding:6px 12px;border-bottom:1px solid #eee;color:#555;vertical-align:top"><b>${esc(k)}</b></td>` +
    `<td style="padding:6px 12px;border-bottom:1px solid #eee;white-space:pre-wrap">${esc(fields[k])}</td></tr>`).join('')
  const who = data.company || data.agency || data.contactPerson || data.name || 'Website visitor'
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: `[New lead] ${category} – ${who}`,
    replyTo: data.email || NOTIFY_EMAIL,
    htmlBody: `<h2 style="font-family:Arial">${esc(data.form || category)}</h2>` +
      `<p style="font-family:Arial;color:#555">Category: <b>${esc(category)}</b><br>Page: ${esc(data.page || '')}</p>` +
      `<table style="font-family:Arial;font-size:14px;border-collapse:collapse">${rows}</table>` +
      `<p style="font-family:Arial;color:#888;font-size:12px">Saved in the "${esc(category)}" tab of your leads sheet.</p>`,
  })
}

function acknowledge(data) {
  const name = data.contactPerson || data.name || 'there'
  MailApp.sendEmail({
    to: data.email,
    subject: `We received your request – ${COMPANY_NAME}`,
    replyTo: NOTIFY_EMAIL,
    name: COMPANY_NAME,
    htmlBody: `<div style="font-family:Arial;font-size:15px;color:#222;line-height:1.6">` +
      `<p>Hi ${esc(name)},</p>` +
      `<p>Thank you for contacting ${COMPANY_NAME}. We have received your <b>${esc(data.form || 'enquiry')}</b> and our team will get back to you within one business day.</p>` +
      `<p>If it is urgent, simply reply to this email.</p>` +
      `<p>Regards,<br>Team ${COMPANY_NAME}</p></div>`,
  })
}

function getFolder() {
  const it = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME)
  return it.hasNext() ? it.next() : DriveApp.createFolder(DRIVE_FOLDER_NAME)
}

function label(key) {
  return key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
