# Connecting the Practice Hub to a Google Sheet

The Practice Hub works without this. Until it's connected, students' stars only save on their own device. Once it's connected, every finished quiz adds a row to your sheet. The row has the time, the 4-digit practice code, the event, the lesson and the score. About 15 minutes, once.

## 1. Make the sheet

1. Go to [sheets.new](https://sheets.new) while signed in to the Google account you want to own the scores.
2. Name it something like **DDMES Practice Hub scores**. Keep it private. Students never open it.

## 2. Add the script

1. In the sheet, click **Extensions > Apps Script**.
2. Delete everything in the code box, then paste in all of [`Code.gs`](Code.gs) from this folder.
3. Click the save icon.
4. In the toolbar, pick **setup** from the function menu next to **Run**, then click **Run**.
5. Google asks for permission. Click **Review permissions**, pick your account, then **Advanced > Go to (your project) (unsafe)** and **Allow**. Google says "unsafe" for any script it hasn't reviewed; this one is yours and only writes to this sheet.
6. Go back to the sheet. You should see two new tabs: **Results** and **Progress**.

## 3. Turn it into a web app

1. Back in Apps Script, click **Deploy > New deployment**.
2. Click the gear next to **Select type** and choose **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**. "Anyone" is what lets students' browsers send scores without signing in. It can only add rows in the checked format; nobody can read the sheet.
4. Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.
5. Paste that URL into a new browser tab. It should say **The practice sheet is connected.**

## 4. Tell the website

Either send the URL to Claude to add, or do it yourself on GitHub:

1. Open `practice/config.js` in the repository and click the pencil (edit) icon.
2. Put the URL between the quotes: `window.PRACTICE_SHEET_URL = "https://script.google.com/macros/s/…/exec";`
3. Commit the change. The site updates in a minute or two.

## 5. Test it

1. Open the Practice Hub, enter a test code like **9999**, and finish one lesson.
2. A new row should appear on the **Results** tab within a few seconds, with the code showing as `9999`. Try a code that starts with 0, like `0427`, to check the zero is kept.
3. The **Progress** tab shows each code's best score on each lesson.
4. Delete your test rows from **Results** when you're done.

## 6. Give out codes

Give each student a different 4-digit code in your family emails. Keep your own list of which code belongs to which student somewhere private; the sheet and the website only ever see the codes.

## If you change the script later

Use **Deploy > Manage deployments**, click the pencil, choose **New version**, and **Deploy**. The URL stays the same, so the website doesn't need to change.
