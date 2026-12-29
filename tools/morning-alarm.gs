/**
 * PaperDigest · morning alarm (optional)
 *
 * GitHub often starts its scheduled runs a few hours late. Put this text into Google Apps Script and run it once,
 * and it wakes the program every morning around 6:45 (within 15 minutes), so that the mail comes at 7:00.
 * Waking is all it does. It never looks at your mail or files.
 *
 * If you copied this from the setup page, the lines below are filled in. To do it by hand, see step 7 of README.md.
 * To stop it, delete the line morning under ⏰ Triggers on the left.
 */

const REPO = 'OWNER/PaperDigest';         // your repository (GitHub username/repository name)
const TOKEN = 'github_pat_...';           // a GitHub key that can only wake this repository
const TIMEZONE = 'America/New_York';      // the same as timezone in .github/workflows/paper-digest.yml
const MORNING_HOUR = 6;                   // 15 minutes before the mail time (send_time in config.toml).
const MORNING_MINUTE = 45;                //   For 07:00 that is 6:45. Press ▷ Run again after a change

/** When you press ▷ Run: sets the alarm for every morning, and wakes the program once right now to see that it works. (It has the name of the function in a new project, so you do not have to choose it.) */
function myFunction() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('morning').timeBased().atHour(MORNING_HOUR).nearMinute(MORNING_MINUTE)
    .everyDays(1).inTimezone(TIMEZONE).create();
  morning();
}

/** Runs PaperDigest in GitHub Actions once as 'Automatic' (if the mail has been sent already, the program does nothing). If this fails, Google sends you an error mail. */
function morning() {
  const res = UrlFetchApp.fetch('https://api.github.com/repos/' + REPO + '/actions/workflows/paper-digest.yml/dispatches', {
    method: 'post',
    contentType: 'application/json',
    muteHttpExceptions: true,
    headers: {
      Authorization: 'Bearer ' + TOKEN,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    payload: JSON.stringify({ ref: 'main', inputs: { action: 'Automatic' } }),
  });
  const code = res.getResponseCode();
  if (code === 200 || code === 204) return;
  throw new Error('Could not wake GitHub (' + code + '). Please make a new key and put the alarm in again. ' + res.getContentText().slice(0, 300));
}
