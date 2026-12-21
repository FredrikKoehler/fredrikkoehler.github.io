/*
 * Släktdata för /slakt/
 *
 * Uppdatera den här filen när nya fynd eller fler grenar ska läggas till.
 * Sidan läser all synlig släkttext härifrån.
 *
 * Så här lägger du till en ny gren senare, till exempel fädernelinjen Köhler:
 * 1. Kopiera ett grenobjekt i "branches".
 * 2. Ge grenen ett nytt id, en titel och egna generationer.
 * 3. Lägg till nya källänkar i "archiveLinks" bara om de är kontrollerade.
 *
 * Statusvärden:
 *   belagt                 = Belagt i originalkälla
 *   stark-arbetshypotes    = Stark arbetshypotes
 *   arbetshypotes          = Arbetshypotes
 *
 * Använd bara datum, namn och källor som är kontrollerade.
 * Undvik långa tankstreck i all synlig text.
 */
window.SLAKT_DATA = {
  meta: {
    title: "Morfars släktgren: från Strängnäs till Hälsingland",
    subtitle:
      "Den här sidan följer Christina Elisabeth Perssons fädernelinje, alltså hennes fars släkt bakåt i tiden.",
    updated: "21 december 2026",
    documentTitle: "Morfars släktgren: från Strängnäs till Hälsingland",
  },

  discovery: {
    heading: "Den stora upptäckten",
    paragraphs: [
      "I den gamla MyHeritage-filen hade morfar Georg Lars Olof Persson av misstag kopplats till fel farfar i Södermanland. Där stod en Georg född 1892 och Per Gustaf Andersson från Björskog.",
      "När morfars egen födelseuppgift från 1917 i Strängnäs kontrollerades, ledde spåret norrut till Hälsingland: till Bollnäs och byn Roteberg i Ovanåker.",
    ],
    legend:
      "Heldragna linjer och gröna märken betyder att uppgiften är belagd i originalkälla. Streckade linjer och bärnstensfärgade märken betyder arbetshypotes, där den sista länken fortfarande kontrolleras.",
  },

  tree: {
    heading: "Visuellt släktträd på fädernet",
    intro:
      "Det äldsta ledet står överst. Trädet leder sedan nedåt till Christina Elisabeth Persson.",
    filterAll: "Hela grenen (7 led)",
    filterVerified: "Endast helt belagda led (5 led)",
    filterLabel: "Välj vilka led som ska visas",
  },

  generationsSection: {
    heading: "Generation för generation",
    intro:
      "Här börjar vi med Christina Elisabeth Persson och går sedan bakåt, led för led. Kontrollerade uppgifter och arbetshypoteser är tydligt åtskilda.",
  },

  errorSection: {
    heading: "Vad som var fel i det gamla trädet",
    paragraphs: [
      "Den gamla MyHeritage-kopplingen gick till Georg Persson, född 7 april 1892 i Kloster, och vidare till Per Gustaf Andersson, född 1844 i Björskog, och Anna Olivia Carlsson. Den kopplingen är motbevisad.",
      "De belagda uppgifterna finns i Strängnäs stadsförsamlings födelsebok C/9 och församlingsbok A II/6. I C/9 står att Georg Lars Olof Persson föddes 4 juli 1917 i Strängnäs stadsförsamling. I A II/6 står att hans far var Ernst Georg Persson, född 21 augusti 1895 i Edstuga, Bollnäs.",
    ],
  },

  sourcesSection: {
    heading: "Originalkällor i Riksarkivet",
    intro:
      "Här finns de kontrollerade bilderna i Riksarkivet. Länkarna öppnas i en ny flik.",
  },

  statusLabels: {
    belagt: "Belagt i originalkälla",
    "stark-arbetshypotes": "Stark arbetshypotes",
    arbetshypotes: "Arbetshypotes",
  },

  branches: [
    {
      id: "christina-faderne",
      title: "Christina Elisabeth Perssons fädernelinje",
      generations: [
        {
          id: "pehr-margta",
          led: 7,
          status: "arbetshypotes",
          names: "Pehr Persson och Margta Olofsdotter",
          role: "Bonden och gamle sexmannen, med hustru",
          treeSummary:
            "Nämns i Ovanåkers vigselbok 1812 som föräldrar till drängen Olof Persson i Roteberg.",
          details: [
            "I Ovanåkers vigselbok 24 november 1812 gifter sig drängen Olof Persson i Roteberg, son till bonden och gamle sexmannen Pehr Persson och hustrun Margta Olofsdotter, med pigan Anna Hansdotter i Roteberg.",
          ],
          remaining:
            "Vad som återstår: kontrollera i äldre husförhörslängder och bouppteckningar att detta vigselpar verkligen är samma par som Wargs Olof Persson och Anna Hansdotter, eftersom Anna i husförhörslängderna uppges vara född i Ore.",
          sources: [
            {
              citation: "Ovanåker SE/HLA/1010152/E I/1, bild 19",
              url: "https://sok.riksarkivet.se/bildvisning/C0031977_00019",
            },
          ],
        },
        {
          id: "wargs-olof-anna",
          led: 6,
          status: "stark-arbetshypotes",
          names: "Wargs Olof Persson och Anna Hansdotter",
          role: "Husmannen och hans hustru i Roteberg",
          treeSummary:
            "Fick sonen Pehr 25 maj 1815 i Roteberg. Kopplingen till soldaten Per Lust kontrolleras fortfarande.",
          details: [
            "Wargs Olof Persson föddes 27 juni 1785. Hans hustru Anna Hansdotter föddes 1784 i Ore, Kopparbergs län.",
            "De fick sonen Pehr på exakt rätt dag, 25 maj 1815 i Roteberg, tillsammans med syskonen Brita (1813), Nils (1817), Margta (1820) och Anna (1823).",
            "Olof avled 31 juli 1828 i Roteberg, 43 år gammal. Bouppteckningen 15 september 1828 bekräftar änkan och alla fem omyndiga barn och visar en behållning på 319 riksdaler 38 skilling banco. Gården värderades till 100 riksdaler banco.",
          ],
          remaining:
            "Vad som återstår: följa sonen Pehr (född 1815) genom flyttnotiserna i husförhörslängderna på 1830-talet för att helt låsa att han är samma person som soldaten Per Lust.",
          sources: [
            {
              citation: "Ovanåker SE/HLA/1010152/C/1, bild 43",
              url: "https://sok.riksarkivet.se/bildvisning/C0031972_00043",
            },
            {
              citation: "Ovanåker A I/9, sidan 189",
              url: null,
            },
            {
              citation: "Ovanåker A I/10, sidan 217",
              url: null,
            },
            {
              citation: "Ovanåker A I/14, sidan 202",
              url: null,
            },
            {
              citation: "Ovanåker F/2, bild 50",
              url: null,
            },
            {
              citation:
                "Alfta tingslags häradsrätt SE/HLA/1040031/F II/14a, nr 99, bild 263 och 264",
              url: "https://sok.riksarkivet.se/bildvisning/C0102454_00263",
            },
          ],
        },
        {
          id: "per-lust-ella",
          led: 5,
          status: "belagt",
          names: "Per Lust och Ella Jönsdotter",
          role: "Farfars farfar och farfars farmor",
          treeSummary:
            "Ordinarie soldat nr 26, bosatt i Roteberg, Ovanåker. Vigda 1842.",
          details: [
            "Per Lust föddes 25 maj 1815 och var bosatt i Roteberg, Ovanåker.",
            "Han antogs 10 december 1840 som soldat nr 26 vid Hälsinge regemente, Alfta kompani, med regementsnummer 926 och roten Edsbyn 2 och Roteberg 5.",
            "I generalmönsterrullan 1843 antecknades han som 28 år, med 3 tjänsteår, 5 fot 8 tum lång (ca 168 cm) och gift.",
            "Han vigdes 29 mars 1842 i Ovanåker med Ella Jönsdotter, född 13 januari 1817. Barn: Ella (1845), Olof (1848), Jonas (1850) och Anna (1853).",
          ],
          remaining: null,
          sources: [
            {
              citation:
                "Ovanåker SE/HLA/1010152/A I/16 (1847 till 1860), bild 239, sidan 221",
              url: "https://sok.riksarkivet.se/bildvisning/C0031953_00239",
            },
            {
              citation: "Ovanåker SE/HLA/1010152/E I/2, bild 5",
              url: "https://sok.riksarkivet.se/bildvisning/A0010781_00005",
            },
            {
              citation:
                "Krigsarkivet, Generalmönsterrullor, Hälsinge regemente SE/KrA/0023/0/697 (1843), bild 275",
              url: null,
            },
          ],
        },
        {
          id: "olof-karin",
          led: 4,
          status: "belagt",
          names: "Olof Persson och Karin Persdotter",
          role: "Farfars far och farfars mor",
          treeSummary:
            "Olof föddes 1848 i Roteberg, Ovanåker, och blev bonde i Edstuga, Bollnäs.",
          details: [
            "Olof Persson föddes 7 mars 1848 och döptes 8 mars i Roteberg, Ovanåker i Hälsingland. Han var bonde i Edstuga, Bollnäs.",
            "Han vigdes 18 maj 1873 med Karin Persdotter, född 10 juni 1851 i Ovanåker.",
          ],
          remaining: null,
          sources: [
            {
              citation: "Ovanåker SE/HLA/1010152/C/2, bild 55",
              url: "https://sok.riksarkivet.se/bildvisning/C0031973_00055",
            },
          ],
        },
        {
          id: "ernst-hilda",
          led: 3,
          status: "belagt",
          names: "Ernst Georg Persson och Hilda Lovisa Larsson",
          role: "Farfar och farmor",
          treeSummary:
            "Ernst Georg föddes 1895 i Edstuga, Bollnäs. Familjen flyttade till Strängnäs 1916.",
          details: [
            "Ernst Georg Persson föddes 21 augusti 1895 i Edstuga, Bollnäs i Hälsingland. Han var kreaturshandlare.",
            "Han flyttade från Västra Vingåker till Strängnäs 24 november 1916.",
            "Han vigdes 16 december 1916 med Hilda Lovisa Larsson, född 3 augusti 1892 i Frustuna.",
          ],
          remaining: null,
          sources: [
            {
              citation: "Strängnäs SE/ULA/11471/A II/6, bild 262, sidan 305",
              url: "https://sok.riksarkivet.se/bildvisning/00159090_00262",
            },
            {
              citation:
                "Bollnäs SE/HLA/1010020/C/11, bild 35, sidan 31, nr 243",
              url: "https://sok.riksarkivet.se/bildvisning/00185931_00035",
            },
            {
              citation: "Bollnäs SE/HLA/1010020/A II a/2, bild 14, sidan 5",
              url: null,
            },
          ],
        },
        {
          id: "georg",
          led: 2,
          status: "belagt",
          names: "Georg Lars Olof Persson",
          role: "Far och morfar",
          treeSummary:
            "Född 4 juli 1917 i Strängnäs stadsförsamling. Död 12 mars 1998 i Stockholm.",
          details: [
            "Georg Lars Olof Persson föddes 4 juli 1917 i Strängnäs stadsförsamling och dog 12 mars 1998 i Stockholm.",
            "Han är Christina Elisabeth Perssons far.",
          ],
          remaining: null,
          sources: [
            {
              citation:
                "Strängnäs stadsförsamling SE/ULA/11471/C/9, bild 165, sidan 161, nr 32",
              url: "https://sok.riksarkivet.se/bildvisning/00159117_00165",
            },
          ],
        },
        {
          id: "christina",
          led: 1,
          status: "belagt",
          statusLabel: "Belagt",
          names: "Christina Elisabeth Persson",
          role: "Utgångspunkt för grenen",
          treeSummary: "Född 10 juni 1947 i Stockholm.",
          details: [
            "Christina Elisabeth Persson föddes 10 juni 1947 i Stockholm. Hon är utgångspunkten för den här grenen på fädernet.",
          ],
          remaining: null,
          sources: [],
        },
      ],
    },
  ],

  archiveLinks: [
    {
      label: "Strängnäs födelsebok 1917 (C/9, bild 165)",
      url: "https://sok.riksarkivet.se/bildvisning/00159117_00165",
    },
    {
      label: "Strängnäs församlingsbok (A II/6, bild 262)",
      url: "https://sok.riksarkivet.se/bildvisning/00159090_00262",
    },
    {
      label: "Bollnäs födelsebok 1895 (C/11, bild 35)",
      url: "https://sok.riksarkivet.se/bildvisning/00185931_00035",
    },
    {
      label: "Ovanåker födelsebok 1848 (C/2, bild 55)",
      url: "https://sok.riksarkivet.se/bildvisning/C0031973_00055",
    },
    {
      label: "Ovanåker husförhörslängd 1847 till 1860 (A\u00a0I/16, bild 239)",
      url: "https://sok.riksarkivet.se/bildvisning/C0031953_00239",
    },
    {
      label: "Ovanåker vigselbok 1842 (E I/2, bild 5)",
      url: "https://sok.riksarkivet.se/bildvisning/A0010781_00005",
    },
    {
      label: "Ovanåker födelsebok 1815 (C/1, bild 43)",
      url: "https://sok.riksarkivet.se/bildvisning/C0031972_00043",
    },
    {
      label: "Alfta tingslags bouppteckning 1828 (F II/14a, bild 263)",
      url: "https://sok.riksarkivet.se/bildvisning/C0102454_00263",
    },
    {
      label: "Ovanåker vigselbok 1812 (E I/1, bild 19)",
      url: "https://sok.riksarkivet.se/bildvisning/C0031977_00019",
    },
  ],
};
