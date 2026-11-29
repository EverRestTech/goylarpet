# goylarpet

A free parody extension for Polymarket in desktop Google Chrome. Add $900 to a displayed $100 portfolio and you’ll see $1,000 in that tab. If the real balance drops to $85, the display updates to $985. Your actual funds and orders stay on Polymarket.

Install from this GitHub repository. There is no Chrome Web Store listing. [Video demo](https://goylarpet.pages.dev/#walkthrough)

## Install in Google Chrome

1. **Get the files.** Open Terminal on macOS or Linux, or PowerShell on Windows, in a folder where you want to keep the project. With [Git](https://git-scm.com/downloads) installed, run:

   ```sh
   git clone https://github.com/EverRestTech/goylarpet.git
   cd goylarpet
   ```

   **Without Git:** On the [repository page](https://github.com/EverRestTech/goylarpet), click **Code → Download ZIP**. Extract the ZIP to a folder you want to keep. The extracted project is usually named `goylarpet-main`.

2. **Open the extensions page.** In desktop Chrome, type `chrome://extensions` in the address bar and press Enter. Turn on **Developer mode** in the top-right corner.
3. **Load the extension.** Click **Load unpacked** and select `goylarpet/extension` for a clone or `goylarpet-main/extension` for an extracted ZIP. Look for [manifest.json](extension/manifest.json) directly inside the folder you select. Chrome loads these files as they are. Keep this folder in place while the extension is installed.
4. **Find goylarpet.** Its card appears on the extensions page. Open the puzzle-piece menu in Chrome’s toolbar and pin **goylarpet** for quick access.

## Try it in one tab

1. Sign in to [your Polymarket portfolio](https://polymarket.com/portfolio) in desktop Chrome and note the displayed Portfolio amount.
2. Click **goylarpet**, enter `900` in **Portfolio**, leave the other fields empty and click **Enable in this tab**. The popup shows **On** and the portfolio shows its current value plus $900. You can check this without making a trade.
3. Reload that page or switch tabs and return. The adjustment stays active in the tab you enabled. Click **Disable** in the popup to see the latest site values again.

Cash and each Profit/Loss period have their own adjustment. The six periods are day, week, month, year, year to date and all time. Positive or negative amounts work. For example, adding $200 to a real year-to-date loss of $24.18 displays $175.82. A new tab starts with the mode off.

## Update or remove

- **Cloned with Git:** Open a terminal in the same `goylarpet` folder and run `git pull --ff-only`.
- **Downloaded the ZIP:** Download and extract the latest source ZIP. Replace the contents of your original `extension` folder with those from the new `extension` folder, keeping the same path.
- **Apply an update:** Open `chrome://extensions` and click the reload arrow on the **goylarpet** card. Refresh the open Polymarket page, open goylarpet and enable it again. Updates from GitHub are manual.
- **Uninstall:** At `chrome://extensions`, click **Remove** on the goylarpet card. Refresh any open Polymarket tabs. You can now delete the downloaded folder.

## Browsers and privacy

Desktop Google Chrome is the tested target. Microsoft Edge supports many of the same extension APIs. Compatibility with goylarpet in Edge and other browsers has not been verified. [Microsoft’s compatibility notes](https://learn.microsoft.com/en-us/microsoft-edge/extensions/developer-guide/port-chrome-extension)

The extension uses `activeTab` and `scripting` to read and adjust the displayed figures, and `storage` to save your entries locally. It processes balances and chart interactions on your device. [Privacy and permissions](https://goylarpet.pages.dev/privacy/) · [Questions and bug reports](https://github.com/EverRestTech/goylarpet/issues)

## Development

The extension runs from [extension/](extension/). The static [website](https://goylarpet.pages.dev/) is published from [site/](site/) to Cloudflare Pages when changes reach `main`. To preview it locally, run `python3 -m http.server 4173 --bind 127.0.0.1 --directory site` from the repository root and open `http://127.0.0.1:4173/`.

For browser tests or the interactive demo, use Node.js 22+ and run the following from the repository root:

```sh
npm ci
npx playwright-core install chromium
npm test
```

Run `npm run demo` to open the real extension with a synthetic portfolio in a separate Chrome window. Use the **Simulate** buttons on that page to test balance changes. For an existing Chrome for Testing installation, set `CHROME_FOR_TESTING` to its executable path.

Token illustrations are from [Cryptocurrency Icons](https://github.com/spothq/cryptocurrency-icons) (CC0). The [goylarpet mark](site/assets/mark.svg) uses the [Gold Apple lime palette](https://trace-logos.ru/logos/market/goldenapple/).
