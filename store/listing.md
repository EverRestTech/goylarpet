# goylarpet · Chrome Web Store

Archived material for the rejected Chrome Web Store submission (version 0.5.2). [Install the current version from GitHub](../README.md#install-in-google-chrome).

## Store images

- [Store icon (128 × 128)](../extension/icons/128.png)
- Screenshots (1280 × 800) — [settings](screenshot-01.png), [portfolio before and after](screenshot-02.png), [daily and all-time profit](screenshot-03.png)
- Promotional tiles — [440 × 280](promo-440x280.png) and [1400 × 560](promo-1400x560.png)

## Store listing

**Name and short description** come from the uploaded manifest.

> goylarpet

> Add signed amounts to Portfolio, Cash and each period’s profit or loss in one Polymarket tab with this free local parody for Chrome

**Description** — copy the four paragraphs below.

goylarpet is a free parody extension for desktop Chrome. Add a pretend amount to the Portfolio, Cash or Profit/Loss you see on Polymarket. All adjustments happen on your device. Your real account, orders and funds stay untouched.

Open your Polymarket portfolio, click goylarpet, enter an amount and select “Enable in this tab”. Add $900 to a $100 balance and the tab shows $1,000. If the real balance drops to $85, the display updates to $985.

Set a separate adjustment for 1 day, 1 week, 1 month, 1 year, year to date or all time. You can also enter negative amounts. If your real year-to-date result is −$24.18, adding $200 displays $175.82.

Reload the page, follow a link within Polymarket or switch tabs and come back. The same adjustments still apply in the tab you enabled. Select “Disable” to see the latest site values again. goylarpet is independent of Polymarket.

| Dashboard field | Value |
| --- | --- |
| Category | Just for Fun |
| Language | English |
| Homepage URL | https://goylarpet.pages.dev/ |
| Support URL | https://github.com/EverRestTech/goylarpet/issues |
| Privacy policy URL | https://goylarpet.pages.dev/privacy/ |

## Privacy practices

**Single purpose**

Display fictional Portfolio, Cash and Profit/Loss amounts in a Polymarket tab by adding the user’s chosen adjustments to the values shown on that page.

**activeTab justification**

Clicking goylarpet grants temporary access to the current tab. The extension checks that the page is on https://polymarket.com before reading the displayed figures. Each tab is enabled separately.

**scripting justification**

Runs the packaged reader and formatter in the enabled tab. They locate labeled amounts, update the display when Polymarket changes a value, resume on same-site navigation and restore the latest site values on Disable.

**storage justification**

Stores the last entered adjustments in the local Chrome profile. Chrome session storage keeps the enabled tab’s configuration through reloads and same-site navigation. Disabling the mode, closing the tab or leaving Polymarket ends that tab’s session.

**Remote code** — select **No**. If the dashboard offers an explanation field, use this text.

All executable code is included in the uploaded extension. The extension does not download or execute remote scripts or WebAssembly.

**Data usage** — select the following categories for the local data the extension handles.

| Dashboard category | What the extension uses |
| --- | --- |
| Financial and payment information | The visible USD balances, profit or loss and adjustments entered by the user |
| Website content | Labels, time ranges and amount text on the Polymarket page |
| User activity | Chart range selections and pointer position over the chart to distinguish the period total from a hovered historical value |

Processing takes place on the device. The extension checks the active page’s origin and retains no browsing history or interaction log. It does not transmit user data. A reload briefly passes selected field names and a browser-generated navigation entry identifier through the tab’s Polymarket session storage so the incoming document can resume. Chrome removes the locally saved adjustments on uninstall.

## Test instructions

Copy the following two paragraphs to the reviewer’s instructions field.

Open a Polymarket portfolio with visible balances in desktop Chrome. Click goylarpet, enter 900 for Portfolio and select “Enable in this tab”. The displayed portfolio increases by $900. Reload and it stays adjusted. A second tab has its own on/off state. Select “Disable” to restore the site’s latest value. A video walkthrough is at https://goylarpet.pages.dev/#walkthrough

For an interactive test without a Polymarket account, wallet or funds, download the source at https://github.com/EverRestTech/goylarpet and use Node.js 22 or later. In the project directory run “npm ci”, “npx playwright-core install chromium” and “npm run demo”. An isolated Chrome window opens a synthetic $100 portfolio. Enable a $900 Portfolio adjustment, then click “Simulate −$15”. The display changes from $1,000 to $985. Disable shows $85.

## Launch copy for X

In the timeline where I held.

A free Polymarket parody for Chrome. Add $900 to a $100 portfolio and watch your fictional $1,000 follow the market.

PARODY · NO REAL MONEY

Use the published installation page with [the share image](https://goylarpet.pages.dev/assets/share.png) once the store listing is live.
