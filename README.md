# Gmail Cleanup Script - Delete Old Promotional Emails

## What Does This Do?

This script automatically deletes old promotional emails from your Gmail account. By default, it removes promotional emails that are **older than 2 years**, but you can customize this.

**Why use this?** Gmail has limited storage, and promotional emails can pile up quickly. This script helps you reclaim space without manually selecting emails one by one.

---

## ⚠️ Important Things to Know First

- **Emails are moved to Trash** (not permanently deleted immediately)
- You have **30 days** to recover emails from Trash before they're gone forever
- The script only affects emails in the **Promotions category**
- This is **free** and uses Google's official scripting service
- You need a **Google account** (the one with the Gmail you want to clean)

---

## Step-by-Step Instructions

### Step 1: Open Google Apps Script

1. Go to [https://script.google.com](https://script.google.com)
2. Sign in with your Google account (the one you want to clean up)
3. Click the **"+ New project"** button (top left)

### Step 2: Paste the Script

1. You'll see a blank editor with some default text
2. **Delete all the text** in the editor
3. **Copy the entire script** from the `deleteOldPromotions.js` file in this repository
4. **Paste it** into the editor

### Step 3: Save Your Project

1. Click the **disk icon** (💾) or press `Ctrl+S` (Windows) or `Cmd+S` (Mac)
2. Give your project a name like "Gmail Cleanup" when prompted
3. Click **"OK"**

### Step 4: Run the Script

1. Make sure `deleteOldPromotions` is selected in the dropdown at the top (it should be by default)
2. Click the **"Run"** button (▶️ play icon)
3. **First time only:** You'll see a permission warning

### Step 5: Grant Permissions (First Time Only)

When you run the script for the first time, Google will ask for permissions:

1. Click **"Review permissions"**
2. Choose your Google account
3. You'll see a warning: **"Google hasn't verified this app"**
   - This is normal! It's your own script
   - Click **"Advanced"** (bottom left)
   - Click **"Go to [Your Project Name] (unsafe)"**
4. Click **"Allow"** to give the script permission to manage your Gmail

**Why these permissions?** The script needs access to read and move your emails to Trash.

### Step 6: Watch It Work

1. After granting permissions, click **"Run"** (▶️) again
2. Click **"Execution log"** at the bottom to see progress
3. You'll see messages like:
   - `📧 Found 100 threads. Deleting for batch 1...`
   - `✅ Successfully deleted 100 threads`
   - `🔄 Running next batch...`
4. When complete, you'll see: `✅ COMPLETE: No more threads to delete!`

---

## Customization Options

### Change the Age of Emails to Delete

In the script, find this line:

```javascript
var threads = GmailApp.search('category:promotions older_than:2y', 0, batchSize);
```

Change `2y` to:
- `1y` = 1 year
- `6m` = 6 months
- `3m` = 3 months
- `30d` = 30 days

### Change Which Category to Clean

Replace `category:promotions` with:
- `category:social` - Social network emails
- `category:updates` - Updates and confirmations
- `category:forums` - Forum and mailing list emails
- `is:unread` - Unread emails only
- `from:specific@email.com` - Emails from a specific sender

### Combine Multiple Criteria

You can combine search terms:

```javascript
var threads = GmailApp.search('category:promotions older_than:1y is:unread', 0, batchSize);
```

This would delete unread promotional emails older than 1 year.

---

## Frequently Asked Questions

### How many emails will this delete?

The script deletes emails in batches of 100 until no more matching emails are found. There's no limit - it will keep going until everything matching your criteria is moved to Trash.

### Can I undo this?

**Yes!** For 30 days after deletion:
1. Open Gmail
2. Click **"Trash"** in the left sidebar
3. Select emails you want to recover
4. Click the **"Move to"** icon and choose a folder

After 30 days, emails in Trash are permanently deleted by Google.

### How long does it take?

The script processes 100 emails at a time to avoid Gmail's limits. However, **Google automatically stops any script after 6 minutes** of running.

This means:
- Each run can delete approximately **3,000-3,500 emails** (about 35 batches of 100)
- If you have more than this, just click "Run" again and it will continue where it left off
- You can run it multiple times back-to-back until complete

**💡 Pro Tip:** Instead of doing a massive one-time cleanup, set up automatic weekly runs (see below). This prevents buildup so you'll never hit the timeout limit!

### Will this delete important emails?

Only if they match your search criteria. By default, it only affects:
- Emails in the **Promotions category**
- Older than **2 years**

Gmail's Promotions category typically contains newsletters, deals, and marketing emails - not personal correspondence.

### Can I run this automatically to prevent buildup?

**Yes! This is the recommended approach.** Instead of letting promotional emails pile up for years and hitting the 6-minute timeout, set up a weekly automatic cleanup:

1. In the Apps Script editor, click the **clock icon** (⏰) on the left sidebar (Triggers)
2. Click **"+ Add Trigger"** (bottom right)
3. Configure:
   - Choose which function to run: `deleteOldPromotions`
   - Select event source: `Time-driven`
   - Select type of time trigger: `Week timer`
   - Select day of week: `Every Monday` (or your preference)
   - Select time of day: Your choice
4. Click **"Save"**

Now the script will run automatically every week! Since it's catching up weekly, you'll only have a small number of old emails to delete each time - **no more timeout issues and your Gmail stays clean automatically**.

### What if I see an error?

Common errors and solutions:

**"Service invoked too many times"**
- Gmail has rate limits. Wait 1-2 hours and run again.

**"Exceeded maximum execution time"**
- This is the 6-minute timeout. Normal for large cleanups! Click "Run" again to continue, or set up automatic weekly runs to prevent future buildup.

**"Authorization required"**
- Click "Run" again and re-authorize the script.

---

## Advanced: Understanding the Code

If you're curious about what's happening:

1. **`function deleteOldPromotions(count = 0)`** - The main function that does the work
2. **`GmailApp.search('category:promotions older_than:2y', 0, batchSize)`** - Searches Gmail for matching emails
3. **`GmailApp.moveThreadsToTrash(threads)`** - Moves the found emails to Trash
4. **Recursion** - The function calls itself to process the next batch until done

---

## Safety & Privacy

- ✅ This script runs in **your own Google account**
- ✅ No one else can access your emails
- ✅ No data is sent to external servers
- ✅ You can review the code before running it
- ✅ You can delete the script at any time from [script.google.com](https://script.google.com)

---

## Troubleshooting

### I don't see any logs

1. Make sure you clicked "Execution log" at the bottom of the editor
2. Try clicking "Run" again
3. Refresh the page

### The script stopped halfway

**This is completely normal!** Google has a 6-minute timeout limit for scripts. If you have thousands of emails (more than ~3,500), the script will automatically stop after about 35 batches.

**Solution:** Just click "Run" again - it will continue exactly where it left off. Repeat until you see the "COMPLETE" message.

**Better solution:** Set up weekly automatic runs (see above) so emails never pile up and you'll never hit this limit again!

### I want to stop the script

The script processes in batches and stops automatically between batches. If you want to prevent future runs:
1. Go to Triggers (⏰ clock icon)
2. Delete any triggers you created

---

## Need More Help?

- **Gmail Search Operators:** [Google's official guide](https://support.google.com/mail/answer/7190)
- **Apps Script Documentation:** [Google Apps Script](https://developers.google.com/apps-script)

---

## License

This script is provided as-is. Use at your own risk. Always check your Trash folder before the 30-day period expires if you want to recover any emails.

---

**Happy cleaning! 🧹✨**