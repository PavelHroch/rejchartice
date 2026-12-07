const DATA = {
  "meta": {
    "nazev_projektu": "Rodinný dům Rejchartice 58 — okna a dveře",
    "poznamka": "Okna/dveře/montáž musí splňovat podmínky NZÚ (až na výjimky * - levnější profil, v nezateplené části).",
    "investor": {
      "jmeno": "Pavel Hroch",
      "telefon": "+420 739 049 616",
      "email": "kontakt@pavelhroch.cz",
      "adresa": "Rejchartice 58, Šumperk 787 01"
    },
    "nahled_domu": { "nazev": "Pohledy domu", "obrazek": "img/pohledy-domu.jpg" },
    "dekory": [
      { "nadpis": "Dekor rámů", "polozky": [
        { "nazev": "Woodec oat", "obrazek": "img/woodec-oat.jpg" }
      ] },
      { "nadpis": "Dekor foto", "polozky": [
        { "obrazek": "img/woodec-oat-foto.jpg", "foto": true }
      ] },
      { "nadpis": "Kliky okna", "polozky": [
        { "obrazek": "img/kliky-okna.jpg", "foto": true }
      ] },
      { "nadpis": "Kliky dveře", "polozky": [
        { "obrazek": "img/kliky-dvere.jpg", "foto": true }
      ] }
    ],
    "materialy": [
      { "label": "Barva rámu a křídla", "hodnota": "Woodec oat", "barva": "#c8ad85", "obrazek": "img/woodec-oat.jpg" },
      { "label": "Levnější profil (sklep) — rám, křídlo, rám sítě", "hodnota": "Šedá (dle kamenného základu)", "barva": "#8f8d88" },
      { "label": "Barva rolety/žaluzie", "hodnota": "Bílá", "barva": "#ffffff" },
      { "label": "Vodící lišty rolet", "hodnota": "Woodec oat (dekor oken)", "barva": "#c8ad85", "obrazek": "img/woodec-oat.jpg" },
      { "label": "Parapet vnější", "hodnota": "Bílá", "barva": "#ffffff" },
      { "label": "Parapet vnitřní", "hodnota": "Bílá", "barva": "#ffffff" },
      { "label": "Barva rámu sítě", "hodnota": "Woodec oat", "barva": "#c8ad85", "obrazek": "img/woodec-oat.jpg" },
      { "label": "Barva sítoviny", "hodnota": "Tmavě šedá", "barva": "#4a4d50" },
      { "label": "Těsnění", "hodnota": "Hnědá, sklep šedá/černá", "barva": "#b08a64" },
      { "label": "Kování (panty, kliky)", "hodnota": "zlaté / mosaz / bronz", "barva": "#c9a227" },
      { "label": "Skla", "hodnota": "čirá", "barva": "#dbe9ee" },
      { "label": "Sklo (vchodové dveře)", "hodnota": "kůra", "barva": "#dde3e3" }
    ]
  },
  "zmeny": [
    {
      "datum": "2026-12-04",
      "polozky": [
        "S12, S13, S14: otevíravé ven (dřív dovnitř).",
        "S12, S13, S14: výška 2000 mm (dřív 2050 / 2050 / 1950).",
        "S13: pravé (dřív levé).",
        "S12: prohozená křídla — širší 1000 mm vlevo, užší 600 mm vpravo.",
        "S12, S13, S14: jen otvíravé (dřív otvíravé + sklopné) — ven otevíravé nejdou sklopit."
      ]
    },
    {
      "datum": "2026-12-03",
      "polozky": [
        "Pozn.: žaluzie a rolety upraveny z technických důvodů.",
        "Přízemí — venkovní žaluzie jen na O2a, O2b a O4, celkem 4 ks (O2a/O2b dřív rolety, O3 rolety zrušeny).",
        "Patro — rolety jen na O6 (2 ks, dřív 4) a O7 (3 ks, dřív 5).",
        "Ostatní okna bez žaluzií i rolet."
      ]
    },
    {
      "datum": "2026-10-26",
      "polozky": [
        "D16 a D17: výška dveří 2100 mm (dřív 2200)."
      ]
    },
    {
      "datum": "2026-10-22",
      "polozky": [
        "Žaluzie i rolety: chceme „hloupé“ motory bez wifi (s možností dodatečně zapojit Sonoff/Shelly).",
        "Vodící lišty rolet v dekoru oken (Woodec oat)."
      ]
    },
    {
      "datum": "2026-10-20",
      "polozky": [
        "O3, O6, O7: místo přípravy rolet budou rolety komplet."
      ]
    },
    {
      "datum": "2026-10-12",
      "polozky": [
        "Doplněna barva těsnění: hnědá, sklep (S12–S15) šedá/černá.",
        "Levnější profil (sklep, S12–S15): rám, křídlo i rám sítě v šedé barvě (dle kamenného základu).",
        "S12: zámek oboustranný."
      ]
    },
    {
      "datum": "2026-10-09",
      "polozky": [
        "O2a, O2b: místo venkovních žaluzií budou rolety komplet."
      ]
    }
  ],
  "okna": [
    {
      "id": "O1",
      "nazev": "Fix",
      "sirka_mm": 3000,
      "vyska_mm": 2200,
      "parapet_mm": 0,
      "preklad_mm": 2200,
      "plocha_m2": 6.60,
      "pocet": 2,
      "mistnosti": { "prizemi": 2 },
      "deleni": [
        { "sirka_mm": 3000, "otevirani": "FIX" }
      ],
      "bezpecnostni_sklo": true,
      "purenit_cm": 20,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    },
    {
      "id": "O2a",
      "nazev": "Balkonové dvojité V",
      "bezprahove": true,
      "rozdeleno": true,
      "venkovni_parapet": false,
      "sirka_mm": 1800,
      "vyska_mm": 2100,
      "parapet_mm": 0,
      "preklad_mm": 2100,
      "plocha_m2": 3.78,
      "pocet": 1,
      "mistnosti": { "prizemi": 1 },
      "strana_domu": { "levy": 1 },
      "deleni": [
        { "sirka_mm": 900, "otevirani": "OS-L" },
        { "sirka_mm": 900, "otevirani": "OS-P" }
      ],
      "smer_otevirani": "dovnitr",
      "zamek": "Ano - oboustranný",
      "purenit_cm": 20,
      "sit_otevirani": 1,
      "venk_zaluzie": 1,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    },
    {
      "id": "O2b",
      "nazev": "Balkonové dvojité V",
      "bezprahove": true,
      "stejne_cislo_jako_predchozi": true,
      "venkovni_parapet": false,
      "sirka_mm": 1800,
      "vyska_mm": 2100,
      "parapet_mm": 0,
      "preklad_mm": 2100,
      "plocha_m2": 3.78,
      "pocet": 1,
      "mistnosti": { "prizemi": 1 },
      "strana_domu": { "pravy": 1 },
      "deleni": [
        { "sirka_mm": 900, "otevirani": "OS-L" },
        { "sirka_mm": 900, "otevirani": "OS-P" }
      ],
      "smer_otevirani": "dovnitr",
      "purenit_cm": 20,
      "sit_otevirani": 1,
      "venk_zaluzie": 1,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    },
    {
      "id": "O3",
      "nazev": "Dvojité Vyšší",
      "sirka_mm": 1800,
      "vyska_mm": 1400,
      "parapet_mm": 800,
      "vnitrni_parapet_mm": 300,
      "preklad_mm": 2200,
      "plocha_m2": 2.52,
      "pocet": 2,
      "mistnosti": { "prizemi": 2 },
      "strana_domu": { "levy": 1, "pravy": 1 },
      "deleni": [
        { "sirka_mm": 900, "otevirani": "OS-L" },
        { "sirka_mm": 900, "otevirani": "OS-P" }
      ],
      "smer_otevirani": "dovnitr",
      "sit_fix": 1,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    },
    {
      "id": "O4",
      "nazev": "Dvojité Menší Nižší",
      "poznamka": "kuchyň",
      "sirka_mm": 1500,
      "vyska_mm": 1200,
      "parapet_mm": 900,
      "vnitrni_parapet_mm": 300,
      "preklad_mm": 2100,
      "plocha_m2": 1.80,
      "pocet": 2,
      "mistnosti": { "prizemi": 2 },
      "strana_domu": { "levy": 1, "pravy": 1 },
      "deleni": [
        { "sirka_mm": 750, "otevirani": "OS-L" },
        { "sirka_mm": 750, "otevirani": "OS-P" }
      ],
      "smer_otevirani": "dovnitr",
      "bez_parapetu": true,
      "sit_fix": 2,
      "venk_zaluzie": 2,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    },
    {
      "id": "O5",
      "nazev": "Dvojité Menší Vyšší - Přístavba",
      "sirka_mm": 1500,
      "vyska_mm": 1400,
      "parapet_mm": 800,
      "vnitrni_parapet_mm": 300,
      "preklad_mm": 2200,
      "plocha_m2": 2.10,
      "pocet": 1,
      "mistnosti": { "prizemi": 1 },
      "strana_domu": { "levy": 1 },
      "deleni": [
        { "sirka_mm": 750, "otevirani": "OS-L" },
        { "sirka_mm": 750, "otevirani": "OS-P" }
      ],
      "smer_otevirani": "dovnitr",
      "sit_fix": 1,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    },
    {
      "id": "O6",
      "nazev": "Dvojité Nižší",
      "sirka_mm": 1800,
      "vyska_mm": 1300,
      "parapet_mm": 800,
      "vnitrni_parapet_mm": 300,
      "preklad_mm": 2100,
      "plocha_m2": 2.34,
      "pocet": 4,
      "mistnosti": { "patro": 4 },
      "strana_domu": { "levy": 2, "pravy": 2 },
      "deleni": [
        { "sirka_mm": 900, "otevirani": "OS-L" },
        { "sirka_mm": 900, "otevirani": "OS-P" }
      ],
      "smer_otevirani": "dovnitr",
      "sit_fix": 4,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 2,
      "rolety_priprava": 0
    },
    {
      "id": "O7",
      "nazev": "Dvojité Menší Nižší",
      "sirka_mm": 1500,
      "vyska_mm": 1300,
      "parapet_mm": 800,
      "vnitrni_parapet_mm": 300,
      "preklad_mm": 2100,
      "plocha_m2": 1.95,
      "pocet": 5,
      "mistnosti": { "patro": 5 },
      "strana_domu": { "levy": 2, "pravy": 3 },
      "deleni": [
        { "sirka_mm": 750, "otevirani": "OS-L" },
        { "sirka_mm": 750, "otevirani": "OS-P" }
      ],
      "smer_otevirani": "dovnitr",
      "sit_fix": 5,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 3,
      "rolety_priprava": 0
    },
    {
      "id": "O8",
      "nazev": "Dvojité Menší Koupelna",
      "sirka_mm": 1150,
      "vyska_mm": 1050,
      "parapet_mm": 800,
      "vnitrni_parapet_mm": 300,
      "preklad_mm": 1850,
      "plocha_m2": 1.2075,
      "pocet": 1,
      "mistnosti": { "patro": 1 },
      "strana_domu": { "levy": 1 },
      "deleni": [
        { "sirka_mm": 575, "otevirani": "OS-L" },
        { "sirka_mm": 575, "otevirani": "OS-P" }
      ],
      "smer_otevirani": "dovnitr",
      "bez_parapetu": true,
      "sit_fix": 1,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    },
    {
      "id": "O9",
      "nazev": "Koupelnové",
      "sirka_mm": 750,
      "vyska_mm": 1300,
      "parapet_mm": 800,
      "vnitrni_parapet_mm": 300,
      "preklad_mm": 2100,
      "plocha_m2": 0.98,
      "pocet": 1,
      "mistnosti": { "patro": 1 },
      "strana_domu": { "levy": 1 },
      "deleni": [
        { "sirka_mm": 750, "otevirani": "OS-L" }
      ],
      "smer_otevirani": "dovnitr",
      "bez_parapetu": true,
      "sit_fix": 1,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    },
    {
      "id": "O10",
      "nazev": "Balkonové dvojité M",
      "bezprahove": true,
      "venkovni_parapet": false,
      "sirka_mm": 1800,
      "vyska_mm": 2100,
      "parapet_mm": 0,
      "preklad_mm": 2100,
      "plocha_m2": 3.78,
      "pocet": 1,
      "mistnosti": { "patro": 1 },
      "strana_domu": { "levy": 1 },
      "deleni": [
        { "sirka_mm": 900, "otevirani": "OS-L" },
        { "sirka_mm": 900, "otevirani": "OS-P" }
      ],
      "smer_otevirani": "dovnitr",
      "sit_otevirani": 0,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    },
    {
      "id": "O11",
      "nazev": "Podkroví",
      "sirka_mm": 650,
      "vyska_mm": 950,
      "parapet_mm": null,
      "preklad_mm": null,
      "plocha_m2": 0.62,
      "pocet": 2,
      "mistnosti": { "patro": 2 },
      "strana_domu": { "pravy": 2 },
      "deleni": [
        { "sirka_mm": 650, "otevirani": "OS-P" }
      ],
      "smer_otevirani": "dovnitr",
      "sit_fix": 2,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    }
  ],
  "okna_sklepni": {
    "poznamka": "Další vedlejší sklepní okna, možno udělat v levnějším profilu - nevytápěná část domu",
    "polozky": [
      {
        "id": "S12",
        "nazev": "Vedlejší sklepní — dvojité",
        "bezprahove": true,
        "levnejsi_profil": true,
        "venkovni_parapet": false,
        "sirka_mm": 1600,
        "vyska_mm": 2000,
        "plocha_m2": 3.2,
        "pocet": 1,
        "mistnosti": { "sklep": 1 },
        "strana_domu": { "pravy": 1 },
        "deleni": [
          { "sirka_mm": 1000, "otevirani": "O-L" },
          { "sirka_mm": 600, "otevirani": "O-P" }
        ],
        "smer_otevirani": "ven",
        "zamek": "Ano - oboustranný",
        "venk_zaluzie": 0,
        "venk_zaluzie_priprava": 0,
        "rolety": 0,
        "rolety_priprava": 0
      },
      {
        "id": "S13",
        "nazev": "Vedlejší sklepní",
        "bezprahove": true,
        "levnejsi_profil": true,
        "venkovni_parapet": false,
        "sirka_mm": 1000,
        "vyska_mm": 2000,
        "plocha_m2": 2.0,
        "pocet": 1,
        "mistnosti": { "sklep": 1 },
        "strana_domu": { "pravy": 1 },
        "deleni": [
          { "sirka_mm": 1000, "otevirani": "O-P" }
        ],
        "smer_otevirani": "ven",
        "zamek": "Ano - oboustranný",
        "venk_zaluzie": 0,
        "venk_zaluzie_priprava": 0,
        "rolety": 0,
        "rolety_priprava": 0
      },
      {
        "id": "S14",
        "nazev": "Vedlejší sklepní",
        "bezprahove": true,
        "levnejsi_profil": true,
        "venkovni_parapet": false,
        "sirka_mm": 1000,
        "vyska_mm": 2000,
        "plocha_m2": 2.0,
        "pocet": 2,
        "mistnosti": { "sklep": 2 },
        "strana_domu": { "levy": 2 },
        "deleni": [
          { "sirka_mm": 1000, "otevirani": "O-L" }
        ],
        "smer_otevirani": "ven",
        "zamek": "Ano - oboustranný",
        "venk_zaluzie": 0,
        "venk_zaluzie_priprava": 0,
        "rolety": 0,
        "rolety_priprava": 0
      },
      {
        "id": "S15",
        "nazev": "Sklepní",
        "levnejsi_profil": true,
        "venkovni_parapet": false,
        "sirka_mm": 800,
        "vyska_mm": 800,
        "parapet_mm": null,
        "preklad_mm": null,
        "plocha_m2": 0.64,
        "pocet": 1,
        "mistnosti": { "sklep": 1 },
        "strana_domu": { "levy": 1 },
        "deleni": [
          { "sirka_mm": 800, "otevirani": "OS-L" }
        ],
        "smer_otevirani": "dovnitr",
        "sit_fix": 1,
        "venk_zaluzie": 0,
        "venk_zaluzie_priprava": 0,
        "rolety": 0,
        "rolety_priprava": 0
      }
    ]
  },
  "dvere": [
    {
      "id": "D16",
      "nazev": "Vchodové hlavní přízemí",
      "poznamka": "do otvoru 130×240 cm — přidat rozšiřovací profil",
      "rozsirovaci_profil_mm": { "boky": 100, "nahore": 200 },
      "montaz_vnitrni_hrana": true,
      "bezprahove": true,
      "plny_panel": true,
      "sirka_mm": 1100,
      "vyska_mm": 2100,
      "plocha_m2": 2.31,
      "pocet": 1,
      "mistnosti": { "prizemi": 1 },
      "strana_domu": { "pravy": 1 },
      "deleni": [
        { "sirka_mm": 1100, "otevirani": "VD-P" }
      ],
      "smer_otevirani": "dovnitr",
      "zamek": true,
      "purenit_cm": 20,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    },
    {
      "id": "D17",
      "nazev": "Vchodové vedlejší přízemí",
      "bezprahove": true,
      "plny_panel": true,
      "sirka_mm": 1000,
      "vyska_mm": 2100,
      "plocha_m2": 2.10,
      "pocet": 2,
      "mistnosti": { "prizemi": 2 },
      "strana_domu": { "levy": 1, "pravy": 1 },
      "deleni": [
        { "sirka_mm": 1000, "otevirani": "VD-L" }
      ],
      "smer_otevirani": "dovnitr",
      "zamek": true,
      "purenit_cm": 20,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    },
    {
      "id": "D18",
      "nazev": "Vchodové vedlejší patro 3+1",
      "bezprahove": true,
      "plny_panel": true,
      "sirka_mm": 1000,
      "vyska_mm": 2100,
      "plocha_m2": 2.10,
      "pocet": 1,
      "mistnosti": { "patro": 1 },
      "strana_domu": { "pravy": 1 },
      "deleni": [
        { "sirka_mm": 1000, "otevirani": "VD-P" }
      ],
      "smer_otevirani": "dovnitr",
      "zamek": true,
      "purenit_cm": 20,
      "venk_zaluzie": 0,
      "venk_zaluzie_priprava": 0,
      "rolety": 0,
      "rolety_priprava": 0
    }
  ]
};
