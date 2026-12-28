/**
 * PaperDigest · doorbell for mail requests + morning alarm (optional)
 *
 * Put this into Google Apps Script with the sending Gmail account. It looks at the inbox every 5 minutes, and when a new mail
 * has arrived it wakes GitHub Actions (PaperDigest → Automatic). Replies to 'keyword: …' and 'find: …' mails then come within minutes.
 * Without it, mail requests are read by the automatic runs, eight times a day (so a reply can take a few hours).
 *
 * Morning alarm: it also wakes Actions once every morning around 06:50 (Apps Script keeps to within 15 minutes). The daily mail then
 * goes out at about 07:00 even on days when GitHub starts its scheduled runs hours late (woken between 06:35 and 07:00, the program collects the papers and waits until 07:00).
 *
 * All it does is wake the program. It does not read the text of your mails and sends none of it to GitHub (Actions reads the mails itself).
 *
 * Setup (see 'Add the doorbell' in docs/guide.md)
 *   1. Change REPO below to your repository (for example 'my-id/PaperDigest'), and TIMEZONE to your time zone.
 *   2. Gear on the left (Project Settings) → Script Properties → property GITHUB_TOKEN, with the token as its value.
 *   3. Choose the function setup at the top and press Run, then allow access (from then on ring runs every 5 minutes and morning every morning).
 *   If you replaced an older doorbell with this text, run setup once more to get the morning alarm.
 */

const REPO = 'OWNER/PaperDigest';         // ← your repository (GitHub username/repository name)
const WORKFLOW = 'paper-digest.yml';
const SEARCH = 'in:inbox newer_than:1d';  // the inbox of the last day. If the account gets other mails too: 'in:inbox newer_than:1d from:your-everyday-address'
const TIMEZONE = 'America/New_York';      // ← the same as timezone in .github/workflows/paper-digest.yml
const MORNING_HOUR = 6;                   // morning alarm: 10 minutes before the mail time (send_time in config.toml).
const MORNING_MINUTE = 50;                //   For 07:00 that is 6:50. Run setup again after a change

/** Run once: starts ring every 5 minutes and morning every morning, and looks at the inbox right now. */
function setup() {
  ScriptApp.getProjectTriggers()
    .filter(t => ['ring', 'morning'].indexOf(t.getHandlerFunction()) >= 0)
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('ring').timeBased().everyMinutes(5).create();
  ScriptApp.newTrigger('morning').timeBased().atHour(MORNING_HOUR).nearMinute(MORNING_MINUTE)
    .everyDays(1).inTimezone(TIMEZONE).create();
  ring();
}

/** Morning alarm: wakes Actions because the daily mail is due (if it has been sent already, the program does nothing). */
function morning() {
  wake_();
}

/** Wakes Actions once if there is a new mail (other than those this account sent). */
function ring() {
  const props = PropertiesService.getScriptProperties();
  const me = Session.getEffectiveUser().getEmail().toLowerCase();
  const seen = JSON.parse(props.getProperty('SEEN') || '[]');
  const now = Date.now();
  const ids = [];
  let fresh = 0;
  GmailApp.search(SEARCH, 0, 30).forEach(thread => {
    thread.getMessages().forEach(m => {
      if (m.getFrom().toLowerCase().indexOf(me) >= 0) return;          // sent by this account (paper mails, replies)
      if (now - m.getDate().getTime() > 24 * 3600 * 1000) return;
      ids.push(m.getId());
      if (seen.indexOf(m.getId()) < 0) fresh += 1;
    });
  });
  if (fresh === 0) {
    props.setProperty('SEEN', JSON.stringify(ids.slice(-300)));
    return;
  }
  wake_();
  props.setProperty('SEEN', JSON.stringify(ids.slice(-300)));   // if waking fails (error), nothing is saved and it tries again in 5 minutes
}

/** Starts 'PaperDigest' in GitHub Actions once with 'Automatic'. If that fails, it is an error (Google sends an error mail). */
function wake_() {
  const token = PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN');
  if (!token) throw new Error('There is no GITHUB_TOKEN in the script properties ("Add the doorbell" in docs/guide.md).');
  if (REPO.indexOf('OWNER/') === 0) throw new Error('Please change REPO at the top to your repository.');
  const res = UrlFetchApp.fetch(
    'https://api.github.com/repos/' + REPO + '/actions/workflows/' + WORKFLOW + '/dispatches', {
      method: 'post',
      contentType: 'application/json',
      muteHttpExceptions: true,
      headers: {
        Authorization: 'Bearer ' + token,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      payload: JSON.stringify({ ref: 'main', inputs: { action: 'Automatic' } }),
    });
  const code = res.getResponseCode();
  if (code === 200 || code === 204) return;
  throw new Error('GitHub did not accept the request (' + code + '): ' + res.getContentText().slice(0, 300) +
                  ' (check which repository the token is for and its Actions permission, Read and write)');
}
