/*
 * Every fact here comes from a linked source. The Fidelity, Hargreaves Lansdown and HMRC sources were read on
 * 23 December 2026, the rest on 16 December 2026.
 * Rules for adding a card:
 *   - `rows` lists only what the reports name. status is one of:
 *       "taken"  the company says it was accessed
 *       "maybe"  the company says it "may have been" accessed
 *       "kept"   the company says it was not accessed
 *   - `money.listed` is true only for a company on a stock exchange.
 *   - Slogans and stickers are jokes. Everything else has to be sourced.
 */

const CDS_MONEY = {
  listed: false,
  line1: "CDS SUPERSTORES",
  line2: "PRIVATE COMPANY",
  caption:
    "The Range, Wilko and Homebase belong to CDS Superstores. It is privately owned, so it publishes no stock-market results. It reported sales of £1.714bn for the 52 weeks to 1 February 2026.",
  source: {
    label: "Retail Gazette, November 2026",
    url: "https://www.retailgazette.co.uk/blog/2026/11/the-range-and-wilko-owner-sales-surge-16-to-record-1-7bn-following-homebase-takeover/",
  },
};

const CDS_SOURCES = [
  {
    label: "ITV News, 15 December 2026",
    url: "https://www.itv.com/news/2026-12-15/the-range-wilko-and-homebase-customer-data-accessed-in-cyberattack",
  },
  {
    label: "Retail Week",
    url: "https://www.retail-week.com/technology/cds-superstores-alerts-customers-to-cyber-incident/7052876.article",
  },
];

window.CHECKED_ON = "23 December 2026";

