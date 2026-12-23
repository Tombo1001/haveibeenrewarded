# Have I been rewarded?

A parody wallet of UK loyalty and account cards from companies that lost their customers' data, plus one from HMRC. Flick through the cards. Each one opens to a till receipt of what was taken, and the display underneath shows what the company last made in profit, or for HMRC what it raised in tax.

Live at https://haveibeenrewarded.com/.

## Run it

The site is plain HTML, CSS and JavaScript. Serve the folder with any web server.

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add a card

Every card is one entry in `data.js`. The rules are at the top of that file.

- `rows` lists only what the reports name. Each row is `taken`, `maybe` or `kept`, matching the company's own wording.
- `money.listed` is true only for a company on a stock exchange.
- Every claim needs a source link, and the company's own statement goes first where one exists.
- A new card also needs a colour theme and one drawn mark in `styles.css`, under `.theme-<id>`.
- Then build its page and take its share picture. Both are covered under "Card pages and share pictures".

## Facts and jokes

- The slogans, stickers and card designs are made up. There are no real logos.
- Everything else comes from the linked sources, last checked on 23 December 2026 for Fidelity, Hargreaves Lansdown and
  HMRC, and on 16 December 2026 for the rest.
- If something is wrong or out of date, open an issue with a link to the source.

## Card pages and share pictures

Every card has an address of its own, such as https://haveibeenrewarded.com/tesco/. The page opens with the wallet
on that card, and a link to it shows that card's picture in a preview. Flicking through the wallet changes the
address bar to match, so copying it always shares the card in view.

Sites that draw link previews read the page without running any script, and a static host sends the same page
whatever follows the `?`. So a tag such as `?card=tesco` or `?utm_source=x` cannot change the preview. Only a
separate page can. Tags like those are still safe to add to a card's address, and the page ignores them.

The folders `tesco/`, `mag/` and the rest are written by a script. Don't edit them by hand. After changing
`index.html` or `data.js`, run:

```sh
node tools/build-cards.mjs
```

The pictures in `og/` are 1200 by 630 screenshots of the card pages. To take one again:

1. Open the card's page in a browser window 1200 wide and 630 high.
2. Add `tools/share-image.css` to the page. It hides the intro and controls and adds the caption.
3. Save a screenshot as `og/<id>.jpg`.

X lays a label with the domain over the bottom-left corner of the picture, so the caption sits bottom-right. The
home page uses the first card's picture.

## Fonts

Archivo, Martian Mono and Doto are self-hosted in `fonts/`, so the page calls no third parties. All three are under the SIL Open Font Licence, and the licence texts sit beside them.

## Disclaimer

This is a parody. It has nothing to do with any company named on it, or with Have I Been Pwned, whose name it borrows.
