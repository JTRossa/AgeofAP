# Class tracking with Google Sheets

Age of AP can send each student's progress to a Google Sheet that you own. You then see it on the teacher dashboard (`teacher.html`) or straight in the Sheet.

Setup takes about 10 minutes and you only do it once.

## What gets recorded

| Event | When it is sent |
|---|---|
| `session` | The game is opened (map or city) |
| `new_game` | A traveller is created |
| `city_start` | A city is entered |
| `answer` | Each quiz question is answered: the question, right or wrong, the letter picked, and the tag (Context, Link, Source) |
| `quiz_done` | A quiz is finished: score and stars |
| `puzzle_done` | A puzzle or game is finished: stars |
| `hunt_done` | The inventions hunt is finished |
| `city_done` | The portal to the next city opens |
| `context` | A Context Builder is finished: stars |

Each row also carries:

- the class code
- the first name the student typed
- a random device id
- a timestamp

**Not recorded:** emails, IP addresses, locations, or anything typed outside the name and class code boxes.

Nothing is sent at all unless two things are true:

1. The game knows your web app URL.
2. The student has a class code.

Students who play without a class code are never tracked.

## 1. Make the Sheet and script

1. Use your **school** Google account if you have one, so the data stays inside the school's Workspace.
2. Create a new Google Sheet, for example "Age of AP results".
3. Go to **Extensions > Apps Script**.
4. Delete the sample code, paste in everything from `Code.gs` (in this folder), then click **Save**.

## 2. Set your teacher key

1. Reload the Sheet. A new **Age of AP** menu appears.
2. Choose **Age of AP > Set teacher key…**.
3. Pick a password of at least 8 characters.
4. Approve the permissions Google asks for. The script is yours, so it only touches this Sheet.

The key protects the results. Students' devices can add rows but can never read them.

## 3. Deploy it as a web app

1. In Apps Script, click **Deploy > New deployment**, then the gear icon, then **Web app**.
2. Set **Execute as** to **Me**.
3. Set **Who has access** to **Anyone**. This is needed so students' browsers can send results without signing in. Anyone with the URL can add rows, but cannot read anything without your key.
4. Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.

If you change `Code.gs` later, use **Deploy > Manage deployments > Edit > New version** to keep the same URL.

## 4. Connect the game

You can connect the game in either of two ways.

**Option A: a class link (no code changes).**

1. Open `teacher.html` on the game site, for example `https://jtrossa.github.io/AgeofAP/teacher.html`.
2. Paste the web app URL and type a class code, such as `AP1-2026`.
3. Click **Make class link**.
4. Post that link on Canvas. Each student opens it once on their own device. It stores the URL and their class code, so they only type a first name.

**Option B: build it in.**

1. Put the URL in `js/data/tracking-config.js`.
2. Push the change.

The traveller creator then shows a "Class code" box for every player. Students can also add or change it later with **Menu > Edit traveller**.

## 5. See the results

**On the dashboard:** open `teacher.html`, paste the URL and your key, then click **Load results**. It shows:

- students, days played, sessions, and furthest city
- cities completed, questions answered, and accuracy
- stars and last seen
- the hardest questions across the class

It also has a class filter and a CSV download.

**In the Sheet:** choose **Age of AP > Refresh summary**. This builds a **Summary** tab and a **Hardest questions** tab.

To keep the Summary tab fresh on its own, go to **Triggers** in Apps Script and add a time-driven trigger for `refreshSummary`.

## Class leaderboard

Students can see a live leaderboard for their own class.

- **Where:** in the game, **Menu > Class leaderboard**. For the projector, `teacher.html` gives a leaderboard link next to the class link.
- **What it shows:** first name, stars, cities completed and correct answers, for one class only. It refreshes every 30 seconds.
- **Fair scoring:** stars count the best result for each quiz and puzzle, so replaying does not add points.
- **Who can see it:** anyone who has the web app URL and the class code. It needs no teacher key.
- **Turning it off:** in the Sheet, choose **Age of AP > Turn class leaderboard on/off**.

## Privacy checklist

- Ask students to use their first name only, or a first name and last initial.
- Tell students and families what is recorded. The traveller creator shows a one-line notice next to the class code box.
- Check your school's data protection policy before using this. In Vietnam that means Decree 13/2023; for US students it means FERPA and COPPA.
- To delete one student's data, run `deleteStudent('AP1-2026', 'Linh')` from the Apps Script editor.
- At the end of the year, delete the Events rows or the whole Sheet.

## Notes

- **Offline play:** results queue on the device and are sent the next time it is online. Up to 500 events are kept.
- **Spoofing:** the dashboard trusts names. A student could type a classmate's name. The device id column helps you spot this.
- **Quotas:** Apps Script free quotas easily cover a few classes. Events are sent in batches, not one request per click.
