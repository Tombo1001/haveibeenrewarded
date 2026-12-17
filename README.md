# Have I been rewarded?

A parody wallet of UK loyalty and account cards from companies that lost their customers' data. Flick through the cards. Each one opens to a till receipt of what was taken, and the display underneath shows what the company last made in profit.

Live at https://haveibeenrewarded.com/.

## Run it

The site is plain HTML, CSS and JavaScript with no build step. Serve the folder with any web server.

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

## Facts and jokes

- The slogans, stickers and card designs are made up. There are no real logos.
- Everything else comes from the linked sources, last checked on 16 December 2026.
- If something is wrong or out of date, open an issue with a link to the source.

## Share image

`og.png` is the 1200 by 630 picture that link previews show. It is a screenshot of the page itself, with the intro and
controls hidden and a two-line caption added. X covers the bottom-left corner with a label showing the domain, so the
caption sits bottom-right. Take it again if the first card or the headline changes.

## Fonts

Archivo, Martian Mono and Doto are self-hosted in `fonts/`, so the page calls no third parties. All three are under the SIL Open Font Licence, and the licence texts sit beside them.

## Disclaimer

This is a parody. It has nothing to do with any company named on it, or with Have I Been Pwned, whose name it borrows.
