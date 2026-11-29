# goylarpet

A free parody extension for Polymarket in desktop Google Chrome.

[goylarpet.pages.dev](https://goylarpet.pages.dev/)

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

## Update or remove

- **Cloned with Git:** Open a terminal in the same `goylarpet` folder and run `git pull --ff-only`.
- **Downloaded the ZIP:** Download and extract the latest source ZIP. Replace the contents of your original `extension` folder with those from the new `extension` folder, keeping the same path.
- **Apply an update:** Open `chrome://extensions` and click the reload arrow on the **goylarpet** card. Refresh the open Polymarket page, open goylarpet and enable it again. Updates from GitHub are manual.
- **Uninstall:** At `chrome://extensions`, click **Remove** on the goylarpet card. Refresh any open Polymarket tabs. You can now delete the downloaded folder.