window.CARDS = [
  {
    id: "tesco",
    name: "Tesco",
    scheme: "Whoosh",
    slogan: "Every little leaks.",
    sticker: "Leaked via courier",
    stickerDate: "Dec 2026",
    number: "6340 0412 1120 2026",
    receipt: {
      store: "TESCO",
      where: "WHOOSH RAPID DELIVERY",
      via: "VIA COURIER FIRM STUART",
      date: "11/12/26",
      rows: [
        { item: "NAME", status: "maybe" },
        { item: "HOME ADDRESS", status: "maybe" },
        { item: "PHONE NUMBER", status: "maybe" },
        { item: "DATE OF BIRTH", status: "maybe" },
        { item: "PASSWORD", status: "kept" },
        { item: "PAYMENT DETAILS", status: "kept" },
      ],
      count: "NOT DISCLOSED",
    },
    story: {
      title: "Tesco, by way of its courier",
      body: [
        "Whoosh is Tesco's rapid delivery service. It hands your order, and the details needed to deliver it, to outside couriers. One of them, Stuart, was hacked.",
        "Tesco wrote to Whoosh customers to say their names, addresses, phone numbers and dates of birth may have been accessed. It says its own systems were not breached and that passwords and payment details are safe. It has not said how many people were affected.",
        "Why did a courier have dates of birth? Tesco's age-check policy has Whoosh couriers take one when they deliver alcohol or tobacco, and Tesco's own guidance lets delivery partners keep it for up to a year. Tesco has not confirmed whether the dates in this breach came from those checks.",
      ],
      earlier: [
        {
          when: "March 2020",
          what: "Tesco reissued more than 620,000 Clubcards after someone tried passwords stolen from other sites against Clubcard accounts. Tesco said its own systems were not hacked.",
          source: {
            label: "Which?",
            url: "https://www.which.co.uk/news/2020/03/over-620000-tesco-clubcard-customers-affected-by-data-breach/",
          },
        },
        {
          when: "February 2014",
          what: "2,239 Tesco logins appeared on Pastebin with their passwords and Clubcard balances.",
          source: {
            label: "Have I Been Pwned",
            url: "https://haveibeenpwned.com/Breach/Tesco",
          },
        },
      ],
      sources: [
        {
          label: "The Grocer",
          url: "https://www.thegrocer.co.uk/news/tesco-whoosh-deliveries-hit-by-cyberattack/726845.article",
        },
        {
          label: "Grocery Gazette, 11 December 2026",
          url: "https://www.grocerygazette.co.uk/2026/12/11/tesco-diverts-whoosh-orders-after-delivery-partner-hit-by-data-breach/",
        },
      ],
    },
    money: {
      listed: true,
      line1: "TESCO PLC PROFIT",
      line2: "£1,787,000,000",
      caption:
        "Profit after tax for the 53 weeks to 28 February 2026. Revenue was £73.7bn and profit before tax £2.4bn. Listed in London as TSCO.",
      aside:
        "The same results statement counts “over 400 data scientists at dunnhumby”, Tesco's customer data company.",
      source: {
        label: "Tesco preliminary results 2025/26",
        url: "https://www.tescoplc.com/media/ch1fbgss/tesco-plc-preliminary-results-statement-fy26.pdf",
      },
    },
  },

  {
    id: "sainsburys",
    name: "Sainsbury's",
    scheme: "Food to Order",
    slogan: "Good data for all of us.",
    sticker: "Christmas orders hacked",
    stickerDate: "Dec 2026",
    number: "9826 3000 1512 2026",
    receipt: {
      store: "SAINSBURY'S",
      where: "FOOD TO ORDER WEBSITE",
      via: "CHRISTMAS PRE-ORDERS",
      date: "15/12/26",
      rows: [
        { item: "NAME", status: "maybe" },
        { item: "EMAIL ADDRESS", status: "maybe" },
        { item: "HOME ADDRESS", status: "maybe" },
        { item: "PHONE NUMBER", status: "maybe" },
        { item: "PASSWORD", status: "kept" },
        { item: "NECTAR DETAILS", status: "kept" },
        { item: "CARD NUMBER", status: "kept" },
      ],
      count: "NOT STATED",
    },
    story: {
      title: "Sainsbury's Food to Order",
      body: [
        "On 15 December 2026 Sainsbury's said someone had got into its Food to Order website, the one that takes Christmas pre-orders. Names, email addresses, home addresses and phone numbers may have been accessed.",
        "Sainsbury's says passwords, Nectar details and payment card numbers were not touched, and that its main groceries site and Argos were unaffected. So Nectar, the loyalty scheme Sainsbury's owns, was not breached. This was the order form for the Christmas food.",
        "Sainsbury's told customers by email. Its chief technology, marketing and data officer, Mark Given, wrote that “an unauthorised third party may have accessed some of your personal information”, and that orders would go ahead as planned.",
      ],
      earlier: [],
      sources: [
        {
          label: "ITV News, 15 December 2026",
          url: "https://www.itv.com/news/2026-12-15/sainsburys-reveals-food-to-order-customer-data-may-have-been-accessed-in-hack",
        },
        {
          label: "RTÉ, 15 December 2026",
          url: "https://www.rte.ie/news/business/2026/1215/1602995-sainsburys-customer-data-may-have-been-accessed-in-hack/",
        },
      ],
    },
    money: {
      listed: true,
      line1: "J SAINSBURY PROFIT",
      line2: "£393,000,000",
      caption:
        "Statutory profit after tax for the 52 weeks to 28 February 2026. Retail sales were £30.0bn and underlying profit before tax £718m. Listed in London as SBRY.",
      aside:
        "The same statement says its Nectar360 retail media business “now supports over 900 clients and media agencies”.",
      source: {
        label: "Sainsbury's preliminary results 2025/26",
        url: "https://corporate.sainsburys.co.uk/news/press-releases/preliminary-results-for-the-52-weeks-ended-28-february-2026/",
      },
    },
  },

  {
    id: "fidelity",
    name: "Fidelity",
    scheme: "Personal Investing",
    slogan: "Copied in high fidelity.",
    sticker: "Via email platform",
    stickerDate: "Dec 2026",
    number: "1969 1980 2312 2026",
    receipt: {
      store: "FIDELITY",
      where: "UK PERSONAL INVESTING",
      via: "VIA CUSTOMER EMAIL PLATFORM",
      date: "23/12/26",
      rows: [
        { item: "NAME", status: "taken" },
        { item: "EMAIL ADDRESS", status: "taken" },
        { item: "DATE OF BIRTH", status: "taken" },
        { item: "POSTCODE", status: "taken" },
        { item: "MONEY + INVESTMENTS", status: "kept" },
      ],
      count: "NOT DISCLOSED",
    },
    story: {
      title: "Fidelity's mailing list",
      body: [
        "Fidelity International says an unauthorised third party obtained the names, email addresses, dates of birth and postcodes of some of its UK Personal Investing customers.",
        "The details came from a platform it uses to email customers. Fidelity says that is separate from the platforms that manage investments, that money and investments are safe, and that it removed the access immediately. It has not said how many customers were affected, or whether an outside supplier ran the email platform.",
        "Its workplace pension and adviser businesses were not affected. An investment firm does need to know how old you are. Its notice does not say why the system that sends the emails held dates of birth.",
        "This is Fidelity International, which runs fidelity.co.uk. It has been independent of the American firm Fidelity Investments since 1980, and this breach was not at the American firm. The green on this card is a nod to the American firm's credit card.",
      ],
      earlier: [],
      sources: [
        {
          label: "Fidelity's own notice",
          url: "https://www.fidelity.co.uk/customer-communication/",
        },
        {
          label: "Computing, 23 December 2026",
          url: "https://www.computing.co.uk/news/2026/security/fidelity-data-breach-exposes-uk-customer-details",
        },
        {
          label: "Fidelity on its split from the US firm",
          url: "https://investment-trusts.fidelity.co.uk/about/",
        },
        {
          label: "Financial Administration Services Limited accounts for 2025",
          url: "https://find-and-update.company-information.service.gov.uk/company/01629709/filing-history",
        },
      ],
    },
    money: {
      listed: false,
      line1: "FIDELITY UK PROFIT",
      line2: "£88,568,000",
      caption:
        "Profit after tax for 2025 at FIL Holdings (UK) Limited, Fidelity International's UK holding company, on turnover of £1,219.5m. Fidelity International is not on the stock market. Its management and members of its founding family own most of it.",
      aside:
        "Financial Administration Services Limited, the part of that group that issues the fidelity.co.uk website, made a loss of £29.2m in the same year.",
      source: {
        label: "FIL Holdings (UK) Limited accounts for 2025, Companies House",
        url: "https://find-and-update.company-information.service.gov.uk/company/06737476/filing-history",
      },
    },
  },

  {
    id: "hl",
    name: "Hargreaves Lansdown",
    scheme: "Client",
    slogan: "Your data, now diversified.",
    sticker: "NI numbers obtained",
    stickerDate: "Dec 2026",
    number: "1981 0000 0912 2026",
    receipt: {
      store: "HARGREAVES LANSDOWN",
      where: "CLIENT DATA",
      via: "CAUSE NOT DISCLOSED",
      date: "09/12/26",
      rows: [
        { item: "NAME + DATE OF BIRTH", status: "taken" },
        { item: "NATIONAL INSURANCE NUMBER", status: "taken" },
        { item: "CONTACT INFORMATION", status: "taken" },
        { item: "BALANCES OF HOLDINGS", status: "taken" },
        { item: "BANK ACCOUNT DETAILS", status: "kept" },
        { item: "COPIES OF ID DOCUMENTS", status: "kept" },
        { item: "PASSWORD", status: "kept" },
      ],
      count: "NOT DISCLOSED",
    },
    story: {
      title: "Hargreaves Lansdown's client files",
      body: [
        "On 9 December 2026 the investment platform Hargreaves Lansdown confirmed that an unauthorised third party had obtained some client data. Its own update lists names, dates of birth, National Insurance numbers, contact information and account information such as balances of holdings.",
        "It says client money and investments are safe, and that it has “found no evidence” that bank account details, copies of identity documents or passwords were obtained. It says the incident is “contained and resolved”. It has not said how many clients were affected or how it happened.",
        "The company told MoneySavingExpert that anyone it has contacted was affected, and that former customers may be among them. It is offering 12 months of free credit monitoring. You can change a password, but a date of birth stays with you.",
        "Unlike a supermarket, an investment firm has to know who you are. This card is here because of what was taken, and not because the firm had no reason to hold it.",
      ],
      earlier: [],
      sources: [
        {
          label: "Hargreaves Lansdown's own update, reviewed 21 December 2026",
          url: "https://www.hl.co.uk/status",
        },
        {
          label: "MoneySavingExpert, updated 23 December 2026",
          url: "https://www.moneysavingexpert.com/news/2026/12/hargreaves-lansdown-cyber-attack/",
        },
        {
          label: "ITV News, 9 December 2026",
          url: "https://www.itv.com/news/2026-12-09/investment-giant-hargreaves-lansdown-hit-by-cyber-attack",
        },
      ],
    },
    money: {
      listed: false,
      line1: "HL GROUP PROFIT",
      line2: "£283,900,000",
      caption:
        "Statutory profit after tax for the year to 30 June 2026, on revenue of £992.0m. Hargreaves Lansdown left the stock market in 2025. CVC, Nordic Capital and the Abu Dhabi Investment Authority own it.",
      aside:
        "The same report lists cyber security as a risk, and says evolving threats “could compromise client, colleague and business information”.",
      source: {
        label: "Hargreaves Lansdown annual report 2026",
        url: "https://dam.hl.uk/AssetLink/04502d6dr728jwgtk2x8qa5m5ti5k88n/HL-Annual-Report-2026.pdf",
      },
    },
  },

  {
    id: "hmrc",
    name: "HMRC",
    scheme: "Taxpayer",
    slogan: "Losing data doesn't have to be taxing.",
    sticker: "Patch out since 2017",
    stickerDate: "Hacked 2023",
    number: "8500 0001 1812 2026",
    receipt: {
      store: "HMRC",
      where: "CALL CENTRE CONTACT RECORDS",
      via: "HACKED SEPT-OCT 2023",
      date: "18/12/26",
      rows: [
        { item: "NAME", status: "taken" },
        { item: "ADDRESS", status: "taken" },
        { item: "DATE + TIME OF CONTACT", status: "taken" },
        { item: "NI NUMBER (ONE PERSON)", status: "taken" },
        { item: "TAX ACCOUNTS", status: "kept" },
      ],
      count: "8,500,001",
    },
    story: {
      title: "HMRC and the patch from 2017",
      body: [
        "On 1 September 2023 a hacker got into an HMRC server through a flaw that had a fix available since October 2017. They took contact records for 8,500,001 people, which held names, addresses and the date and time each person had been in touch. For one person they also got a date of birth and National Insurance number.",
        "The public found out on 18 December 2026, when the data protection regulator, the Information Commission (ICO), published a formal reprimand. It found that HMRC had broken data protection law from May 2018 to December 2024. HMRC was warned about the flaw in March 2023 and decided not to patch it, because it expected to leave that data centre by the end of the year. Its own policy said high-risk fixes “MUST be applied” within 30 days.",
        "HMRC did not spot the theft. The National Cyber Security Centre tipped it off in January 2024, and HMRC reported it to the regulator that February. It did not tell the people affected. The regulator called the data low risk, found no evidence of actual harm, and made no finding that HMRC should have told them. The MP Robert Jenrick has called it a cover-up, which HMRC denies.",
        "HMRC accepts the findings in full. It says no tax accounts were accessed, it has found no evidence of fraud or financial loss linked to the incident, and it fixed the flaw in 2024. A Clubcard is optional. This one is not.",
      ],
      earlier: [
        {
          when: "October 2007",
          what: "HMRC lost two CDs in the post holding the details of every UK family claiming child benefit, about 25 million people. They included names, addresses, children's dates of birth, parents' National Insurance numbers and bank details. HMRC's chairman resigned.",
          source: {
            label: "Information Commissioner's Office",
            url: "https://ico.org.uk/for-the-public/ico-40/loss-of-uk-child-benefit-data/",
          },
        },
      ],
      sources: [
        {
          label: "HMRC's own response, 18 December 2026",
          url: "https://www.gov.uk/government/publications/hmrcs-response-to-the-information-commission-report/hmrcs-response-to-the-information-commission-report-on-a-2023-data-incident",
        },
        {
          label: "The regulator's reprimand, 18 December 2026",
          url: "https://ico.org.uk/media2/wsuewlip/hmrc-reprimand.pdf",
        },
        {
          label: "BBC News, 22 December 2026",
          url: "https://www.bbc.co.uk/news/articles/cjlyy6wxwpkxo",
        },
      ],
    },
    money: {
      listed: false,
      line1: "TAX REVENUE",
      line2: "£966,400,000,000",
      caption:
        "HMRC makes no profit. This is the total tax revenue it raised in the year to 31 March 2026, and it goes to pay for public services. It includes £202.2bn of National Insurance contributions and £3.0bn of fines and penalties.",
      aside:
        "The same report says HMRC told the regulator about 16 personal data breaches in the year, potentially affecting 2,009 customers.",
      source: {
        label: "HMRC annual report and accounts 2025 to 2026",
        url: "https://assets.publishing.service.gov.uk/media/6a4f66c406e7256c331df8a2/HMRC_annual_report_and_accounts_2025_to_2026.pdf",
      },
    },
  },

  {
    id: "range",
    name: "The Range",
    scheme: "Online account",
    slogan: "Home, leisure and your address.",
    sticker: "Account data accessed",
    stickerDate: "Dec 2026",
    number: "1989 0715 1512 2026",
    receipt: {
      store: "THE RANGE",
      where: "ONLINE ACCOUNTS AND ORDERS",
      via: "OWNER: CDS SUPERSTORES",
      date: "15/12/26",
      rows: [
        { item: "NAME", status: "taken" },
        { item: "EMAIL ADDRESS", status: "taken" },
        { item: "PHONE NUMBER", status: "taken" },
        { item: "DELIVERY + BILLING ADDRESS", status: "maybe" },
        { item: "CARD EXPIRY + PART NUMBER", status: "maybe" },
        { item: "FULL CARD + BANK DETAILS", status: "kept" },
      ],
      count: "NOT STATED",
    },
    story: {
      title: "The Range",
      body: [
        "CDS Superstores owns The Range, Wilko and Homebase. On 15 December 2026 it confirmed that an unauthorised third party had temporary access to its systems and reached customer information from online accounts and orders.",
        "For The Range that covers names, email addresses and phone numbers, and possibly delivery and billing addresses, card expiry dates and partial card numbers. The company says full card and bank details were unaffected, and that it has told the Information Commissioner's Office. This was online accounts, not a loyalty scheme.",
      ],
      earlier: [],
      sources: CDS_SOURCES,
    },
    money: CDS_MONEY,
  },

  {
    id: "homebase",
    name: "Homebase",
    scheme: "Online account",
    slogan: "Your details, brought home.",
    sticker: "Account data accessed",
    stickerDate: "Dec 2026",
    number: "1979 0306 1512 2026",
    receipt: {
      store: "HOMEBASE",
      where: "ONLINE ACCOUNTS AND ORDERS",
      via: "OWNER: CDS SUPERSTORES",
      date: "15/12/26",
      rows: [
        { item: "NAME", status: "maybe" },
        { item: "EMAIL ADDRESS", status: "maybe" },
        { item: "PHONE NUMBER", status: "maybe" },
        { item: "DELIVERY ADDRESS", status: "maybe" },
        { item: "ACCOUNT DETAILS", status: "kept" },
        { item: "PAYMENT CARD DETAILS", status: "kept" },
      ],
      count: "NOT STATED",
    },
    story: {
      title: "Homebase",
      body: [
        "Same owner as The Range, same incident. CDS Superstores confirmed on 15 December 2026 that an unauthorised third party had temporary access to its systems.",
        "Homebase customers may have had their names, email addresses, phone numbers and delivery addresses accessed. The company says account and payment card details were unaffected.",
      ],
      earlier: [],
      sources: CDS_SOURCES,
    },
    money: CDS_MONEY,
  },

  {
    id: "wilko",
    name: "wilko",
    scheme: "Online account",
    slogan: "Where the smart data goes.",
    sticker: "Account data accessed",
    stickerDate: "Dec 2026",
    number: "1930 0909 1512 2026",
    receipt: {
      store: "WILKO",
      where: "ONLINE ACCOUNTS AND ORDERS",
      via: "OWNER: CDS SUPERSTORES",
      date: "15/12/26",
      rows: [
        { item: "NAME", status: "maybe" },
        { item: "EMAIL ADDRESS", status: "maybe" },
        { item: "PHONE NUMBER", status: "maybe" },
        { item: "DELIVERY ADDRESS", status: "maybe" },
        { item: "ACCOUNT DETAILS", status: "kept" },
        { item: "PAYMENT CARD DETAILS", status: "kept" },
      ],
      count: "NOT STATED",
    },
    story: {
      title: "Wilko",
      body: [
        "Same owner as The Range, same incident. CDS Superstores confirmed on 15 December 2026 that an unauthorised third party had temporary access to its systems.",
        "Wilko customers may have had their names, email addresses, phone numbers and delivery addresses accessed. The company says account and payment card details were unaffected.",
      ],
      earlier: [],
      sources: CDS_SOURCES,
    },
    money: CDS_MONEY,
  },

  {
    id: "travelodge",
    name: "Travelodge",
    scheme: "Booking",
    slogan: "Room for one more.",
    sticker: "Booking system accessed",
    stickerDate: "Dec 2026",
    number: "1985 0630 1312 2026",
    receipt: {
      store: "TRAVELODGE",
      where: "HOTEL BOOKING SYSTEM",
      via: "AMEND + CANCEL DISABLED",
      date: "13/12/26",
      rows: [
        { item: "NAME", status: "maybe" },
        { item: "PHONE NUMBER", status: "maybe" },
        { item: "ADDRESS", status: "maybe" },
        { item: "EMAIL ADDRESS", status: "maybe" },
        { item: "HOTEL + STAY DATES", status: "maybe" },
        { item: "PAYMENT CARD DETAILS", status: "kept" },
      ],
      count: "NOT DISCLOSED",
    },
    story: {
      title: "Travelodge's booking system",
      body: [
        "Travelodge told customers that an unauthorised party had got into its booking system. Its own notice says names, phone numbers, addresses, email addresses and booking information, including hotel location and stay dates, may have been accessed. Stay dates say when you are away from home.",
        "The company says there is no indication that payment card details were accessed, and that it has told the Information Commissioner's Office. It has switched off online amendments and cancellations, so changes now go by email, with a reply in one to three business days. It declined to tell The Register how many customers were affected, when the intrusion happened or how.",
        "The notice is a page on Travelodge's website headed “Online security update”. It carries a tag asking search engines not to list it, and the home page did not link to it when this was checked. This was a hotel booking, not a loyalty scheme.",
      ],
      earlier: [
        {
          when: "August 2011",
          what: "Travelodge confirmed that someone with access to “an unencrypted section of our marketing database” had taken a small number of customers' names and email addresses, which were then used for spam. It told customers “we have taken every step to ensure this doesn't happen again”.",
          source: {
            label: "The Register, 5 August 2011",
            url: "https://www.theregister.com/2011/08/05/travelodge_email_snafu/",
          },
        },
      ],
      sources: [
        {
          label: "Travelodge's own notice",
          url: "https://www.travelodge.co.uk/news/security-update/index.html",
        },
        {
          label: "The Register, 14 December 2026",
          url: "https://www.theregister.com/cyber-crime/2026/12/14/travelodge-checks-in-with-customers-after-booking-system-breach/5316320",
        },
        {
          label: "The Caterer, 14 December 2026",
          url: "https://www.thecaterer.com/news/travelodge-warns-customers-of-cyber-security-incident",
        },
      ],
    },
    money: {
      listed: false,
      line1: "TRAVELODGE LOSS",
      line2: "-£76,300,000",
      caption:
        "Loss after tax for the year to 31 December 2025, on revenue of £1,044.3m. Travelodge is not on the stock market. Funds managed by GoldenTree Asset Management own most of it, and it publishes its accounts on its investor site.",
      aside:
        "The same annual report says Travelodge “conducted an incident management test of a simulated cyber event” in 2025.",
      source: {
        label: "Thame and London Limited annual report 2025",
        url: "https://www.travelodge.co.uk/nw/sites/default/files/TAL_2025_Final.pdf",
      },
    },
  },

  {
    id: "mag",
    name: "MAG Airports",
    scheme: "Parking",
    slogan: "Long stay, for your data.",
    sticker: "Made publicly available",
    stickerDate: "Aug 2026",
    number: "0087 0000 2708 2026",
    receipt: {
      store: "MAG AIRPORTS",
      where: "PARKING, LOUNGES + WIFI",
      via: "MAN, STANSTED, EAST MIDS",
      date: "27/08/26",
      rows: [
        { item: "EMAIL ADDRESS", status: "taken" },
        { item: "PHONE NUMBER", status: "taken" },
        { item: "VEHICLE REGISTRATION", status: "taken" },
        { item: "POSTCODE", status: "taken" },
        { item: "BANK + PAYMENT DETAILS", status: "kept" },
      ],
      count: "ABOUT 8.7 MILLION",
    },
    story: {
      title: "Three airports' car parks",
      body: [
        "Manchester Airports Group, MAG for short, runs Manchester, London Stansted and East Midlands airports. In August 2026 it said an unauthorised third party had obtained customer data from car park, lounge and Fast Track bookings and from sign-ups to the airport wifi.",
        "The data includes email addresses, phone numbers, vehicle registrations and postcodes. MAG says the system held no bank or payment details. Its notice tells affected customers “your data was made publicly available”.",
        "A spokesperson put the number at roughly 8.7 million people, and said that for the vast majority only an email address was accessed. Airports ran car parks for decades with a paper ticket at the barrier.",
      ],
      earlier: [],
      sources: [
        {
          label: "MAG's own notice",
          url: "https://www.manchesterairport.co.uk/help/data-security-incident/",
        },
        {
          label: "The Record, 27 August 2026",
          url: "https://therecord.media/cyberattack-on-manchester-airports-group-exposes-millions-customer-info",
        },
        {
          label: "Help Net Security, 28 August 2026",
          url: "https://www.helpnetsecurity.com/2026/08/28/manchester-airports-group-data-breach/",
        },
      ],
    },
    money: {
      listed: false,
      line1: "MAG PROFIT",
      line2: "£62,700,000",
      caption:
        "Profit after tax for the year to 31 March 2026, on revenue of £1,514.7m. MAG is not on the stock market. Ten Greater Manchester councils own most of it, and IFM Investors holds the rest.",
      aside: "Car parking brought in £453.3m of that revenue, more than the shops in the terminals.",
      source: {
        label: "Manchester Airports Holdings annual report 2026",
        url: "https://assets.live.dxp.maginfrastructure.com/f/73114/x/532d34acaf/mag-ar26-mahl-final.pdf",
      },
    },
  },

  {
    id: "coop",
    name: "Co-op",
    scheme: "Membership",
    slogan: "Owned by you. Copied by them.",
    sticker: "All 6.5m members",
    stickerDate: "Apr 2025",
    number: "1844 0650 0205 2025",
    receipt: {
      store: "CO-OP",
      where: "MEMBERSHIP RECORDS",
      via: "APRIL 2025 CYBER ATTACK",
      date: "02/05/25",
      rows: [
        { item: "NAME", status: "taken" },
        { item: "CONTACT DETAILS", status: "taken" },
        { item: "PASSWORD", status: "kept" },
        { item: "BANK + CARD DETAILS", status: "kept" },
        { item: "TRANSACTIONS", status: "kept" },
      ],
      count: "ALL 6.5 MILLION",
    },
    story: {
      title: "Every Co-op member",
      body: [
        "Hackers got into the Co-op's systems in April 2025. On 2 May 2025 the Co-op said they had been able to “access and extract data from one of our systems”, and that it covered “a significant number of our current and past members”. It named names and contact details, and said passwords, bank and card details and transactions were not included.",
        "In July 2025 the chief executive, Shirine Khoury-Haq, confirmed that the attackers had copied the data of all 6.5 million members. Asked whether members should worry, she said much of it was most likely “out there” anyway.",
        "Joining the Co-op costs £1. Membership is how you get the member prices on the shelf.",
      ],
      earlier: [],
      sources: [
        {
          label: "The Co-op's own statement, 2 May 2025",
          url: "https://www.co-operative.coop/media/news-releases/cyber-incident-update",
        },
        {
          label: "The Register, 16 July 2025",
          url: "https://www.theregister.com/security/2025/07/16/retailer-co-op-attackers-snatched-all-65m-member-records/594422",
        },
      ],
    },
    money: {
      listed: false,
      line1: "CO-OP GROUP LOSS",
      line2: "-£126,000,000",
      caption:
        "Underlying loss before tax for 2025, from an unaudited trading update, on revenue of £11,025m. The Co-op put the attack's cost to profit at £107m. Its members own it, so it has no share price.",
      aside:
        "The same update says active members grew 17% to 7.2 million in 2025, and sets a target of 10 million by 2030.",
      source: {
        label: "Co-op 2025 trading update, 26 March 2026",
        url: "https://assets.ctfassets.net/5ywmq66472jr/2tM4tyXybWkPAMYhG42GGM/3b697b0550d7b85d5d280d9aa2e98aaf/26_March_2026_Co-operative_Group_%C3%A2___2025_Trading_Statement.pdf",
      },
    },
  },

  {
    id: "mands",
    name: "M&S",
    scheme: "Sparks",
    slogan: "This is not just any data breach.",
    sticker: "Customer data taken",
    stickerDate: "Apr 2025",
    number: "1884 2204 1305 2025",
    receipt: {
      store: "M&S",
      where: "CUSTOMER DATA",
      via: "APRIL 2025 CYBER INCIDENT",
      date: "13/05/25",
      rows: [
        { item: "NAME + CONTACT DETAILS", status: "maybe" },
        { item: "DATE OF BIRTH", status: "maybe" },
        { item: "ONLINE ORDER HISTORY", status: "maybe" },
        { item: "HOUSEHOLD INFORMATION", status: "maybe" },
        { item: "MASKED CARD DETAILS", status: "maybe" },
        { item: "USABLE CARD DETAILS", status: "kept" },
        { item: "PASSWORD", status: "kept" },
      ],
      count: "NOT STATED",
    },
    story: {
      title: "M&S and its Sparks customers",
      body: [
        "M&S said on 22 April 2025 that it was managing a cyber incident. On 13 May 2025 it told customers that “some personal customer data has been taken”.",
        "Its own update says the data could include names, email and home addresses, phone numbers, dates of birth, online order history, household information and masked payment card details. It says usable card details and passwords were not taken. Anyone who had an M&S credit card or Sparks Pay may also have had customer reference numbers included.",
        "M&S has not said how many customers that covers. The Sparks card kept working, and M&S paused the Sparks offers.",
      ],
      earlier: [],
      sources: [
        {
          label: "M&S's own cyber update",
          url: "https://corporate.marksandspencer.com/cyber-update",
        },
        {
          label: "The Register, 13 May 2025",
          url: "https://www.theregister.com/security/2025/05/13/ms-admits-cybercrooks-made-off-with-customer-info/1507185",
        },
      ],
    },
    money: {
      listed: true,
      line1: "M&S GROUP PROFIT",
      line2: "£236,200,000",
      caption:
        "Profit after tax for the 52 weeks to 28 March 2026. Profit before tax was £364.6m on revenue of £17,273.6m, after £131.3m of costs from the cyber incident. Listed in London as MKS.",
      aside:
        "The same results say “Sparks has been relaunched, with the aim of improved personalisation”.",
      source: {
        label: "M&S full year results 2025/26",
        url: "https://corporate.marksandspencer.com/sites/marksandspencer/files/2026-05/fy26-rns.pdf",
      },
    },
  },
];
