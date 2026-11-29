# goylarpet

A free parody extension for Polymarket in desktop Google Chrome. Add $900 to a displayed $100 portfolio and you’ll see $1,000 in that tab. If the real balance drops to $85, the display updates to $985. Your actual funds and orders stay on Polymarket.

Install from this GitHub repository. There is no Chrome Web Store listing. [Video demo](https://goylarpet.pages.dev/#walkthrough) · [Инструкция на русском](#установка-в-chrome)

## Install in Google Chrome

1. **Get the files.** Open Terminal on macOS or Linux, or PowerShell on Windows, in a folder where you want to keep the project. With [Git](https://git-scm.com/downloads) installed, run:

   ```sh
   git clone https://github.com/EverRestTech/goylarpet.git
   cd goylarpet
   ```

   **Without Git:** On the [repository page](https://github.com/EverRestTech/goylarpet), click **Code → Download ZIP**. Extract the ZIP to a folder you want to keep. The extracted project is usually named `goylarpet-main`.

2. **Open the extensions page.** In desktop Chrome, type `chrome://extensions` in the address bar and press Enter. Turn on **Developer mode** in the top-right corner.
3. **Load the extension.** Click **Load unpacked**. In the folder picker, open `goylarpet` (or `goylarpet-main`), select the **`extension`** folder inside it and confirm. This is the folder containing `manifest.json`. Chrome loads the files directly. No build or npm install is needed.
4. **Find goylarpet.** A **goylarpet** card should now appear on the extensions page. Click the puzzle-piece icon in Chrome’s toolbar and pin **goylarpet** if you want it one click away. Keep the folder where it is while the extension is installed.

If Chrome reports **“Manifest file is missing or unreadable”**, use **Load unpacked** again and select the folder containing [manifest.json](extension/manifest.json). For a clone, its path ends in `goylarpet/extension`. For the GitHub ZIP, it usually ends in `goylarpet-main/extension`. [Chrome’s guide to loading unpacked extensions](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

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

## Установка в Chrome

1. В папке, где будешь хранить проект, открой Терминал или PowerShell. Если установлен Git, выполни:

   ```sh
   git clone https://github.com/EverRestTech/goylarpet.git
   cd goylarpet
   ```

   Можно обойтись без Git: на странице репозитория нажми **Code → Download ZIP** и распакуй архив.
2. Введи `chrome://extensions` в адресную строку настольного Chrome. Справа вверху включи **Режим разработчика**, затем нажми **Загрузить распакованное расширение**.
3. Открой папку проекта и выбери вложенную папку **`extension`**, в которой лежит `manifest.json`. После клонирования это `goylarpet/extension`, после распаковки ZIP — обычно `goylarpet-main/extension`. Появится карточка **goylarpet**. Пока пользуешься расширением, храни папку по этому адресу.
4. Открой свой портфель на Polymarket, нажми значок пазла в Chrome и выбери **goylarpet**. Введи `900` в поле **Portfolio** и нажми **Enable in this tab**. Статус станет **On**, а баланс в этой вкладке увеличится на $900. Нажми **Disable**, чтобы вернуть текущие суммы сайта.
5. Для обновления выполни `git pull --ff-only` в папке клона или замени содержимое папки `extension` файлами из свежего ZIP. Затем нажми стрелку обновления на карточке goylarpet, перезагрузи вкладку Polymarket и снова включи расширение.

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

Run `npm run demo` to open the real extension with a synthetic portfolio in a separate Chrome window. Add `900` to Portfolio, then click **Simulate −$15** on the page to see $1,000 become $985. **Disable** reveals $85. For an existing Chrome for Testing installation, set `CHROME_FOR_TESTING` to its executable path.

Token illustrations are from [Cryptocurrency Icons](https://github.com/spothq/cryptocurrency-icons) (CC0). The [goylarpet mark](site/assets/mark.svg) uses the [Gold Apple lime palette](https://trace-logos.ru/logos/market/goldenapple/).
