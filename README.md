# URL Tracker Chrome Extension

A Chrome extension that tracks URLs you visit and greets you when you return to them. Now with a local database that stores the URL, page title, and date added!

## Features

- Click the extension button to add the current URL to your tracking list
- Automatically stores: URL, page title, and date added
- Get a friendly modal popup when you revisit tracked URLs
- View all tracked URLs in a beautiful dashboard
- Export your data to CSV format
- All data stored locally in IndexedDB (browser database)

## Installation

1. Download and extract the extension folder
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (toggle in the top right)
4. Click "Load unpacked"
5. Select the `url-tracker-extension` folder
6. The extension icon should appear in your toolbar

## Usage

### Track a URL
1. Navigate to any webpage you want to track
2. Click the extension icon in your toolbar
3. Click "Add This URL" button
4. The URL, page title, and current date/time will be saved

### View Tracked URLs
1. Click the extension icon
2. Click "View all tracked URLs" at the bottom of the popup
3. You'll see a dashboard with all your tracked URLs
4. Export to CSV if needed

### The Welcome Back Message
- When you revisit a tracked URL, a modal popup appears
- Shows: "Hello again!" message, page title, and date you first added it
- Click the X button or click outside to close

## Data Storage

Your data is stored in Chrome's IndexedDB database. The database contains:
- **URL**: The exact URL you tracked
- **Title**: The page title at the time you added it
- **Date Added**: Timestamp of when you first tracked the URL

### Exporting Data

**Method 1: Use the built-in CSV export**
- Open the viewer page (click "View all tracked URLs")
- Click "Export to CSV" button
- Your data downloads as a CSV file

**Method 2: Manual export via Chrome DevTools**
1. Open Chrome DevTools (F12)
2. Go to Application tab
3. Expand IndexedDB → URLTrackerDB → tracked_urls
4. View or export your data

## Files

- `manifest.json` - Extension configuration
- `background.js` - Service worker handling database operations
- `popup.html` / `popup.js` - UI for adding URLs
- `content.js` - Script that shows the welcome modal
- `viewer.html` / `viewer.js` - Dashboard to view all URLs
- `export_db.py` - Python script template for exporting data
- `icon*.png` - Extension icons

## Customization

**Change the greeting message:**
Edit the modal content in `content.js`, look for the `modal.innerHTML` section.

**Change the colors:**
The extension uses a purple gradient theme. You can modify the CSS in any of the HTML files.

## Database Location

Chrome stores IndexedDB data in your profile folder:
- **Windows**: `C:\Users\[Username]\AppData\Local\Google\Chrome\User Data\Default\IndexedDB`
- **Mac**: `~/Library/Application Support/Google/Chrome/Default/IndexedDB`
- **Linux**: `~/.config/google-chrome/Default/IndexedDB`

## Notes

- Data is stored locally in your browser
- Uninstalling the extension will remove the database
- You can place this extension folder anywhere on your computer
- The database will persist as long as the extension is installed

