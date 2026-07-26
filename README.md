# Website Tracker Pet Game Chrome Plugin

A Chrome extension that turns everyday browsing into a lightweight progression game.

As you scroll and read pages, the extension tracks your engagement and rewards consistent reading with points, companion progression, and visual unlocks. It also includes utility panels for browsing insights, notes, and page effects.

![Website Tracker UI](Website_Tracker.png)

## What This Plugin Does

The extension injects an on-page tracker panel that helps you stay motivated while browsing.

Core idea:
- Read more of a page
- Earn points and progress
- Interact with a companion/pet game loop
- Review your activity and notes from the same interface

## Main Features

- Reading progress tracking per page
- Daily points and rank progression
- Companion/pet game interactions and treats
- Domain explorer panel for discovered links/content context
- Calendar view for activity history
- Notes view for page-specific notes
- Page FX controls for visual page decorations
- Built-in debug panel for testing/reset flows

## How It Works

1. Open any webpage.
2. The tracker panel appears in the lower-left corner.
3. Scroll and read to increase tracked progress.
4. Switch tabs in the panel (Companion, Explorer, Calendar, Notes, Page FX) to view related data and tools.

## Install (Developer Mode)

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select this folder:
   - `chrome_website_tracker_plugin`

## Project Structure

- `manifest.json`: Extension manifest and permissions
- `content.js`: Main injected tracker logic and UI container
- `pet-game.js`: Companion and reward mechanics
- `battle-store.js`: Battle/store-related features
- `domain-explorer.js`: Domain exploration panel
- `calendar-view.js`: Calendar/activity panel
- `notes-view.js`: Notes panel
- `page-animations-view.js`: Page visual effects panel
- `popup.html`, `popup.js`: Extension popup UI

## Notes

- This project is currently built as a plain JavaScript Chrome extension.
- Data is stored via Chrome extension storage APIs.

## License

See `LICENSE` for details.
