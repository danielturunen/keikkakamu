const sources = {
  guidePdf: {
    title: "Ensihoito-opas PDF",
    meta: "9. uudistettu painos, paikallinen tiedosto, 159 sivua",
    local: true,
  },
  cleanMd: {
    title: "ensihoitomateriaali_siistitty.md",
    meta: "paikallinen koonti: tehtavakoodit, vasteet ja ajalliset tavoitteet",
    local: true,
  },
  finlex: {
    title: "STM / Finlex 585/2017",
    meta: "ensihoitopalvelu ja palvelutasopaatos",
    url: "https://www.finlex.fi/fi/laki/alkup/2017/20170585",
  },
  khElvytys: {
    title: "Kaypa hoito: Elvytys",
    meta: "ABCDE, PPE, defibrillointi ja elvytyksen periaatteet",
    url: "https://www.kaypahoito.fi/hoi17010",
  },
  khAvh: {
    title: "Kaypa hoito: Aivoinfarkti ja TIA",
    meta: "AVH:n varhainen tunnistus ja aikaikkuna",
    url: "https://www.kaypahoito.fi/hoi50051",
  },
  mdnPwa: {
    title: "MDN: PWA installability",
    meta: "manifesti, kuvakkeet, service worker ja HTTPS/localhost",
    url: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable",
  },
};

const priorityProfiles = {
  A: {
    title: "A – välitön",
    tone: "red",
    summary:
      "Oleta henkea uhkaava peruselintoiminnon hairio. Tee cABCDE heti, jaa roolit ja pyyda lisaresurssi matalalla kynnyksella.",
    time: "Aika kriittinen: toimi minuuttitasolla.",
    source:
      "A-D vaste tulee tehtavakooditaulukosta ja alueellinen tavoittamistavoite palvelutasopaatoksesta. Alla olevat tavoiteajat ovat oppaan kliinisia ajallisia tavoitteita.",
  },
  B: {
    title: "B – kiireellinen",
    tone: "amber",
    summary:
      "Tila voi huonontua nopeasti. Tee peruselintoimintojen arvio ennen pitkia taustakysymyksia ja paata kuljetuslinja ajoissa.",
    time: "Nopea tavoittaminen ja varhainen uudelleenarvio.",
    source:
      "Tarkka tavoittamisaika on aluekohtainen. Kayta oppaan ajallisia tavoitteita kohteessa tapahtuvan toiminnan rytmittamiseen.",
  },
  C: {
    title: "C – nopea arvio",
    tone: "blue",
    summary:
      "Peruselintoiminnot vaikuttavat vakaammilta, mutta tee ABCDE kokonaan ja etsi hiljaiset riskit: ika, antikoagulaatio, infektio, yksinasuminen.",
    time: "Ei saa muuttua odotteluksi, jos loydos muuttuu.",
    source:
      "C-luokan vaste ja tavoittaminen vahvistetaan oman hyvinvointialueen palvelutasopaatoksesta.",
  },
  D: {
    title: "D – ei kiireellinen",
    tone: "green",
    summary:
      "Rauhallinen vaste ei poista arviointivelvollisuutta. Varmista paatoskyky, kotiin jaamisen turvallisuus ja selkea jatko.",
    time: "Aikaa on enemman, mutta piileva riski voi nostaa luokan.",
    source:
      "D-luokan vaste on aluekohtainen. Jos peruselintoiminto tai riskiloydos hairiintyy, nosta kiireellisyys.",
  },
};

const taskCodes = [
  ["700", "Peruselintoiminnan hairio: eloton", "A, B", "arrest"],
  ["701", "Peruselintoiminnan hairio: elvytys", "A", "arrest"],
  ["702", "Peruselintoiminnan hairio: tajuttomuus", "A, B", "unconscious"],
  ["703", "Peruselintoiminnan hairio: hengitysvaikeus", "A, B, C", "dyspnea"],
  ["704", "Peruselintoiminnan hairio: rintakipu", "A, B, C", "chestPain"],
  ["705", "Peruselintoiminnan hairio: rytmihairio", "A, B, C", "chestPain"],
  ["706", "Peruselintoiminnan hairio: aivoverenkiertohairio", "B, C", "stroke"],
  ["707", "Ensihoitopalveluun kuuluva hoitolaitossiirto", "B, C, D", "transport"],
  ["711", "Hapenpuute: ilmatie-este", "A, B", "airway"],
  ["713", "Hapenpuute: hirttyminen tai kuristuminen", "A, B", "airway"],
  ["714", "Hapenpuute: hukkuminen", "A, B", "drowning"],
  ["741", "Vamma: putoaminen", "A, B", "trauma"],
  ["744", "Vamma: haava", "A, B, C, D", "trauma"],
  ["745", "Vamma: kaatuminen", "A, B, C, D", "trauma"],
  ["746", "Vamma: isku", "A, B, C", "trauma"],
  ["747", "Vamma: muu", "A, B, C", "trauma"],
  ["751", "Onnettomuus: kaasumyrkytys", "A, B, C", "toxicExposure"],
  ["752", "Onnettomuus: myrkytys", "A, B, C, D", "intoxication"],
  ["753", "Onnettomuus: sahkoisku", "A, B, C", "thermalElectrical"],
  ["754", "Onnettomuus: palovamma", "A, B, C", "thermalElectrical"],
  ["755", "Onnettomuus: ylilampo", "A, B, C", "thermalElectrical"],
  ["756", "Onnettomuus: paleltuminen tai alilampo", "A, B, C", "hypothermia"],
  ["761", "Verenvuoto: suusta", "A, B, C", "bleeding"],
  ["762", "Verenvuoto: gynekologinen tai urologinen", "A, B, C, D", "bleeding"],
  ["763", "Verenvuoto: korva tai nena", "B, C, D", "bleeding"],
  ["764", "Verenvuoto: saarihaava tai muu", "B, C, D", "bleeding"],
  ["770", "Epaselva sairauskohtaus", "B", "acuteIllness"],
  ["771", "Sokeritasapainon hairio", "A, B, C", "hypoglycemia"],
  ["772", "Kouristelu", "A, B, C", "seizure"],
  ["773", "Yliherkkyysreaktio", "A, B, C", "allergy"],
  ["774", "Muu sairastuminen, yleistilan lasku", "C, D", "generalDecline"],
  ["775", "Oksentelu, ripuli, virtsavaiva", "C, D", "abdominal"],
  ["781", "Vatsakipu", "A, B, C, D", "abdominal"],
  ["782", "Paa- tai niskasarky", "A, B, C, D", "headachePain"],
  ["783", "Selka- tai lonkkakipu", "B, C, D", "headachePain"],
  ["784", "Raajakipu", "C, D", "headachePain"],
  ["785", "Mielenterveysongelma", "C, D", "mentalHealth"],
  ["786", "Vartalokipu", "B, C, D", "headachePain"],
  ["790", "Halytys puhelun aikana", "B", "transport"],
  ["791", "Synnytys", "A, B, C, D", "birth"],
  ["792", "Varautuminen ensihoitotehtavaan, varallaolo", "C", "transport"],
  ["793", "Hoitolaitossiirto", "A, B, C, D", "transport"],
  ["794", "Muu sairaankuljetustehtava, aikatilaustehtava", "D", "transport"],
  ["796", "Monipotilastilanne, suuronnettomuus", "A, B", "trauma"],
  // Poliisijohtoiset (0-alkuiset): pahoinpitely tai tappelu
  ["031", "Pahoinpitely: ampuminen", "A, B", "trauma"],
  ["032", "Pahoinpitely: puukotus", "A, B, C", "trauma"],
  ["033", "Pahoinpitely: potkiminen tai hakkaaminen", "A, B, C", "trauma"],
  ["034", "Pahoinpitely: tekotapa epäselvä", "B", "trauma"],
  // Pelastusjohtoiset (2-alkuiset): liikenneonnettomuudet. Viimeinen numero = koko.
  ["200", "Tieliikenne: muu tai onnettomuuden uhka", "B, C", "trauma"],
  ["202", "Tieliikenne: pieni", "B, C", "trauma"],
  ["203", "Tieliikenne: keskisuuri", "A, B", "trauma"],
  ["204", "Tieliikenne: suuri", "A, B", "trauma"],
  ["206", "Tieliikenne maan alla: pieni", "B, C", "trauma"],
  ["207", "Tieliikenne maan alla: keskisuuri", "A, B", "trauma"],
  ["208", "Tieliikenne maan alla: suuri", "A, B", "trauma"],
  ["210", "Raideliikenne: muu", "B, C", "trauma"],
  ["212", "Raideliikenne: pieni", "B, C", "trauma"],
  ["213", "Raideliikenne: keskisuuri", "A, B", "trauma"],
  ["214", "Raideliikenne: suuri", "A, B", "trauma"],
  ["216", "Raideliikenne maan alla: pieni", "B, C", "trauma"],
  ["217", "Raideliikenne maan alla: keskisuuri", "A, B", "trauma"],
  ["218", "Raideliikenne maan alla: suuri", "A, B", "trauma"],
  ["222", "Vesiliikenne: keskisuuri", "A, B", "drowning"],
  ["223", "Vesiliikenne: suuri", "A, B", "drowning"],
  ["231", "Ilmaliikenne onnettomuus: pieni", "B, C", "trauma"],
  ["232", "Ilmaliikenne onnettomuus: keskisuuri", "A, B", "trauma"],
  ["233", "Ilmaliikenne onnettomuus: suuri", "A, B", "trauma"],
  ["234", "Ilmaliikenne vaara: pieni", "B, C", "trauma"],
  ["235", "Ilmaliikenne vaara: keskisuuri", "B, C", "trauma"],
  ["236", "Ilmaliikenne vaara: suuri", "B, C", "trauma"],
  ["271", "Maastoliikenneonnettomuus", "A, B, C", "trauma"],
  // Pelastusjohtoiset (4-alkuiset): onnettomuus tai vaarallinen tilanne.
  ["401", "Rakennuspalo: pieni", "tilannekohtainen", "toxicExposure"],
  ["402", "Rakennuspalo: keskisuuri", "tilannekohtainen", "toxicExposure"],
  ["403", "Rakennuspalo: suuri", "tilannekohtainen", "toxicExposure"],
  ["411", "Liikennevälinepalo: pieni", "tilannekohtainen", "thermalElectrical"],
  ["412", "Liikennevälinepalo: keskisuuri", "tilannekohtainen", "thermalElectrical"],
  ["413", "Liikennevälinepalo: suuri", "tilannekohtainen", "thermalElectrical"],
  ["441", "Räjähdys tai sortuma: pieni", "tilannekohtainen", "trauma"],
  ["442", "Räjähdys tai sortuma: keskisuuri", "tilannekohtainen", "trauma"],
  ["443", "Räjähdys tai sortuma: suuri", "tilannekohtainen", "trauma"],
  ["444", "Räjähdys- tai sortumavaara", "tilannekohtainen", "trauma"],
  ["451", "Vaarallinen aine: pieni", "tilannekohtainen", "toxicExposure"],
  ["452", "Vaarallinen aine: keskisuuri", "tilannekohtainen", "toxicExposure"],
  ["453", "Vaarallinen aine: suuri", "tilannekohtainen", "toxicExposure"],
  ["480", "Ihmisen pelastaminen: muu", "tilannekohtainen", "trauma"],
  ["483", "Ihmisen pelastaminen vedestä", "tilannekohtainen", "drowning"],
  ["486", "Ihmisen pelastaminen puristuksista", "tilannekohtainen", "trauma"],
  ["487", "Ihmisen pelastaminen ylhäältä tai alhaalta", "tilannekohtainen", "trauma"],
  ["492", "Onnettomuus maan alla: keskisuuri", "tilannekohtainen", "toxicExposure"],
  ["493", "Onnettomuus maan alla: suuri", "tilannekohtainen", "toxicExposure"],
];

// Kaikki tehtäväkoodit on lueteltu nyt suoraan taskCodes-taulukossa (lähde: EH-Info / Ensihoito-opas).
const rangeCodes = [];

const codeByValue = new Map(taskCodes.map(([code, title, response, profile]) => [code, { code, title, response, profile }]));

const codeCatalog = [
  ...taskCodes.map(([code, title, response, profile]) => ({ code, title, response, profile })),
  ...rangeCodes.flatMap((range) =>
    Array.from({ length: range.to - range.from + 1 }, (_, index) => {
      const code = String(range.from + index).padStart(3, "0");
      return { code, title: range.title, response: range.response, profile: range.profile };
    }),
  ),
].sort((a, b) => a.code.localeCompare(b.code));

const digitMeanings = {
  "0": "poliisi / väkivalta",
  "2": "liikenne",
  "4": "pelastus / vaara",
  "7": "ensihoito",
};

const prefixMeanings = {
  "03": "pahoinpitely tai tappelu",
  "20": "tieliikenneonnettomuus",
  "21": "raideliikenneonnettomuus",
  "22": "vesiliikenneonnettomuus",
  "23": "ilmaliikenne",
  "27": "maastoliikenne",
  "40": "rakennuspalo",
  "41": "liikennevälinepalo",
  "44": "räjähdys tai sortuma",
  "45": "vaarallinen aine",
  "48": "ihmisen pelastaminen",
  "49": "maan alla",
  "70": "peruselintoiminto",
  "71": "hapenpuute",
  "74": "mekaaninen vamma",
  "75": "ei-mekaaninen onnettomuus",
  "76": "verenvuoto ilman vammaa",
  "77": "sairaus, löydös",
  "78": "sairaus, oire",
  "79": "sairaankuljetus",
};

const baseProfile = {
  id: "generic",
  label: "Yleinen keikka",
  visual: "abcde",
  aliases: ["yleinen", "ensihoito", "tuntematon", "oire"],
  headline: "Aloita aina turvallisuudesta ja cABCDE:sta. Koodi auttaa suuntaamaan ajattelua, mutta loydos ratkaisee.",
  first: [
    "Turvallisuus, potilasmaara, tyopari, poistumisreitti ja lisavoiman tarve.",
    "cABCDE ennen diagnoosia: vuoto, ilmatie, hengitys, verenkierto, tajunta, paljastus ja lampo.",
    "Aika-ankkurit: oireen alku, viimeksi normaali, halytys, kohtaaminen, hoidot ja muutos.",
    "Paatos: kohteessa hoito, kuljetus, kohde, ennakkoilmoitus ja konsultaatio.",
  ],
  ask: [
    "Mika muuttui tanaan ja mihin aikaan?",
    "Mita potilas, laheinen tai silminnakija huomasi ensimmaisena?",
    "Perussairaudet, laakitys, allergiat, antikoagulaatio, paihteet ja hoidonrajaukset.",
    "Mika on potilaan normaali toimintakyky, tajunta ja avuntarve?",
  ],
  assess: [
    "RR, pulssi, SpO2, hengitystaajuus, lampo, glukoosi, kipu ja GCS/AVPU.",
    "12-kytkentainen EKG herkästi rintaoireessa, hengitysvaikeudessa, pyortymisessa ja yleistilan laskussa.",
    "Katso trendi: onko potilas paranemassa, samana vai huononemassa.",
  ],
  actions: [
    "Tue peruselintoimintoja ja hoida loydos, ei pelkkaa halytyskoodia.",
    "Tee vain ne kohdehoidot, jotka parantavat kuljetuskuntoa tai estavat valittoman vaaran.",
    "Konsultoi, jos kuljettamatta jattaminen, kohdevalinta, hoitolinja tai kiireellisyys mietityttaa.",
  ],
  transport: [
    "Raportoi ISBAR: tilanne, tausta, arvio, suositus ja selkea kysymys vastaanottajalle.",
    "Kerro aikatiedot ja trendit, ei vain yksittaisia mittausarvoja.",
    "Varmista potilaan omaisuus, avaimet, koti ja jatko-ohjeet, jos ei kuljeteta.",
  ],
  risks: [
    "Hengitystie uhattuna, hengitystyo kasvaa, SpO2 laskee tai tajunta huononee.",
    "Sokki, uusi neurologinen puutos, kouristelu, sepsisepaily, antikoagulaatio + trauma.",
    "Potilas jaa yksin ilman toimintakykyä tai ymmarrysta hakea apua uudelleen.",
  ],
  targets: [{ label: "Ensiarvio", value: "0-5 min", source: "Ensihoito-opas: useat kiireelliset artikkelit" }],
  sourceKeys: ["guidePdf", "cleanMd", "finlex"],
};

const profiles = {
  arrest: {
    id: "arrest",
    label: "Eloton / elvytys",
    visual: "arrest",
    aliases: ["eloton", "elvytys", "sydanpysahdys", "sydänpysähdys", "cpr", "pea", "vf", "vt"],
    headline: "Tunnista elottomuus, aloita laadukas PPE ja defibrilloi rytmin mukaan. Tauot ratkaisevat.",
    first: [
      "Totea reagoimattomuus ja epanormaali hengitys nopeasti, aloita PPE.",
      "Defibrillaattori kiinni heti, roolit selkeiksi ja painelutauot minimiin.",
      "Hengitystie, ventilaatio, EtCO2 jos kaytossa ja palautuvat syyt.",
      "ROSC:n jalkeen ABCDE, 12-kytkentainen EKG, verenpaine, hapetus ja kohdesairaala.",
    ],
    ask: [
      "Nahty vai ei nahty elottomuus, viimeksi elossa/normaalina ja maallikkoelvytyksen alku.",
      "Alkuoireet: rintakipu, hengenahdistus, päänsarky, kouristus, trauma, hukkuminen tai myrkytys.",
      "DNAR, hoitotahto, terminaalivaihe, vaikea perussairaus ja loytyvat dokumentit.",
    ],
    assess: [
      "Rytmi, painelun laatu, tauot, EtCO2-trendi ja defibrillaation vaste.",
      "Hypoksia, hypovolemia, hypo/hyperkalemia, hypotermia, tromboosi, tamponaatio, tensio ja toksinen syy.",
      "ROSC-potilaalla sokki, hengitysvajaus, uusi rytmihairio ja tajunnan taso.",
    ],
    actions: [
      "Pidä painelurytmi ja roolinvaihto sovitusti noin 2 min jaksoissa.",
      "Anna laakehoito ja ilmatien hallinta vain alueohjeen ja roolijaon mukaisesti.",
      "Ennakoi kuljetus elvyttaen vain, jos siita on hoitoketjussa todellinen hyöty.",
    ],
    transport: [
      "ROSC: ennakkoilmoitus, syyepaily, alku- ja loppurytmi, no-flow/low-flow ja annetut hoidot.",
      "Jos elvytys jatkuu, varmista painelun jatkuvuus, laitteiden kiinnitys ja turvallinen siirto.",
      "Jos lopetetaan kohteessa, kirjaa ajat, perusteet, konsultaatio ja omaisten kohtaaminen.",
    ],
    risks: [
      "Painelutauot venyvat tai ventilaatio vie huomion painelulta.",
      "Hypotermia, hukuksiin joutuminen, raskaus, trauma ja myrkytys muuttavat tavallista polkua.",
      "ROSC romahtaa heti siirrossa, jos verenkierto ja hengitys jaavat tukematta.",
    ],
    targets: [
      { label: "PPE ja defibrillaattori", value: "heti", source: "PDF s. 52-54, Aikuisen ja lapsen elvytys" },
      { label: "Rytminmukainen sykli", value: "noin 2 min", source: "PDF s. 52-54; Kaypa hoito: Elvytys" },
      { label: "Erityistilanteet", value: "harkitse varhain", source: "PDF s. 52-54" },
    ],
    sourceKeys: ["guidePdf", "khElvytys"],
  },
  unconscious: {
    id: "unconscious",
    label: "Tajuttomuus / alentunut tajunta",
    visual: "abcde",
    aliases: ["tajuton", "tajuttomuus", "tajunta", "gcs", "sekava", "unelias"],
    headline: "Ilmatie, hengitys ja glukoosi ensin. Tajuttomuus on oire, ei diagnoosi.",
    first: [
      "Avaa hengitystie, arvioi hengitys ja aseta tarvittaessa kylki- tai muu turvallinen asento.",
      "Glukoosi, GCS/AVPU, pupillit, lampo, EKG ja trauma-arvio.",
      "Etsi hypoksia, hypoglykemia, intoksikaatio, kouristus, AVH, sepsis ja paan vamma.",
      "Seuraa trendia jatkuvasti kuljetuksen ja siirtojen aikana.",
    ],
    ask: [
      "Viimeksi normaali, loytymisasento, tapahtuman todistajat ja mahdollinen kaatuminen.",
      "Diabetes, epilepsia, paihteet, uudet laakkeet, infektio, päänsarky ja antikoagulaatio.",
      "Kouristiko, oksensiko, oliko rintakipua, hengenahdistusta tai neurologista puutosta ennen tajuttomuutta?",
    ],
    assess: [
      "Kuorsaava hengitys, aspiraatio, hengitystaajuus, syanoosi ja hengityksen riittavyys.",
      "Puolierot, katseen deviaatio, pupillit, niskajaykkyys, iho ja neulanjaljet.",
      "Hiilimonoksidi- tai ymparistoaltistus, jos useampi oireilee.",
    ],
    actions: [
      "Korjaa ilmeinen hengitystie-, hapetus- tai glukoosiongelma heti.",
      "Vältä rauhoittumista, vaikka potilas hetkellisesti heraaisi.",
      "Konsultoi herkästi, jos tajunta ei palaudu tai syy jaa epaselvaksi.",
    ],
    transport: [
      "Kuljeta, jos syy on epaselva, tajunta ei palaudu normaaliksi tai mukana on trauma/riskilaake.",
      "Raportoi GCS-trendi, glukoosi, hengitys, loytymisolosuhteet ja todistajan kertomus.",
      "Varmista hengitystien hallinta ennen ahtaita siirtoja.",
    ],
    risks: [
      "Aspiraatio, hiljainen hengitysvajaus tai opiaattimyrkytys.",
      "Antikoagulaatio + pään isku, vaikka ulkoiset vammat puuttuvat.",
      "Hypoglykemia, AVH tai sepsis tulkitaan paihteeksi.",
    ],
    targets: [
      { label: "Peruselintoimintojen turva", value: "0-5 min", source: "PDF s. 70-72, Tajunnanhairio" },
      { label: "Valiton hoito ja syyn haku", value: "6-15 min", source: "PDF s. 70-72" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 70-72" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  dyspnea: {
    id: "dyspnea",
    label: "Hengitysvaikeus",
    visual: "breathing",
    aliases: ["hengitys", "hengenahdistus", "hengitysvaikeus", "dyspnea", "astma", "copd", "keuhkopöhö", "keuhkopoho"],
    headline: "Arvioi hengitystyo, ei pelkkaa happisaturaatiota. Uupuminen on vaarallinen loydos.",
    first: [
      "Istuva asento, hapetus, hengitystaajuus, puhekyky ja apuhengityslihakset.",
      "Kuuntele hengitysaanet ja etsi hiljainen rintakeha, rahina, vinkuna tai toispuoleisuus.",
      "EKG ja verenkierto mukaan, jos rintaoire, sokki, rytmihairio tai sydanperainen epaily.",
      "Erota astma/COPD, keuhkopöhö, anafylaksia, infektio, embolia ja pneumothorax.",
    ],
    ask: [
      "Alku äkillisesti vai hitaasti, aiemmat kohtaukset ja kotilaakkeiden vaste.",
      "Rintakipu, kuume, yskos, allergia, aspiraatio, immobilisaatio, syöpä, raskaus tai leikkaus.",
      "Oma happihoito, COPD/astma, sydansairaus, diureetit ja hoidonrajaukset.",
    ],
    assess: [
      "Puhekyky, asento, hengitystaajuus, SpO2, EtCO2 jos kaytossa ja tajunnan taso.",
      "Iho, turvotus, kaulalaskimot, urtikaria, kielen/kasvojen turvotus ja keuhkoaanet.",
      "Hengityksen trendi hoidon aikana: helpottaako työ vai vain mittari?",
    ],
    actions: [
      "Aloita syynmukainen hoito alueohjeen mukaan ja arvioi vaste nopeasti.",
      "Valmistaudu ventiloinnin tukemiseen, jos potilas vasyy tai tajunta laskee.",
      "Konsultoi, jos CPAP/PEEP, intubaatio tai kohdevalinta mietityttaa.",
    ],
    transport: [
      "Kuljeta istuen, jos mahdollista, ja varaa tila ventiloinnin tukemiseen.",
      "Raportoi hengitystaajuus, työ, hapen tarve, EKG, keuhkoaanet ja hoitovaste.",
      "Ennakkoilmoitus, jos korkea hapen tarve, CPAP, sokki, anafylaksia tai paheneva trendi.",
    ],
    risks: [
      "Hiljainen rintakeha, laskeva tajunta, CO2-nousu tai uupuminen.",
      "Hengitysvaikeus onkin STEMI, embolia, sepsis tai anafylaksia.",
      "Happi peittaa huonon ventiloinnin.",
    ],
    targets: [
      { label: "Ensiarvio ja hätätoimet", value: "0-5 min", source: "PDF s. 69, 75-78, Hengitysvaikeus" },
      { label: "Valiton hoito", value: "6-15 min", source: "PDF s. 69, 75-78" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 69, 75-78" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  airway: {
    id: "airway",
    label: "Ilmatie-este / kuristuminen",
    visual: "airway",
    aliases: ["ilmatie", "vierasesine", "tukehtuminen", "kuristuminen", "hirttyminen", "stridor"],
    headline: "Ilmatie on ensin. Jos ilma ei liiku, aikaa ei ole.",
    first: [
      "Arvioi puhe, yska, hengitysilma, syanoosi ja tajunta.",
      "Toimi vierasesine- tai kuristumistilanteessa viipymatta alueohjeen mukaan.",
      "Valmistaudu hengitystien vaikeutumiseen, aspiraatioon ja elvytykseen.",
      "Hae taustalta trauma, anafylaksia, palovamma, vierasesine tai neurologinen syy.",
    ],
    ask: [
      "Mita tapahtui juuri ennen oiretta: ruokailu, leikki, oksennus, riita, ripustautuminen?",
      "Kuinka kauan hapenpuute kesti ja oliko tajuttomuutta tai kouristelua?",
      "Pään, kaulan tai rintakehan vammat ja paihde-/itsetuhoepaily.",
    ],
    assess: [
      "Ilmavirta, stridor, kuolaaminen, aanen muutos, palovamma kasvoissa ja hengitystaajuus.",
      "Kaulan vammat, petekkiat, neurologia ja tajunnan taso.",
      "Jalkeinen hengitysvajaus tai keuhko-oire voi kehittya viiveella.",
    ],
    actions: [
      "Poista ilmeinen este vain, jos se nakyy ja on turvallisesti poistettavissa.",
      "Tue hengitysta ja hapetusta, valmistaudu vaikeaan ilmatiehen.",
      "Pyyda lisaapua varhain, jos ilmatie ei pysy auki.",
    ],
    transport: [
      "Kuljeta herkästi, jos tajuttomuutta, hengitysoire, kuristuminen, lapsi tai vierasesineen epaily.",
      "Raportoi hapenpuutteen arvioitu kesto ja toimenpiteet.",
      "Pidä valineet kasilla koko kuljetuksen ajan.",
    ],
    risks: [
      "Osittainen este muuttuu täydelliseksi.",
      "Kuristuminen voi aiheuttaa viiveisen turvotuksen tai neurologisen oireen.",
      "Lapsen hengitystie heikkenee nopeasti.",
    ],
    targets: [
      { label: "Hengitystie ja alkutoimet", value: "heti", source: "PDF s. 73-74, Vierasesine hengitysteissa" },
      { label: "Valiton hoito", value: "0-5 min", source: "PDF s. 73-74" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 73-74" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  chestPain: {
    id: "chestPain",
    label: "Rintakipu / sydanperainen oire",
    visual: "cardiac",
    aliases: ["rintakipu", "rinta", "stemi", "acs", "sydan", "sydän", "infarkti", "iskemia"],
    headline: "EKG aikaisin ja uudelleen. Normaali alku-EKG ei yksin tee oireesta vaaratonta.",
    first: [
      "ABCDE, kipu, verenkierto, rytmi ja sokin merkit.",
      "12-kytkentainen EKG varhain, uusi EKG jos oire jatkuu tai muuttuu.",
      "Tunnista STEMI/ACS-polku, mutta muista aortta, embolia ja pneumothorax.",
      "Arvioi kivun vaste ja verenpaine ennen siirtoja.",
    ],
    ask: [
      "OPQRST: alku, provosointi, laatu, sateily, voimakkuus, kesto ja muutos.",
      "Hengenahdistus, pahoinvointi, hikisyys, pyortyminen, neurologia, selka- tai vatsakipu.",
      "Aiempi sepelvaltimotauti, pallolaajennus, laakitys, antikoagulaatio ja erektiolaakkeet.",
    ],
    assess: [
      "ST-muutokset, rytmihairio, hypotensio, keuhkokongestio ja kivun trendi.",
      "Epatyypillinen oire iakkaalla, naisella ja diabeetikolla.",
      "Paine-ero, repiva kipu tai neurologia nostaa aorttaepailya.",
    ],
    actions: [
      "Toimi alueen rintakipu- ja STEMI-ohjeen mukaan.",
      "Konsultoi, jos EKG, oire, verenpaine tai laakitys tekee hoitolinjasta epaselvan.",
      "Pidä kuljetusviive lyhyena, jos reperfuusiopolku aktivoituu.",
    ],
    transport: [
      "Ennakkoilmoitus, jos STEMI/ACS-epaily, epavakaa rytmi, sokki tai jatkuva kova kipu.",
      "Raportoi oireen alku, EKG-ajat ja -loydokset, hoitovaste ja riskitekijat.",
      "Uusi EKG ennen perille tuloa, jos oire elaa.",
    ],
    risks: [
      "Aorttaepailyssa vaarallinen hoitolinja ilman konsultaatiota.",
      "Normaali EKG rauhoittaa liikaa.",
      "Oire on hengenahdistus, heikotus tai pahoinvointi ilman selvää kipua.",
    ],
    targets: [
      { label: "EKG ja tyodiagnoosi", value: "noin 10 min", source: "PDF s. 60-62, Rintakipu" },
      { label: "Valiton hoito", value: "5-15 min", source: "PDF s. 60-62" },
      { label: "Kuljetuksen aikainen seuranta", value: "16-30 min", source: "PDF s. 60-62" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  stroke: {
    id: "stroke",
    label: "AVH / TIA",
    visual: "stroke",
    aliases: ["avh", "aivohalvaus", "aivoinfarkti", "tia", "halvaus", "puhe", "kasvot", "liuotus", "trombektomia"],
    headline: "Viimeksi normaali on tarkein kellonaika. Tee glukoosi ja neurologia nopeasti, kuljetusviive lyhyeksi.",
    first: [
      "Selvita heti viimeksi normaali ja oireen tarkka alku.",
      "FAST/neurologinen status, glukoosi, verenpaine, rytmi ja 12-kytkentainen EKG.",
      "Noudata alueen AVH-ohjetta kohdesairaalasta ja ennakkoilmoituksesta.",
      "Erota hypoglykemia, kouristus, migreeni, intoksikaatio ja trauma.",
    ],
    ask: [
      "Milloin potilas oli viimeksi täysin oma itsensä?",
      "Mita tuli ensin: puhe, kasvot, raajavoima, nako, tasapaino, päänsarky tai tajunta?",
      "Antikoagulantit, aiempi AVH/TIA, epilepsia, diabetes, trauma ja lähtotason toimintakyky.",
    ],
    assess: [
      "Puolierot, afasia, dysartria, neglect, katse, ataksia, nakokentta ja nielun toiminta.",
      "Takaverenkierron oireet: huimaus, kaksoiskuvat, oksentelu, ataksia.",
      "Tajunnan lasku, kova päänsarky tai oksentelu voi viitata vuotoon.",
    ],
    actions: [
      "Korjaa hypoglykemia ja varmista hapetus, mutta vältä turhaa kohdeviivetta.",
      "Tee ennakkoilmoitus ajoissa, jos AVH-polku on mahdollinen.",
      "Pidä ajat kirjattuna: LKW, oirehavainto, halytys, kohtaaminen, lähtö.",
    ],
    transport: [
      "Kuljeta alueellisen AVH-polun mukaiseen kohteeseen.",
      "Raportoi LKW, oireet, löydökset, glukoosi, antikoagulaatio, toimintakyky ja puhelinnumero silminnakijalle.",
      "Oireen ohittuminen ei yksin poista kiiretta, jos TIA sopii kuvaan.",
    ],
    risks: [
      "Hypoglykemia näyttää AVH:lta.",
      "Takaverenkierron oireet ja lievat puhe-/nakooireet jaavat tunnistamatta.",
      "Antikoagulaatio + pään isku tai päänsarky nostaa vuotoriskia.",
    ],
    targets: [
      { label: "Ensiarvio ja glukoosi", value: "0-5 min", source: "PDF s. 8-10, Aivoverenkiertohairio" },
      { label: "Hätäkuljetuksen aloitus", value: "alle 20 min", source: "PDF s. 8-10" },
      { label: "Liuotusikkuna", value: "aika ratkaisee", source: "PDF s. 10; Kaypa hoito: Aivoinfarkti ja TIA" },
    ],
    sourceKeys: ["guidePdf", "cleanMd", "khAvh"],
  },
  seizure: {
    id: "seizure",
    label: "Kouristelu",
    visual: "abcde",
    aliases: ["kouristus", "kouristelu", "epilepsia", "status", "eclampsia", "eklampsia"],
    headline: "Suojaa potilas, kellota kohtaus ja varmista hengitys. Pitkittyva tai toistuva kohtaus on statusriski.",
    first: [
      "Suojaa potilas, arvioi hengitys, hapetus ja kellota kohtaus.",
      "Glukoosi, lampo, trauma-arvio ja tajunnan palautumisen seuranta.",
      "Toistuva tai pitkittyva kohtaus: toimi alueohjeen mukaan nopeasti.",
      "Etsi syy: epilepsia, hypoglykemia, infektio, myrkytys, vieroitus, raskaus, trauma tai AVH.",
    ],
    ask: [
      "Kohtauksen kesto, kohtausten maara, palautuiko valissa ja onko tama tyypillista potilaalle?",
      "Laakkeiden otto, alkoholi/paihteet, kuume, päänsarky, raskaus, diabetes ja trauma.",
      "Silminnakijan kuvaus: alku, katse, puolierot, purema, inkontinenssi ja hengityskatkos.",
    ],
    assess: [
      "Postiktaalinen vaihe, puolierot, aspiraatio, vammat, lampo ja niskajaykkyys.",
      "Hengitysvajaus kohtauksen, laakityksen tai aspiraation jalkeen.",
      "Ensimmainen kohtaus aikuisella vaatii syyn aktiivisen etsinnan.",
    ],
    actions: [
      "Hoida hengitys- tai verenkiertohairio heti.",
      "Aloita kohtauslaakitys alueohjeen mukaan, jos kohtaus pitkittyy tai uusiutuu.",
      "Raskaana kouristelu = eklampsiaepaily, konsultoi ja kuljeta synnytyssairaalaan.",
    ],
    transport: [
      "Kuljeta, jos ensimmainen kohtaus, pitkittynyt/toistuva kohtaus, trauma, raskaus, infektio tai tajunta ei palaudu.",
      "Raportoi kesto, kohtausmaara, glukoosi, laakkeet, lampo ja neurologinen jalkitila.",
      "Varmista aspiraatioriski ja hengitystie siirroissa.",
    ],
    risks: [
      "Status epilepticus, hypoglykemia tai intoksikaatio jaa hoitamatta.",
      "Paan vamma tai AVH selittaa kohtauksen.",
      "Raskauskomplikaatio tunnistetaan myohaan.",
    ],
    targets: [
      { label: "Laakehoidon aloitus", value: "5 min", source: "PDF s. 11-13, Kouristelu" },
      { label: "Valiton hoito", value: "6-15 min", source: "PDF s. 11-13" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 11-13" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  generalDecline: {
    id: "generalDecline",
    label: "Akuutti yleistilan lasku / sepsisepaily",
    visual: "sepsis",
    aliases: ["yleistila", "heikotus", "sepsis", "infektio", "kuume", "sekavuus", "shokki", "sokki"],
    headline: "Yleistilan lasku on vaarallinen roskakori. Etsi sepsis, sokki, hypoksia, hypoglykemia, rytmihairio ja AVH.",
    first: [
      "ABCDE, glukoosi, lampo, EKG ja hengitystaajuus.",
      "Sepsisepailyssa tunnista sokki, sekavuus, korkea hengitystaajuus ja matala verenpaine.",
      "Kysy lähtotaso: onko tama potilaalle uutta?",
      "Aloita tukihoidot ja kuljetuspaatos varhain, jos peruselintoiminto hairiintyy.",
    ],
    ask: [
      "Mika muuttui ja milloin? Kuume, vilunvaristys, kipu, virtsa, yska, iho, vatsaoireet?",
      "Uudet laakkeet, infektiot, leikkaukset, immunosuppressio, diabetes ja asuminen yksin.",
      "Normaali toimintakyky, muistisairaus, kaatumiset ja nesteytys.",
    ],
    assess: [
      "qSOFA-henkisesti: hengitystaajuus, tajunta ja systolinen paine.",
      "Iho, kapillaarit, virtsamaaran muutos, niskajaykkyys, petekkiat ja kipupesake.",
      "Yksittainen normaali lampo ei sulje vakavaa infektiota pois.",
    ],
    actions: [
      "Tue hapetusta ja verenkiertoa alueohjeen mukaan.",
      "Konsultoi ja ennakoi, jos septinen sokki, meningokokkiepaily tai nopeasti huononeva tila.",
      "Älä jätä kotiin ilman vahvaa perustetta ja turvaverkkoa.",
    ],
    transport: [
      "Kuljeta vaikea sepsis, sokki, sekavuus tai toimintakyvyn äkillinen lasku.",
      "Raportoi infektiopesake, vitaalitrendi, nesteytys, laakkeet ja lähtotaso.",
      "Ennakkoilmoitus, jos sokki, korkea hapentarve tai tajunnan muutos.",
    ],
    risks: [
      "Sepsis nayttaa 'vain yleistilan laskulta'.",
      "Iakas tai immunosuppressoitu ei nosta kuumetta.",
      "Kotiin jaaminen ilman seurantaa tai omaista.",
    ],
    targets: [
      { label: "Yleistilan tilanarvio", value: "0-5 min", source: "PDF s. 30-31, Sepsisepaily" },
      { label: "Vaikea sepsis / sokki tyodiagnoosiksi", value: "6-10 min", source: "PDF s. 30-31" },
      { label: "Tukihoidot ja kuljetus", value: "5-25 min", source: "PDF s. 30-31" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  intoxication: {
    id: "intoxication",
    label: "Myrkytys / yliannos",
    visual: "safety",
    aliases: ["myrkytys", "intoks", "intoksikaatio", "yliannos", "laake", "lääke", "alkoholi", "huume", "opioidi"],
    headline: "ABCDE ensin. Aine, aika ja määrä ratkaisevat, mutta hengityslama tappaa nopeimmin.",
    first: [
      "Tyoturvallisuus, eritteet, neulat, kaasut ja muut altistuneet.",
      "ABCDE, glukoosi, lampo, EKG ja hengitystaajuus.",
      "Selvita aine, maara, aika, yhteiskaytto ja tahallisuus.",
      "Ota pakkaukset, reseptit ja todistajan tiedot mukaan.",
    ],
    ask: [
      "Mita on otettu, paljonko, milloin ja kenen laakkeita?",
      "Oliko tarkoitus vahingoittaa itseä tai muita?",
      "Oksentelu, kouristus, tajuttomuus, alkoholi, huumeet, pitkävaikutteiset valmisteet ja perussairaudet.",
    ],
    assess: [
      "Hengityslama, pupillit, QT/QRS, rytmi, hypotensio, hypertermia, hypoglykemia ja trauma.",
      "Sekamyrkytys on oletus, jos tarina on epaselva.",
      "Potilaan vointi voi huonontua pitkalla viiveella.",
    ],
    actions: [
      "Tue hengitysta ja verenkiertoa ennen pitkia selvittelyja.",
      "Kayta vasta-aineet ja laakehoito vain alueohjeen ja konsultaation mukaan.",
      "Itsetuhoepailyssa tee turvallinen jatkoarvio, vaikka vitaalit korjaantuvat.",
    ],
    transport: [
      "Kuljeta vitaalioireiset, tahalliset, epaselvat, pitkävaikutteiset tai ilman luotettavaa seurantaa olevat.",
      "Raportoi aine, aika, maara, löydökset, EKG ja tehdyt hoidot.",
      "Huolehdi omasta turvallisuudesta myos kuljetuksessa.",
    ],
    risks: [
      "Hengityslama, rytmihairio, kouristus tai hypertermia.",
      "Potilas vaikuttaa ensin hyvalta mutta imeytyminen jatkuu.",
      "Itsetuhoinen potilas jaa yksin.",
    ],
    targets: [
      { label: "Vakavuuden arvio", value: "0-5 min", source: "PDF s. 14-16, Myrkytys" },
      { label: "Valiton hoito", value: "6-15 min", source: "PDF s. 14-16" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 14-16" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  trauma: {
    id: "trauma",
    label: "Vamma / onnettomuus",
    visual: "trauma",
    aliases: ["trauma", "vamma", "kolari", "liikenne", "putoaminen", "kaatuminen", "haava", "puukotus", "ampuminen", "rajahdys", "räjähdys"],
    headline: "cABCDE: massiivivuoto ensin. Vakavasti vammautunut tarvitsee oikeaan hoitopaikkaan, ei pitkää kohdehoitoa.",
    first: [
      "Oma turvallisuus, potilasmaara, mekanismi ja lisavoima.",
      "Massiivinen ulkoinen vuoto heti hallintaan, sitten ilmatie ja hengitys.",
      "Tunnista paineilmarinta, sokki, aivovamma, lantio/vatsa/rintakeha ja hypotermia.",
      "Aloita hätäkuljetus varhain, hoito jatkuu matkalla.",
    ],
    ask: [
      "Mekanismi: nopeus, korkeus, turvalaitteet, puristuksissa olo, ase, putoamiskorkeus ja tajuttomuus.",
      "Kipu, hengenahdistus, puutuminen, antikoagulaatio, paihteet ja raskaus.",
      "Oliko useita potilaita, vaara-aineita, paloa tai rajahdysta?",
    ],
    assess: [
      "Vuoto, hengityksen epasymmetria, rintakeha, vatsa, lantio, neurologia, iho ja lampo.",
      "Aivovamma: GCS, pupillit, puolierot, oksentelu, kouristus ja pään vamma.",
      "Iakkaalla pieni mekanismi voi olla suuri vamma.",
    ],
    actions: [
      "Vuodon tyrehdytys, hengityksen tuki, rintakehan hätätoimet ja hypotermian esto alueohjeella.",
      "Kipuhoito vasteen mukaan, mutta älä viivasta kuljetusta.",
      "Oikea hoitopaikka ja ennakkoilmoitus varhain.",
    ],
    transport: [
      "Hätäkuljetus, jos epavakaus, korkeaenerginen mekanismi, lävistävä vamma, sokki tai aivovammaepaily.",
      "Raportoi mekanismi, löydökset, GCS, vuoto, annetut hoidot ja immobilisaatio.",
      "Pidä potilas lämpimänä ja tutki systemaattisesti uudelleen matkalla.",
    ],
    risks: [
      "Sisainen vuoto normaalien alkuarvojen takana.",
      "Paineilmarinta, lantion vuoto, antikoagulaatio + pään isku.",
      "Kohteeseen jaadaan tekemaan liian paljon.",
    ],
    targets: [
      { label: "Henkea uhkaava vuoto", value: "1 min", source: "PDF s. 2, 5-8, 16-20, Vamma" },
      { label: "Ilmatie ja hengitys", value: "2 min", source: "PDF s. 2, 5-8, 16-20" },
      { label: "Kuljetus alkaa", value: "10-30 min", source: "PDF s. 2, 5-8, 16-20" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  drowning: {
    id: "drowning",
    label: "Hukkuminen",
    visual: "drowning",
    aliases: ["hukkuminen", "hukkunut", "vedesta", "vedestä", "hypotermia", "uimari"],
    headline: "Hengitystie, alkupuhallukset ja hypotermia-ajattelu. Hukkunut voi olla elvytettava ja kuljetettava elvyttaen.",
    first: [
      "Oma turvallisuus vedessa ja rannalla.",
      "Avaa hengitystie, aloita hengityksen tuki ja PPE, jos eloton.",
      "Arvioi hypotermia, vammat, aspiraatio ja hukuksissa olo aika.",
      "Hapetus ja lampösuoja heti, märät vaatteet pois kun se on turvallista.",
    ],
    ask: [
      "Kauanko veden alla, oliko nahty tapahtuma ja milloin viimeksi hengitti normaalisti?",
      "Veden lämpö, sukellus, alkoholi, sairauskohtaus, trauma ja elvytys ennen yksikkoa.",
      "Oireet pelastuksen jälkeen: yska, hengenahdistus, väsymys, sekavuus.",
    ],
    assess: [
      "Hengitys, SpO2, lampo, tajunta, rytmi, trauma ja keuhkoaanet.",
      "Hypotermiassa sykkeen ja hengityksen arvio vie tavallista kauemmin.",
      "Keuhko-oire voi pahentua viiveella.",
    ],
    actions: [
      "Tue hengitysta ja hapetusta, aloita elvytys heti kun mahdollista.",
      "Hoida hypotermiaa varovaisella kasittelylla ja lämpösuojalla.",
      "Konsultoi, jos elvyttaen kuljetus tai kohdevalinta mietityttaa.",
    ],
    transport: [
      "Kuljeta oireiset ja kaikki elvytetyt/hypotermiset.",
      "Raportoi veden alla olo, veden lämpö, elvytyksen alku, rytmit, lampo ja hengitysoire.",
      "Ennakkoilmoitus, jos elvytys, hypotermia, korkea hapentarve tai tajunnan muutos.",
    ],
    risks: [
      "Hypoksia on ensisijainen kuolinsyy, ei pelkka kylmyys.",
      "Hypoterminen potilas käsitellään liian rajusti.",
      "Oireetonkin voi muuttua oireiseksi viiveella.",
    ],
    targets: [
      { label: "Hätätoimet", value: "0-5 min", source: "PDF s. 10-12, Hukkunut" },
      { label: "Valiton ensihoito", value: "6-15 min", source: "PDF s. 10-12" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 10-12" },
    ],
    sourceKeys: ["guidePdf", "cleanMd", "khElvytys"],
  },
  allergy: {
    id: "allergy",
    label: "Yliherkkyys / anafylaksia",
    visual: "breathing",
    aliases: ["allergia", "anafylaksia", "yliherkkyys", "urtikaria", "turvotus", "ampia", "pahkina"],
    headline: "Anafylaksia on hengitystie- ja verenkiertoriski. Iho-oire voi puuttua.",
    first: [
      "ABCDE, altistus pois ja arvioi hengitystie, hengitys ja verenkierto.",
      "Etsi kielen/kasvojen turvotus, stridor, vinkuna, hypotensio ja tajunnan muutos.",
      "Toimi alueen anafylaksiaohjeen mukaan viipymatta.",
      "Seuraa uusiutumista ja vastetta.",
    ],
    ask: [
      "Altiste, aika altistuksesta, aiempi anafylaksia ja oma adrenaliini-injektori.",
      "Kurkun kiristys, äänen muutos, nielemisvaikeus, hengenahdistus, huimaus, vatsaoire.",
      "Astma, beetasalpaaja, ACE-estaja, raskaus ja muut riskit.",
    ],
    assess: [
      "Hengitystie, iho, verenpaine, pulssi, SpO2, hengitystaajuus ja tajunta.",
      "Pelkkä ihottuma vs systeeminen reaktio.",
      "Oireiden uusiutuminen hoidon jalkeen.",
    ],
    actions: [
      "Aloita ensisijainen hoito alueohjeen mukaan vaikeassa reaktiossa.",
      "Lisähappi, asento, neste ja muut lääkkeet vasteen ja ohjeen mukaan.",
      "Konsultoi, jos vaste on huono tai oire uusiutuu.",
    ],
    transport: [
      "Kuljeta vaikea reaktio, hengitys-/verenkierto-oire, adrenaliinia saanut tai riskipotilas.",
      "Raportoi altiste, alkamisaika, oireet, hoidot ja vaste.",
      "Pidä hengitystievalmius koko kuljetuksen ajan.",
    ],
    risks: [
      "Hengitystie turpoaa nopeasti.",
      "Astma + anafylaksia on erityisen vaarallinen.",
      "Oire uusiutuu alkuvasteen jalkeen.",
    ],
    targets: [
      { label: "Altistus pois", value: "heti", source: "PDF s. 21-22, Allerginen reaktio" },
      { label: "Adrenaliini vaikeassa reaktiossa", value: "< 5 min", source: "PDF s. 21-22" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 21-22" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  hypoglycemia: {
    id: "hypoglycemia",
    label: "Sokeritasapainon hairio",
    visual: "glucose",
    aliases: ["hypoglykemia", "hyperglykemia", "diabetes", "sokeri", "glukoosi", "dka", "ketoasidoosi"],
    headline: "Glukoosi on nopea testi tajunnan, kouristelun, heikkouden ja AVH-epailyn yhteydessa.",
    first: [
      "Mittaa glukoosi varhain tajunnan muutoksessa, kouristelussa, AVH-epailyssa ja yleistilan laskussa.",
      "Arvioi hengitys, verenkierto, kuivuma, lampo ja infektion merkit.",
      "Hypoglykemia korjataan alueohjeella ja vaste varmistetaan.",
      "Selvita miksi sokeri romahti tai nousi.",
    ],
    ask: [
      "Insuliini/tabletit, viimeisin ateria, liikunta, alkoholi, oksentelu ja infektio.",
      "Oireen alku, tajuttomuus/kouristus, aiemmat samanlaiset tilanteet ja omaseuranta.",
      "Pumppu/sensori, munuaisten vajaatoiminta, raskaustilanne ja yksinasuminen.",
    ],
    assess: [
      "Glukoosin lisäksi tajunta, hengitystaajuus, kuivuma, ketoasidoosin viitteet ja EKG tarvittaessa.",
      "Korjautuuko oire glukoosin mukana vai jaako neurologia?",
      "Uusiutumisriski pitkävaikutteisen insuliinin tai tablettien takia.",
    ],
    actions: [
      "Korjaa hypoglykemia alueohjeella ja anna syotavaa vain, jos nieleminen on turvallista.",
      "Hyperglykemia/DKA-epailyssa tukihoito ja kuljetus, ei viivytysta.",
      "Konsultoi kuljettamatta jattamisesta, jos syy tai turvallinen seuranta ei ole selva.",
    ],
    transport: [
      "Kuljeta, jos tajunta ei normalisoidu, uusiutumisriski, pitkävaikutteinen laake, lapsi, raskaus tai DKA-epaily.",
      "Raportoi glukoosit, hoito, vaste, laakkeet, ateria ja miksi tilanne tuli.",
      "Anna selkea jatko ja seuranta vain, jos kuljetus ei ole tarpeen.",
    ],
    risks: [
      "AVH-oire jaa hypoglykemian jalkeenkin.",
      "Sokeri laskee uudelleen kuljettamatta jattaessa.",
      "Ketoasidoosi nayttaa vatsataudilta.",
    ],
    targets: [
      { label: "Hypoglykemian tunnistus", value: "0-5 min", source: "PDF s. 80, Hypoglykemia" },
      { label: "Korjaava hoito", value: "noin 10 min", source: "PDF s. 80" },
      { label: "Uudelleenarvio", value: "20-30 min", source: "PDF s. 80" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  bleeding: {
    id: "bleeding",
    label: "Verenvuoto ilman vammaa",
    visual: "bleeding",
    aliases: ["verenvuoto", "vuoto", "nenaverenvuoto", "gynekologinen", "urologinen", "gi-vuoto", "verioksennus", "melena"],
    headline: "Arvioi vuodon maara vaikutuksesta peruselintoimintoihin, ei pelkasta nakyvasta veresta.",
    first: [
      "ABCDE, vuodon maara, sokin merkit ja antikoagulaatio.",
      "Paina tai tyrehdyta ulkoinen vuoto, suojaa hengitystie suuverenvuodossa.",
      "GI-/gynekologisessa vuodossa tunnista sokki ja nopea kuljetustarve.",
      "Avaa suoniyhteys ja tukihoito alueohjeen mukaan, jos sokki tai uhka.",
    ],
    ask: [
      "Milloin vuoto alkoi, kuinka paljon, jatkuuko ja onko pyortymista tai heikotusta?",
      "Antikoagulantit, ASA/NSAID, maksasairaus, raskaus, synnytys, leikkaukset ja trauma.",
      "Veri oksennuksessa, ulosteessa, virtsassa, emattimessa tai suussa.",
    ],
    assess: [
      "RR, pulssi, iho, kapillaarit, tajunta, hengitystaajuus ja vuodon jatkuvuus.",
      "Sokki voi tulla jo 500-1000 ml äkillisesta vuodosta.",
      "Nena-/korvavuodossa paan vamma ja antikoagulaatio.",
    ],
    actions: [
      "Tyrehdyta ulkoinen vuoto ja tue verenkiertoa alueohjeella.",
      "Konsultoi, jos antikoagulaatio, sokki, raskaus tai suuri GI-/gynekologinen vuoto.",
      "Älä viivytä kuljetusta jatkuvassa tai sokkisessa vuodossa.",
    ],
    transport: [
      "Kuljeta sokkinen, runsas, jatkuva, antikoaguloitu tai raskauteen liittyva vuoto.",
      "Raportoi arvioitu maara, trendi, laakkeet, painesiteet ja vaste.",
      "Ennakkoilmoitus, jos sokki tai suuri vuoto.",
    ],
    risks: [
      "Vuodon maara aliarvioidaan.",
      "Antikoagulaatio tai raskaus muuttaa riskin.",
      "Suu-/kurkkuvuoto tukkii hengitystien.",
    ],
    targets: [
      { label: "Vuodon ja sokin arvio", value: "5-15 min", source: "PDF s. 38-40, Verenvuoto" },
      { label: "Kuljetuksen aloitus", value: "16-25 min", source: "PDF s. 38-40" },
      { label: "GI-vuoto", value: "5-25 min", source: "PDF s. 39-40" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  abdominal: {
    id: "abdominal",
    label: "Vatsakipu / oksentelu / ripuli",
    visual: "abcde",
    aliases: ["vatsakipu", "vatsa", "oksentelu", "ripuli", "kuivuma", "maha", "suolitukos"],
    headline: "Vatsaoire voi olla sepsis, vuoto, AAA, DKA, suolitukos tai raskauskomplikaatio.",
    first: [
      "ABCDE, kipu, verenkierto, lampo, glukoosi ja kuivuma.",
      "Etsi sokki, sepsis, GI-vuoto, AAA, ektopia, DKA ja suolitukos.",
      "Tarkista antikoagulaatio, raskausmahdollisuus ja aiemmat leikkaukset.",
      "Iäkkäällä oire voi olla pieni, riski suuri.",
    ],
    ask: [
      "Kivun alku, sijainti, sateily, luonne, kesto ja muutos.",
      "Kuume, oksentelu, ripuli, veri, virtsa, kuukautiset, raskaus ja syominen/juominen.",
      "Aiemmat leikkaukset, tyrat, diabetes, immunosuppressio, laakkeet ja päihteet.",
    ],
    assess: [
      "Vatsan aristus, puolustus, pulssi/RR, iho, sekavuus, kuivuma ja hengitystaajuus.",
      "Selkäkipu + sokki voi olla AAA.",
      "Oksentelu + neurologia tai rintaoire voi olla muuta kuin vatsatauti.",
    ],
    actions: [
      "Tue verenkiertoa ja hapetusta, hoida kipu alueohjeen mukaan.",
      "Konsultoi, jos sokki, raskaus, GI-vuoto, AAA-epaily tai kuljettamatta jattaminen.",
      "Vältä kotiin jattamista ilman selkeaa syyta ja seurantaa.",
    ],
    transport: [
      "Kuljeta, jos kova kipu, peruselintoiminnon hairio, veri, raskaus, iakas riskipotilas tai epaselva tila.",
      "Raportoi kipukartta, vitaalit, glukoosi, nesteytys, oksennus/ripuli ja laakkeet.",
      "Ennakkoilmoitus sokissa tai suurissa vuodoissa.",
    ],
    risks: [
      "Sepsis tai sokki peittyy vatsataudin alle.",
      "AAA, ektopia tai DKA jaa tunnistamatta.",
      "Kuivunut iakas jaa kotiin ilman tukea.",
    ],
    targets: [
      { label: "Perusarvio", value: "0-5 min", source: "PDF ja MD: yleistila, sepsis, vatsaoireet" },
      { label: "Riskin ja kuljetuksen paatos", value: "15-30 min", source: "PDF s. 23-31, 38-40" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  headachePain: {
    id: "headachePain",
    label: "Paa-, niska-, selka- tai raajakipu",
    visual: "pain",
    aliases: ["päänsärky", "paansarky", "niskasarky", "selkakipu", "raajakipu", "kipu", "sahkopistos", "halvausoire"],
    headline: "Kipu ei ole aina harmiton. Etsi neurologia, infektio, trauma, iskemia, vuoto ja cauda-oireet.",
    first: [
      "ABCDE, kipuaste, neurologia, lampo, glukoosi ja tarvittaessa EKG.",
      "Päänsärky: äkillinen pahin, niskajaykkyys, tajunta, neurologia ja antikoagulaatio.",
      "Selkakipu: raajapuutos, virtsa-/ulosteretentio, kuume, syopa, trauma ja AAA-oire.",
      "Raajakipu: iskemia, turvotus, infektio, vamma ja kipu suhteessa löydökseen.",
    ],
    ask: [
      "Milloin kipu alkoi, oliko äkillinen, mihin sateilee ja mika pahentaa?",
      "Trauma, kuume, neurologia, virtsa/uloste, antikoagulaatio, syopa, raskaus ja infektiot.",
      "Mika on potilaan normaali liikkuminen ja kipuhistoria?",
    ],
    assess: [
      "Puolierot, tunto, voima, puhe, pupillit, niskajaykkyys ja ihottuma.",
      "Raajan pulssit, lampo, vari, turvotus, kapillaarit ja kipu passiivisessa liikkeessa.",
      "Kivun vaste hoitoon ja toimintakyky.",
    ],
    actions: [
      "Hoida kipu alueohjeen mukaan, jos peruselintoiminnot sallivat.",
      "Konsultoi punaisissa lipuissa tai jos kuljettamatta jattaminen mietityttaa.",
      "Älä anna kipudiagnoosin peittaa sokkia, sepsista tai neurologiaa.",
    ],
    transport: [
      "Kuljeta punaiset liput, uusi neurologia, kuume/niskajaykkyys, trauma, raajan iskemia tai toimintakyvyttomyys.",
      "Raportoi kivun alku, neurologia, punaiset liput, laakkeet ja vaste.",
      "Selkea kotihoito vain, jos riskit on suljettu ja seuranta toimii.",
    ],
    risks: [
      "SAV/AVH, meningiitti, cauda equina, raajaiskemia tai nekrotisoiva infektio.",
      "Antikoagulaatio + päänsarky tai trauma.",
      "Kipu helpottuu, mutta vakava syy ei poistu.",
    ],
    targets: [
      { label: "Kovan kivun hoito", value: "< 15 min", source: "PDF s. 48-50, Kipu" },
      { label: "Punaiset liput", value: "heti arvioon", source: "PDF: Kipu, AVH, vamma ja sepsis" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  toxicExposure: {
    id: "toxicExposure",
    label: "Kaasu / kemikaali / savu",
    visual: "hazmat",
    aliases: ["kaasu", "häkä", "haka", "hiilimonoksidi", "kemikaali", "vaarallinen aine", "savu", "altistus", "biologinen"],
    headline: "Älä tee itsestäsi potilasta. Suojautuminen ja altistuksen lopetus ennen hoitoa.",
    first: [
      "Tunnista vaarallinen kohde, tuuli, rajaus ja pelastuksen/poliisin tarve.",
      "Suojautuminen ennen potilaskontaktia, altistuksen lopetus ja dekontaminaatio tarvittaessa.",
      "ABCDE, hapetus, tajunta, iho/limakalvot, hengitysoire ja useat altistuneet.",
      "Häkäepäilyssa 100 % happi ja altistuneiden kartoitus alueohjeella.",
    ],
    ask: [
      "Mika aine, missä tilassa, kuinka kauan, paljonko altistuneita ja onko oireisia auttajia?",
      "Savu, palokaasu, suljettu tila, generaattori, kemikaali, pesuaineet tai teollisuusaltistus.",
      "Oireet: päänsärky, pahoinvointi, sekavuus, hengenahdistus, silma/iho-oire, kouristus.",
    ],
    assess: [
      "Hengitystie, bronkospasmi, palovamma kasvoissa, tajunta, EKG ja SpO2:n rajoitukset häkässä.",
      "Kontaminaatio vaatteissa tai iholla.",
      "Useampi potilas samassa tilassa viittaa ymparistosyyn.",
    ],
    actions: [
      "Odota oikea suojaus ja dekontaminaatio, jos riski jatkuu.",
      "Tue hapetus ja verenkierto, konsultoi myrkytystietoa/alueohjetta.",
      "Ilmoita vastaanottajalle kontaminaatioriski ennen kuljetusta.",
    ],
    transport: [
      "Kuljeta oireiset, merkittävästi altistuneet, häkäepäilyt ja hengitysoireiset.",
      "Raportoi aine, altistusaika, suojautuminen, dekontaminaatio ja kaikki oireiset.",
      "Huolehdi ambulanssin ja henkiloston puhtaudesta.",
    ],
    risks: [
      "Pelastaja altistuu kohteessa tai ambulanssissa.",
      "SpO2 voi näyttää harhaanjohtavalta häkämyrkytyksessa.",
      "Vastaanotto ei tiedä kontaminaatioriskia.",
    ],
    targets: [
      { label: "Suojautuminen", value: "ennen kontaktia", source: "PDF s. 23-31 ja 43-47, Altistuminen" },
      { label: "Valiton ensihoito", value: "5-15 min", source: "PDF s. 43-47" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 43-47" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  thermalElectrical: {
    id: "thermalElectrical",
    label: "Palovamma / ylilampo / sahko",
    visual: "burn",
    aliases: ["palovamma", "sahkoisku", "sähköisku", "salama", "ylilampo", "hypertermia", "lämpöhalvaus", "lampohalvaus"],
    headline: "Lopeta altistus, arvioi hengitystie ja jäähdytä tai lämmitä tilanteen mukaan. Palokaasu muuttaa riskin.",
    first: [
      "Oma turvallisuus: virta pois, paloturvallisuus, kemikaalit ja kuuma ymparisto.",
      "ABCDE, hengitystiepalovamman merkit, häkäepaily ja kivun arvio.",
      "Palovammassa jaahdytys ohjeen mukaan ja hypotermian esto.",
      "Ylilämmössä altistus pois ja aktiivinen jaahdytys heti.",
    ],
    ask: [
      "Mita tapahtui, altistuksen kesto, suljettu tila, savua, sahkon jannite ja tajuttomuus?",
      "Palovamman sijainti, hengitysoire, kasvopalovamma, noki, äänen muutos, kipu.",
      "Perussairaudet, laakkeet, alkoholi, fyysinen rasitus ja ympäristön lämpö.",
    ],
    assess: [
      "Hengitystie, palovamman pinta-ala/syvyys, ympäri kiertävä vamma, EKG sahkoiskussa.",
      "Lämpö, tajunta, kouristelu, rabdomyolyysin riskit ja sokki.",
      "Kipu, nesteytystarve ja kuljetuskohde.",
    ],
    actions: [
      "Lopeta altistus ja tue hengitystie/hapetus.",
      "Jaahdyta ylilämpöinen ja palovamma ohjeistetusti, mutta estä hypotermia.",
      "Konsultoi palovammakeskusta tai lääkäriä vakavissa vammoissa.",
    ],
    transport: [
      "Kuljeta kasvot/hengitystie, laaja tai syva vamma, sahkoisku oireilla, lapsi, iakas tai perussairas.",
      "Raportoi altistus, palokaasu, EKG, lämpö, pinta-ala, syvyys ja kipuhoito.",
      "Ennakkoilmoitus hengitystieriskissa tai laajassa palovammassa.",
    ],
    risks: [
      "Hengitystie turpoaa viiveella.",
      "Sahkoisku aiheuttaa rytmihairion tai piilevan lihasvaurion.",
      "Jaahdytys aiheuttaa hypotermian laajassa palovammassa.",
    ],
    targets: [
      { label: "Hengitystieriski", value: "1 min", source: "PDF s. 14-15, Laaja palovamma" },
      { label: "Lisahappi / hätätoimet", value: "2 min", source: "PDF s. 14-15" },
      { label: "Ylilämmön jaahdytys", value: "0-5 min", source: "PDF s. 31-32, Ylilampo" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  hypothermia: {
    id: "hypothermia",
    label: "Alilampo / paleltuminen",
    visual: "temp",
    aliases: ["alilampo", "hypotermia", "paleltuminen", "kylma", "kylmä"],
    headline: "Kylmaa potilasta käsitellään rauhallisesti. Elottomuuden arvio ja elvytys poikkeavat tavallisesta.",
    first: [
      "Oma turvallisuus ja potilas pois kylmästä, märät vaatteet pois kun mahdollista.",
      "Arvioi hengitys ja syke rauhallisesti, syvässä hypotermiassa pidempään.",
      "Lämpösuoja, varovainen käsittely ja peruselintoimintojen tuki.",
      "Etsi trauma, hukkuminen, päihteet, hypoglykemia ja sepsis.",
    ],
    ask: [
      "Altistuksen kesto, veden/lämpötilan olosuhteet, löydetty asento ja viimeksi nähty normaalina.",
      "Alkoholi, lääkkeet, sairaudet, trauma ja yksin asuminen.",
      "Oliko tajuttomuutta, hengityskatkoa tai elvytystä?",
    ],
    assess: [
      "Lämpö, tajunta, hengitys, rytmi, iho, paleltumat ja glukoosi.",
      "Kylmä potilas voi vaikuttaa kuolleelta.",
      "Liika liikuttelu voi pahentaa rytmihäiriöalttiutta.",
    ],
    actions: [
      "Aloita lämpösuoja ja aktiivinen lämmitys alueohjeen mukaan.",
      "Elottomalla aloita PPE ja defibrillaatio ohjeen mukaisesti.",
      "Konsultoi kohdevalinta, jos vaikea hypotermia tai elvytys.",
    ],
    transport: [
      "Kuljeta vaikea hypotermia, tajunnan muutos, rytmihairio, hukkuminen tai trauma.",
      "Raportoi lämpö, altistusaika, rytmi, elvytys ja lämmitystoimet.",
      "Vältä tarpeetonta potilaan riisumista kylmässä ympäristössä.",
    ],
    risks: [
      "Elintoiminnot todetaan liian nopeasti puuttuviksi.",
      "Käsittely aiheuttaa rytmihäiriön.",
      "Hypoglykemia tai trauma jää kylmyyden alle.",
    ],
    targets: [
      { label: "Elottomuuden tunnistus ja PPE", value: "2 min", source: "PDF s. 33-34, Alilampo" },
      { label: "Syke ja hengitys syvässä hypotermiassa", value: "1 min arvioon", source: "PDF s. 33-34" },
      { label: "Elvyttaen kuljetus", value: "5 min kuluessa", source: "PDF s. 33-34" },
    ],
    sourceKeys: ["guidePdf", "cleanMd", "khElvytys"],
  },
  mentalHealth: {
    id: "mentalHealth",
    label: "Mielenterveys / itsetuho / uhka",
    visual: "safety",
    aliases: ["mielenterveys", "psy", "itsetuho", "itsemurha", "harhainen", "aggressiivinen", "uhka", "levoton"],
    headline: "Turvallisuus ja somaattinen poissulku rinnakkain. Psyykkinen selitys ei saa peittää myrkytystä, hypoksiaa tai infektiota.",
    first: [
      "Etäisyys, poistumisreitti, työpari, poliisin tarve ja terävät esineet.",
      "ABCDE, glukoosi, lämpö, päihteet, lääkkeet, trauma ja infektio.",
      "Arvioi itsetuho, väkivaltariski, psykoosi ja päätöskyky.",
      "Yksi puhuu, rauhalliset rajat ja selkeä suunnitelma.",
    ],
    ask: [
      "Onko ajatuksia satuttaa itseä tai muita? Onko suunnitelma, väline tai yritys?",
      "Päihteet, lääkkeet, univaje, aiemmat yritykset, psykoosi, somaattiset oireet.",
      "Kuka voi olla tukena ja onko kotona lapsia tai muita haavoittuvia?",
    ],
    assess: [
      "Tajunta, hengitys, syke/RR, lämpö, glukoosi, trauma, pupillit ja EKG tarvittaessa.",
      "Puhe, orientaatio, harhat, impulsiivisuus, yhteistyökyky ja ympäristön uhka.",
      "Päätöskyky: ymmärtääkö potilas riskit ja vaihtoehdot?",
    ],
    actions: [
      "Hoida vitaalihäiriöt ja myrkytys ensin.",
      "Käytä poliisia ja virka-apua, jos turvallisuus tai hoitoon pääsy sitä vaatii.",
      "Konsultoi, jos potilas kieltäytyy mutta riski on merkittävä.",
    ],
    transport: [
      "Itsetuhoinen, harhainen tai vaarallinen potilas tarvitsee päivystyksellisen arvion.",
      "Raportoi riski, sanotut uhkaukset, löydökset, päihteet, lääkitys ja yhteistyö.",
      "Älä jätä korkean riskin potilasta yksin.",
    ],
    risks: [
      "Somaattinen hätä jää psyykkisen leiman alle.",
      "Itsetuhoinen potilas rauhoittuu hetkeksi ja jää ilman arviota.",
      "Tilanne eskaloituu, jos poistumisreittiä tai poliisia ei mietitä ajoissa.",
    ],
    targets: [
      { label: "Vaarallinen/harhainen potilas", value: "M1-arvioon heti", source: "PDF s. 28-29, Mielenterveyden hairio" },
      { label: "Myrkytykset/vitaalihairiot", value: "hoida valittomasti", source: "PDF s. 28-29" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  birth: {
    id: "birth",
    label: "Synnytys / raskaus",
    visual: "birth",
    aliases: ["synnytys", "raskaus", "raskaana", "supistus", "lapsivesi", "napanuora", "prolapsi", "pre-eklampsia", "eklampsia"],
    headline: "Äidin ABCDE ensin. Kysy raskausviikot ja synnytyksen vaihe heti.",
    first: [
      "Äidin ABCDE, verenvuoto, kipu, verenpaine, tajunta ja kouristelu.",
      "Raskausviikot, supistusten väli, lapsivesi, ponnistamisen tarve ja näkyykö pää.",
      "Napanuoraprolapsi, runsas vuoto, kouristelu ja ennenaikaisuus ovat hätätilanteita.",
      "Valmistaudu vastasyntyneen lämpösuojaan ja hengityksen arvioon.",
    ],
    ask: [
      "Raskausviikot, monesko synnytys, aiemmat komplikaatiot ja synnytyssairaala.",
      "Supistusten väli, lapsiveden meno, verenvuoto, sikiön liikkeet ja ponnistustarve.",
      "Päänsärky, näköhäiriö, ylävatsakipu, korkea verenpaine, kouristelu tai trauma.",
    ],
    assess: [
      "Äidin RR, pulssi, SpO2, tajunta, verenvuoto ja kipu.",
      "Synnytyksen vaihe: pää näkyy, napanuora näkyy, lapsiveden väri ja perätilaepäily.",
      "Vastasyntynyt: hengitys, väri, jäntevyys, lämpö ja syke.",
    ],
    actions: [
      "Konsultoi ja kuljeta synnytyssairaalaan, jos komplikaatio, ennenaikaisuus tai runsas vuoto.",
      "Jos syntymä on välitön, rauhoita tilanne ja valmista lämpö, imu/ventilaatio ja raportti.",
      "Eklampsiaepäilyssä vasen kylkiasento, hengitys ja alueohjeen mukainen lääkehoito.",
    ],
    transport: [
      "Hätäkuljetus napanuoraprolapsissa, runsaassa vuodossa, kouristelussa tai äidin epävakaudessa.",
      "Raportoi raskausviikot, synnytyksen vaihe, vuoto, vedet, äidin vitaalit ja sikiön/lapsen tila.",
      "Pidä äiti lämpimänä ja vasemmalle kallistettuna tilanteen mukaan.",
    ],
    risks: [
      "Äidin tila unohtuu, kun lapsi syntyy.",
      "Napanuoraprolapsi, istukan irtoaminen, eklampsia tai synnytyksen jälkeinen vuoto.",
      "Ennenaikainen tai perätilasynnytys tarvitsee lisäapua.",
    ],
    targets: [
      { label: "Napanuoraprolapsi", value: "kuljetus < 5 min", source: "PDF s. 1, Napanuoran esiinluiskahdus" },
      { label: "Runsas raskausvuoto", value: "tunnistus 5 min", source: "PDF s. 2-3, Raskauden aikainen verenvuoto" },
      { label: "Synnytyksen vaihe", value: "arvio < 5 min", source: "PDF s. 5-7, Synnytys" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  acuteIllness: {
    id: "acuteIllness",
    label: "Sairauskohtaus / rytmihairio",
    visual: "cardiac",
    aliases: ["sairauskohtaus", "rytmihairio", "rytmihäiriö", "takykardia", "bradykardia", "pyortyminen", "synkope"],
    headline: "Sairauskohtaus on laaja koodi. Etsi rytmi, sepsis, hypoglykemia, AVH, rintaoire ja hengitysvajaus.",
    first: [
      "ABCDE, glukoosi, 12-kytkentainen EKG, lampo ja neurologia.",
      "Jos rytmihairio on epavakaa, toimi alueohjeen mukaan ja konsultoi varhain.",
      "Pyortymisessa etsi rytmi, vuoto, embolia, hypoglykemia, kouristus ja trauma.",
      "Päätä kuljetus löydösten ja riskien perusteella.",
    ],
    ask: [
      "Mita tapahtui ennen kohtausta: rasitus, kipu, hengenahdistus, palpitointi, asento, tunne?",
      "Tajuttomuuden kesto, kouristusliikkeet, vammat, rintaoireet ja aiempi rytmihairio.",
      "Laakkeet, tahdistin, sydansairaus, antikoagulaatio, diabetes ja infektiot.",
    ],
    assess: [
      "Rytmi, syke, verenpaine, sokki, keuhkokongestio, neurologia ja glukoosi.",
      "Leveäkompleksinen takykardia sydänpotilaalla on vaarallinen.",
      "Bradykardia + hypotensio/tajunta/hengenahdistus vaatii nopean suunnitelman.",
    ],
    actions: [
      "Hoida epävakaus ensin, ei EKG:n nimeä.",
      "Kardioversio, tahdistus ja laakehoito vain alueohjeen ja tarvittavan konsultaation mukaan.",
      "Pidä defibrillaatiovalmius, jos rytmi on epävakaa.",
    ],
    transport: [
      "Kuljeta epävakaat rytmihäiriöt, uusi synkope riskitekijoilla, rintaoire tai löydöksellinen EKG.",
      "Raportoi EKG, oireen alku, tajuttomuus, hoitovaste ja perussairaudet.",
      "Ennakkoilmoitus epävakaassa rytmissä tai toistuvassa pyortymisessä.",
    ],
    risks: [
      "Rytmihairio uusiutuu siirrossa.",
      "Pyortyminen johtuu vuodosta, emboliasta tai sydansairaudesta.",
      "Vitaalit paranevat hetkeksi, mutta EKG on edelleen vaarallinen.",
    ],
    targets: [
      { label: "Rytmihairion tyodiagnoosi", value: "noin 10 min", source: "PDF s. 63-66, Rytmihairio" },
      { label: "Epavakauden hoito", value: "heti", source: "PDF s. 34-40, toimenpiteet" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  transport: {
    id: "transport",
    label: "Siirto / sairaankuljetus / peruutus",
    visual: "handover",
    aliases: ["siirto", "sairaankuljetus", "varautuminen", "peruutus", "kuljetus", "x-91", "x-51", "x"],
    headline: "Myos siirtotehtävä alkaa peruselintoiminnoista. Varmista hoidon jatkuvuus ja kuljetuksen riskit.",
    first: [
      "Varmista potilaan henkilöllisyys, syy siirtoon, nykytila ja hoidon rajaukset.",
      "ABCDE, monitorointi, lääkitys, happi, infuusiot, laitteet ja kuljetusasento.",
      "Selvitä mitä tehdään, jos tila huononee matkalla.",
      "Peruutuksessa tai X-koodissa varmista, etta potilas on arvioitu riittavasti.",
    ],
    ask: [
      "Miksi siirto tehdään nyt ja mihin potilas on menossa?",
      "Mika on potilaan tavallinen tila ja mika on muuttunut?",
      "Mitä lääkkeitä, nesteitä, happea, eristyksiä tai laitteita kuljetus vaatii?",
    ],
    assess: [
      "Vitaalit ennen lähtöä ja kuljetuksen aikana, kipu, tajunta, hengitys ja painehaavat.",
      "Laitteiden akut, happi, kanyylit, letkut, dreenit ja dokumentit.",
      "Kuljettamatta jattamisessa päätöskyky ja riskien ymmärrys.",
    ],
    actions: [
      "Korjaa siirtokunto ennen lähtöä tai konsultoi lähtöyksikköä.",
      "Tee selkeä suunnitelma pahenemista varten.",
      "Kirjaa X-koodin perusteet ja potilaalle annetut ohjeet huolellisesti.",
    ],
    transport: [
      "ISBAR luovutus: syy, tausta, nykytila, hoidot, riskit ja toivottu jatko.",
      "Varmista paperit, lääkkeet, omaisuus ja saattajan tarve.",
      "Pidä reitti ja kohteen vastaanotto selvänä ennen lähtöä.",
    ],
    risks: [
      "Siirtopotilas muuttuu ensihoitopotilaaksi kesken matkan.",
      "Happi, akku tai infuusio loppuu.",
      "Peruutus tehdään ilman riittävää potilasarviota.",
    ],
    targets: [
      { label: "Potilasarvio", value: "ennen paatosta", source: "MD: X-koodit ja kuljetukseen johtamattomat tehtavat" },
      { label: "Hoidon jatkuvuus", value: "koko kuljetus", source: "PDF/MD: siirto- ja X-ohjeet" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
};

const quickChips = ["700", "702", "703", "704", "706", "714", "752", "772", "773", "791"];

const commonTaskCodes = ["700", "702", "703", "704", "706", "714", "752", "771", "772", "773", "781", "785", "791"];

// Kaksitasoinen valinta: ensin tehtäväluokka (1. numero), sitten tarkenne (2 numeroa).
const taskCategories = [
  {
    value: "7",
    label: "Ensihoito",
    note: "Ensihoidon omat tehtävät: peruselintoiminnot, hapenpuute, vamma, onnettomuus, verenvuoto ja sairaus. Valitse tarkenne alta.",
    subgroups: ["70", "71", "74", "75", "76", "77", "78", "79"],
  },
  {
    value: "0",
    label: "Väkivalta",
    note: "Poliisijohtoinen. Pahoinpitely tai tappelu: ampuminen, puukotus, potkiminen tai hakkaaminen ja epäselvä tekotapa.",
    subgroups: [],
  },
  {
    value: "2",
    label: "Liikenne",
    note: "Pelastusjohtoinen. Tie-, raide-, vesi-, ilma- ja maastoliikenne. Koon (pieni/keskisuuri/suuri) määrää hätäkeskuksen riskinarvio onnettomuuden laajuudesta.",
    subgroups: ["20", "21", "22", "23", "27"],
  },
  {
    value: "4",
    label: "Pelastus",
    note: "Pelastusjohtoinen. Palo, räjähdys, vaarallinen aine ja ihmisen pelastaminen. Koon (pieni/keskisuuri/suuri) määrää hätäkeskuksen riskinarvio onnettomuuden laajuudesta.",
    subgroups: ["40", "41", "44", "45", "48", "49"],
  },
];

const categoryByValue = new Map(taskCategories.map((category) => [category.value, category]));

// Alaryhmien nimet lähteen (EH-Info / Ensihoito-opas) tehtäväluokitusotsikoiden mukaan.
const taskSubgroups = {
  "70": { label: "Peruselintoiminta", note: "Eloton, tajuton, hengitysvaikeus, rintakipu, rytmihäiriö, AVH ja hoitolaitossiirto." },
  "71": { label: "Hapenpuute", note: "Ilmatie-este, hirttäytyminen tai kuristuminen ja hukkuminen." },
  "74": { label: "Vamma (mekaaninen)", note: "Putoaminen, haava, kaatuminen, isku ja muu mekaaninen vamma." },
  "75": { label: "Onnettomuus (ei-mekaaninen)", note: "Kaasumyrkytys, myrkytys, sähköisku, palovamma, ylilämpö ja alilämpö." },
  "76": { label: "Verenvuoto (ilman vammaa)", note: "Verenvuoto suusta, gynekologinen/urologinen, korva/nenä ja sääri/muu." },
  "77": { label: "Sairaus (löydös)", note: "Sairauskohtaus, sokeri, kouristelu, allergia, muu sairastuminen ja oksentelu." },
  "78": { label: "Sairaus (oire)", note: "Vatsakipu, pää-/niskakipu, selkä-/lonkka-/raaja-/vartalokipu ja mielenterveys." },
  "79": { label: "Sairaankuljetus", note: "Synnytys, hoitolaitossiirto, varallaolo ja muut sairaankuljetustehtävät." },
  "20": { label: "Tieliikenneonnettomuus", note: "Tieliikenneonnettomuus, myös maan alla." },
  "21": { label: "Raideliikenneonnettomuus", note: "Raideliikenneonnettomuus, myös maan alla." },
  "22": { label: "Vesiliikenneonnettomuus", note: "Vesiliikenneonnettomuus." },
  "23": { label: "Ilmaliikenneonnettomuus", note: "Ilmaliikenneonnettomuus tai -vaara." },
  "27": { label: "Maastoliikenne", note: "Maastoliikenneonnettomuus." },
  "40": { label: "Rakennuspalo", note: "Rakennuspalo." },
  "41": { label: "Liikennevälinepalo", note: "Liikennevälinepalo." },
  "44": { label: "Räjähdys tai sortuma", note: "Räjähdys, sortuma tai niiden vaara." },
  "45": { label: "Vaarallisen aineen onnettomuus", note: "Vaarallisen aineen onnettomuus." },
  "48": { label: "Ihmisen pelastaminen", note: "Ihmisen pelastaminen vedestä, puristuksista tai korkealta/alhaalta." },
  "49": { label: "Onnettomuus maan alla", note: "Onnettomuustilanne: muu, maan alla." },
};

const detailTabs = [
  ["ask", "Kysy"],
  ["assess", "Tutki"],
  ["actions", "Tee"],
  ["transport", "Kuljeta"],
  ["risks", "Vaarat"],
];

const visuals = {
  abcde: {
    type: "flow",
    title: "cABCDE ennen diagnoosia",
    items: [
      ["c", "Massiivivuoto", "tyrehdyta heti"],
      ["A", "Ilmatie", "ääni, eritteet, aspiraatio"],
      ["B", "Hengitys", "taajuus, työ, SpO2"],
      ["C", "Verenkierto", "pulssi, RR, iho"],
      ["D", "Tajunta", "GCS, glukoosi"],
      ["E", "Paljastus", "lampo, löydökset"],
    ],
  },
  arrest: {
    type: "cycle",
    title: "Elvytyksen rytmi",
    core: "2 min",
    items: [
      ["1", "PPE", "tauot minimiin"],
      ["2", "Rytmi", "analyysi"],
      ["3", "Defib", "jos aihe"],
      ["4", "Syyt", "4H + 4T"],
    ],
  },
  breathing: {
    type: "flow",
    title: "Hengitysvaikeuden nopea jäsennys",
    items: [
      ["1", "Työ", "puhe ja asento"],
      ["2", "Happi", "tarve ja vaste"],
      ["3", "Äänet", "vinkuna/rahina/hiljainen"],
      ["4", "C", "sokki, rytmi"],
      ["5", "Vasyy", "tajunta, CO2"],
    ],
  },
  airway: {
    type: "flow",
    title: "Ilmatieuhka",
    items: [
      ["1", "Puhuuko?", "ilma liikkuu"],
      ["2", "Yskiiko?", "tehokas vai heikko"],
      ["3", "Turvotus", "ääni, kieli, stridor"],
      ["4", "Este", "näkyykö turvallisesti"],
      ["5", "Valmius", "BVM, imu, apu"],
    ],
  },
  cardiac: {
    type: "timeline",
    title: "Rintaoireen päätöspisteet",
    items: [
      ["0", "Oire alkoi", "kello"],
      ["1", "EKG", "varhain"],
      ["2", "Vaste", "kipu ja RR"],
      ["3", "Polku", "STEMI/ACS"],
      ["4", "Ennakko", "kohde"],
    ],
  },
  stroke: {
    type: "timeline",
    title: "AVH:n aika-ankkurit",
    items: [
      ["LKW", "Viimeksi normaali", "tärkein"],
      ["O", "Oire havaittu", "kuka näki"],
      ["H", "Hälytys", "viive"],
      ["K", "Kohtaaminen", "FAST + glukoosi"],
      ["S", "Sairaala", "ennakko"],
    ],
  },
  sepsis: {
    type: "flow",
    title: "Yleistilan laskun vaarareitti",
    items: [
      ["1", "Hengitys", "taajuus"],
      ["2", "Tajunta", "uusi sekavuus"],
      ["3", "Paine", "SAP <= 100"],
      ["4", "Lampo", "myös matala"],
      ["5", "Pesake", "kipu/iho/virtsa"],
    ],
  },
  trauma: {
    type: "flow",
    title: "Trauman cABCDE",
    items: [
      ["c", "Vuoto", "1 min"],
      ["A", "Ilmatie", "ranka"],
      ["B", "Rintakeha", "tensio"],
      ["C", "Sokki", "lantio/vatsa"],
      ["E", "Lampo", "suojaa"],
    ],
  },
  safety: {
    type: "flow",
    title: "Turvallisuus ennen lähikontaktia",
    items: [
      ["1", "Etäisyys", "oma tila"],
      ["2", "Reitti", "ulos pääsee"],
      ["3", "Esineet", "terävät/lääkkeet"],
      ["4", "Tuki", "poliisi/työpari"],
      ["5", "Rauha", "yksi puhuu"],
    ],
  },
  drowning: {
    type: "timeline",
    title: "Hukkumisen ensihetket",
    items: [
      ["0", "Turva", "oma riski"],
      ["A", "Ilmatie", "avaa"],
      ["B", "Puhalla", "hypoksia"],
      ["C", "PPE", "jos eloton"],
      ["T", "Lampo", "hypotermia"],
    ],
  },
  glucose: {
    type: "timeline",
    title: "Sokerihairion tarkistus",
    items: [
      ["1", "Glukoosi", "mittaa"],
      ["2", "Tajunta", "GCS/AVPU"],
      ["3", "Syy", "laake/ateria"],
      ["4", "Vaste", "uusi mittaus"],
      ["5", "Jatko", "uusiutumisriski"],
    ],
  },
  bleeding: {
    type: "flow",
    title: "Vuotopotilaan sokkiajattelu",
    items: [
      ["1", "Näkyvä", "paina/tyrehdyta"],
      ["2", "Piilevä", "GI/gyn/urologinen"],
      ["3", "C", "pulssi/RR/iho"],
      ["4", "Laake", "antikoagulaatio"],
      ["5", "Kohde", "kirurgia/päivystys"],
    ],
  },
  pain: {
    type: "flow",
    title: "Kivun punaiset liput",
    items: [
      ["N", "Neurologia", "puutos"],
      ["I", "Infektio", "kuume/sekavuus"],
      ["T", "Trauma", "isku/kaatuminen"],
      ["V", "Vuoto", "antikoag."],
      ["I", "Iskemia", "raaja/sydan"],
    ],
  },
  hazmat: {
    type: "flow",
    title: "Altistustehtävä",
    items: [
      ["1", "Pysähdy", "oma suoja"],
      ["2", "Rajaa", "tuuli/alue"],
      ["3", "Aine", "mitä ja missä"],
      ["4", "Puhdista", "dekon"],
      ["5", "Ilmoita", "kohde"],
    ],
  },
  burn: {
    type: "flow",
    title: "Palovamma ja lämpö",
    items: [
      ["1", "Altistus", "pois"],
      ["2", "Ilmatie", "noki/ääni"],
      ["3", "Happi", "savu/häkä"],
      ["4", "Jäähdytä", "ohjeella"],
      ["5", "Suojaa", "hypotermia"],
    ],
  },
  temp: {
    type: "flow",
    title: "Hypotermia",
    items: [
      ["1", "Varoen", "käsittely"],
      ["2", "A+B", "1 min arvio"],
      ["3", "PPE", "jos eloton"],
      ["4", "Lämpö", "suojaa"],
      ["5", "Kohde", "konsultoi"],
    ],
  },
  birth: {
    type: "timeline",
    title: "Synnytyksen päätöspisteet",
    items: [
      ["RV", "Raskausviikot", "ennenaikaisuus"],
      ["S", "Supistukset", "väli"],
      ["V", "Verenvuoto", "sokki"],
      ["P", "Pää/napanuora", "näkyykö"],
      ["N", "Vauva", "lämpö + hengitys"],
    ],
  },
  handover: {
    type: "flow",
    title: "Siirtotehtävän tarkistus",
    items: [
      ["I", "Identiteetti", "oikea potilas"],
      ["S", "Syy", "miksi nyt"],
      ["B", "Baseline", "lähtotaso"],
      ["A", "Apuvälineet", "happi/akut"],
      ["R", "Raportti", "ISBAR"],
    ],
  },
};

let activeTab = localStorage.getItem("keikkakamu:tab") || "ask";
let selectedCategory = localStorage.getItem("keikkakamu:category") || "7";
let selectedSubgroup = localStorage.getItem("keikkakamu:subgroup") || "70";
if (!categoryByValue.has(selectedCategory)) selectedCategory = "7";
{
  const startCategory = categoryByValue.get(selectedCategory);
  if (startCategory.subgroups.length && selectedSubgroup !== "all" && !startCategory.subgroups.includes(selectedSubgroup)) {
    selectedSubgroup = startCategory.subgroups[0];
  }
  if (!startCategory.subgroups.length) selectedSubgroup = "all";
}

const dom = {
  codeInput: document.querySelector("#codeInput"),
  clearButton: document.querySelector("#clearButton"),
  copyButton: document.querySelector("#copyButton"),
  quickChips: document.querySelector("#quickChips"),
  taskCategorySwitch: document.querySelector("#taskCategorySwitch"),
  taskSubgroupSwitch: document.querySelector("#taskSubgroupSwitch"),
  subgroupLabel: document.querySelector("#subgroupLabel"),
  taskGroupNote: document.querySelector("#taskGroupNote"),
  taskOptionList: document.querySelector("#taskOptionList"),
  networkStatus: document.querySelector("#networkStatus"),
  hero: document.querySelector("#hero"),
  heroCode: document.querySelector("#heroCode"),
  heroPrio: document.querySelector("#heroPrio"),
  heroTitle: document.querySelector("#heroTitle"),
  heroMeta: document.querySelector("#heroMeta"),
  heroNote: document.querySelector("#heroNote"),
  openPicker: document.querySelector("#openPicker"),
  dockCode: document.querySelector("#dockCode"),
  dockTitle: document.querySelector("#dockTitle"),
  dockGroup: document.querySelector("#dockGroup"),
  sheet: document.querySelector("#sheet"),
  scrim: document.querySelector("#scrim"),
  sheetDrag: document.querySelector("#sheetDrag"),
  sheetClose: document.querySelector("#sheetClose"),
  sheetScroll: document.querySelector("#sheetScroll"),
  search: document.querySelector(".search"),
  firstMinuteList: document.querySelector("#firstMinuteList"),
  visualCard: document.querySelector("#visualCard"),
  detailTabs: document.querySelector("#detailTabs"),
  detailList: document.querySelector("#detailList"),
  clinicalTargets: document.querySelector("#clinicalTargets"),
  timeValue: document.querySelector("#timeValue"),
  timeNote: document.querySelector("#timeNote"),
  codeInfo: document.querySelector("#codeInfo"),
  codeList: document.querySelector("#codeList"),
  sourceList: document.querySelector("#sourceList"),
  toast: document.querySelector("#toast"),
};

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ä/g, "a")
    .replace(/ö/g, "o")
    .replace(/å/g, "a")
    .replace(/[^a-z0-9x]+/g, "");
}

function currentPriority() {
  return document.querySelector('input[name="priority"]:checked')?.value || "A";
}

function setPriority(value) {
  const input = document.querySelector(`input[name="priority"][value="${value}"]`);
  if (input) input.checked = true;
}

function parseEntry(raw) {
  const trimmed = raw.trim();
  const codeMatch = trimmed.match(/\b(?:X-)?\d{2,3}\b/i) || trimmed.match(/^(?:X-)?\d{2,3}/i);
  const priorityMatch = trimmed.match(/\b([ABCD])\b/i) || trimmed.match(/(?:^|\d)([ABCD])$/i);
  return {
    raw: trimmed,
    code: codeMatch ? codeMatch[0].toUpperCase() : "",
    priority: priorityMatch ? priorityMatch[1].toUpperCase() : "",
    query: normalize(trimmed),
  };
}

function lookupTaskCode(code) {
  if (!code) return null;
  const normalized = code.toUpperCase();
  if (codeByValue.has(normalized)) return codeByValue.get(normalized);

  const numeric = Number(normalized.replace(/\D/g, ""));
  if (!Number.isFinite(numeric)) return null;
  const range = rangeCodes.find((item) => numeric >= item.from && numeric <= item.to);
  if (!range) return null;
  return { code: normalized, title: range.title, response: range.response, profile: range.profile };
}

function shortTaskTitle(title) {
  return title
    .replace(/^Peruselintoiminnan hairio:\s*/i, "")
    .replace(/^Sairaus(?:\s+\([^)]+\))?:\s*/i, "")
    .replace(/^Onnettomuus(?:\s+\([^)]+\))?:\s*/i, "")
    .replace(/^Vamma(?:\s+\([^)]+\))?:\s*/i, "")
    .replace(/^Hapenpuute:\s*/i, "")
    .replace(/^Verenvuoto(?:\s+\([^)]+\))?:\s*/i, "")
    .replace(/^Sairaankuljetustehtävä:\s*/i, "")
    .trim()
    .replace(/^./, (first) => first.toUpperCase());
}

function persistGroup() {
  localStorage.setItem("keikkakamu:category", selectedCategory);
  localStorage.setItem("keikkakamu:subgroup", selectedSubgroup);
}

function categoryForCode(code) {
  if (!code) return null;
  return categoryByValue.has(code[0]) ? code[0] : null;
}

function subgroupForCode(code) {
  const category = categoryForCode(code);
  if (!category) return null;
  const prefix = code.slice(0, 2);
  return categoryByValue.get(category).subgroups.includes(prefix) ? prefix : "all";
}

function setCategory(value) {
  selectedCategory = value;
  const category = categoryByValue.get(value);
  selectedSubgroup = category.subgroups[0] || "all";
  persistGroup();
  dom.codeInput.value = "";
  render();
}

function setSubgroup(value) {
  selectedSubgroup = value;
  persistGroup();
  dom.codeInput.value = "";
  render();
}

function selectTaskEntry(entry) {
  selectedCategory = categoryForCode(entry.code) || selectedCategory;
  selectedSubgroup = subgroupForCode(entry.code) || "all";
  persistGroup();
  dom.codeInput.value = entry.code;
  render();
  closeSheet();
}

function taskEntryMatchesQuery(entry, query) {
  const profile = profiles[entry.profile];
  const haystack = normalize(`${entry.code} ${entry.title} ${profile?.label || ""} ${(profile?.aliases || []).join(" ")}`);
  return haystack.includes(query);
}

function entriesForTaskPicker(parsed) {
  const numeric = parsed.code && /^\d{1,3}$/.test(parsed.code) ? parsed.code : "";
  if (numeric && numeric.length < 3) {
    return codeCatalog.filter((entry) => entry.code.startsWith(numeric));
  }

  if (!numeric && parsed.query.length >= 2) {
    return codeCatalog.filter((entry) => taskEntryMatchesQuery(entry, parsed.query)).slice(0, 32);
  }

  const category = categoryByValue.get(selectedCategory);
  let list = codeCatalog.filter((entry) => entry.code.startsWith(selectedCategory));
  if (category.subgroups.length && selectedSubgroup !== "all") {
    list = list.filter((entry) => entry.code.startsWith(selectedSubgroup));
  }
  return list;
}

function taskPickerNote(parsed, entries) {
  const numeric = parsed.code && /^\d{1,3}$/.test(parsed.code) ? parsed.code : "";
  if (numeric && numeric.length < 3) {
    return `${numeric}... näyttää ${entries.length} mahdollista tehtäväkoodia. Valitse valmis koodi alta.`;
  }
  if (!numeric && parsed.query.length >= 2) {
    return entries.length
      ? `Hakutulokset sanalle "${parsed.raw}". Valitse sopiva tehtäväkoodi alta.`
      : `Hakusanalla "${parsed.raw}" ei löytynyt tehtäväkoodia.`;
  }
  const category = categoryByValue.get(selectedCategory);
  if (category.subgroups.length && selectedSubgroup !== "all" && taskSubgroups[selectedSubgroup]) {
    return taskSubgroups[selectedSubgroup].note;
  }
  return category.note;
}

function findProfile(raw) {
  const parsed = parseEntry(raw);
  const task = lookupTaskCode(parsed.code);
  if (task && profiles[task.profile]) return { profile: profiles[task.profile], task };
  if (!parsed.query) return { profile: baseProfile, task: null };

  const profile =
    Object.values(profiles).find((candidate) =>
      candidate.aliases.some((alias) => {
        const normalizedAlias = normalize(alias);
        return parsed.query.includes(normalizedAlias) || normalizedAlias.includes(parsed.query);
      }),
    ) || baseProfile;
  return { profile, task: null };
}

function unique(items) {
  return [...new Set(items.filter(Boolean))];
}

function setList(element, items) {
  element.replaceChildren();
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    element.append(li);
  });
}

function renderSources(sourceKeys) {
  dom.sourceList.replaceChildren();
  unique([...(sourceKeys || []), "cleanMd", "guidePdf", "finlex", "mdnPwa"]).forEach((key) => {
    const source = sources[key];
    if (!source) return;

    const node = source.url ? document.createElement("a") : document.createElement("div");
    node.className = `source-link${source.local ? " local" : ""}`;
    if (source.url) {
      node.href = source.url;
      node.target = "_blank";
      node.rel = "noreferrer";
    }

    const title = document.createElement("span");
    title.textContent = source.title;
    const meta = document.createElement("span");
    meta.textContent = source.meta;
    node.append(title, meta);
    dom.sourceList.append(node);
  });
}

function renderVisual(visualKey) {
  const visual = visuals[visualKey] || visuals.abcde;
  dom.visualCard.replaceChildren();

  const title = document.createElement("p");
  title.className = "visual-title";
  title.textContent = visual.title;
  dom.visualCard.append(title);

  if (visual.type === "timeline") {
    const timeline = document.createElement("div");
    timeline.className = "visual-timeline";
    timeline.style.setProperty("--cols", visual.items.length);
    visual.items.forEach(([code, label, detail]) => {
      const node = document.createElement("div");
      node.className = "timeline-node";

      const dot = document.createElement("span");
      dot.className = "timeline-dot";
      dot.textContent = code;

      const copy = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = label;
      const small = document.createElement("span");
      small.textContent = detail;
      copy.append(strong, small);

      node.append(dot, copy);
      timeline.append(node);
    });
    dom.visualCard.append(timeline);
    return;
  }

  if (visual.type === "cycle") {
    const cycle = document.createElement("div");
    cycle.className = "visual-cycle";

    const core = document.createElement("div");
    core.className = "cycle-core";
    core.textContent = visual.core;
    cycle.append(core);

    visual.items.forEach(([code, label, detail]) => {
      cycle.append(createVisualStep(code, label, detail));
    });
    dom.visualCard.append(cycle);
    return;
  }

  const flow = document.createElement("div");
  flow.className = "visual-flow";
  flow.style.setProperty("--cols", visual.items.length);
  visual.items.forEach(([code, label, detail]) => {
    flow.append(createVisualStep(code, label, detail));
  });
  dom.visualCard.append(flow);
}

function createVisualStep(code, label, detail) {
  const step = document.createElement("div");
  step.className = "visual-step";

  const badge = document.createElement("span");
  badge.className = "visual-code";
  badge.textContent = code;

  const copy = document.createElement("span");
  const strong = document.createElement("strong");
  strong.textContent = label;
  const small = document.createElement("span");
  small.textContent = detail;
  copy.append(strong, small);

  step.append(badge, copy);
  return step;
}

function renderDetailTabs(profile) {
  dom.detailTabs.replaceChildren();
  detailTabs.forEach(([key, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tab-button";
    button.role = "tab";
    button.textContent = label;
    button.setAttribute("aria-selected", String(activeTab === key));
    button.addEventListener("click", () => {
      activeTab = key;
      localStorage.setItem("keikkakamu:tab", activeTab);
      render();
    });
    dom.detailTabs.append(button);
  });

  const items = profile[activeTab] || profile.ask || [];
  setList(dom.detailList, items);
}

function renderTargets(profile, priority) {
  dom.clinicalTargets.replaceChildren();
  (profile.targets || []).slice(0, 4).forEach((target) => {
    const row = document.createElement("div");
    row.className = "target-row";

    const label = document.createElement("strong");
    label.textContent = target.label;
    const value = document.createElement("span");
    value.textContent = target.value;
    const source = document.createElement("div");
    source.className = "target-source";
    source.textContent = target.source;

    row.append(label, value, source);
    dom.clinicalTargets.append(row);
  });

  dom.timeValue.textContent = priority.time;
  dom.timeNote.textContent = priority.source;
}

function renderCodeInfo(task, priorityKey) {
  dom.codeList.replaceChildren();
  dom.codeInfo.classList.remove("warning");

  if (!task) {
    dom.codeInfo.textContent = "Ei tarkkaa tehtavakoodia tunnistettu. Kaytan oirepohjaista muistilistaa.";
    setList(dom.codeList, [
      "Voit hakea koodilla, kuten 703 tai 706.",
      "Voit hakea myos sanalla, kuten AVH, rintakipu, myrkytys tai synnytys.",
    ]);
    return;
  }

  const allowed = task.response
    .split(",")
    .map((item) => item.trim())
    .filter((item) => /^[ABCD]$/.test(item));
  const mismatch = allowed.length > 0 && !allowed.includes(priorityKey);
  dom.codeInfo.textContent = `${task.code} - ${task.title}. Lähteen vaste: ${task.response}.`;
  if (mismatch) {
    dom.codeInfo.classList.add("warning");
    dom.codeInfo.textContent += ` Valittu ${priorityKey} ei ole kooditaulukon tavallinen vaste - tarkista hätäkeskuksen tieto, tilanne ja alueohje.`;
  }

  setList(dom.codeList, [
    "Vaste kertoo tehtavakooditaulukon kiireellisyysvaihtoehdot, ei yksilollista hoitopaatosta.",
    "Jos loydos on vakavampi kuin koodi, nosta kiireellisyys ja pyydä lisaapua.",
  ]);
}

function renderTaskPicker(parsed, activeTask) {
  // Synkronoi valinta kirjoitetusta tai valitusta koodista.
  if (parsed.code) {
    const category = categoryForCode(parsed.code);
    if (category) {
      selectedCategory = category;
      selectedSubgroup = subgroupForCode(parsed.code) || "all";
      persistGroup();
    }
  }

  const category = categoryByValue.get(selectedCategory);

  // Taso 1: tehtäväluokka (sama selkeä valinta kuin kiireellisyydessä).
  dom.taskCategorySwitch.replaceChildren();
  taskCategories.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-button";
    button.role = "tab";
    button.setAttribute("aria-selected", String(selectedCategory === item.value));

    const number = document.createElement("strong");
    number.textContent = item.value;
    const label = document.createElement("span");
    label.textContent = item.label;
    button.append(number, label);

    button.addEventListener("click", () => setCategory(item.value));
    dom.taskCategorySwitch.append(button);
  });

  // Taso 2: tarkenne (näkyy vain jos luokalla on alaryhmiä).
  dom.taskSubgroupSwitch.replaceChildren();
  const hasSubgroups = category.subgroups.length > 0;
  dom.subgroupLabel.hidden = !hasSubgroups;
  dom.taskSubgroupSwitch.hidden = !hasSubgroups;
  if (hasSubgroups) {
    const makeChip = (value, text) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "subgroup-button";
      chip.role = "tab";
      chip.setAttribute("aria-selected", String(selectedSubgroup === value));
      chip.textContent = text;
      chip.addEventListener("click", () => setSubgroup(value));
      return chip;
    };
    dom.taskSubgroupSwitch.append(makeChip("all", "Kaikki"));
    category.subgroups.forEach((value) => {
      const meta = taskSubgroups[value];
      dom.taskSubgroupSwitch.append(makeChip(value, `${value} ${meta?.label || ""}`.trim()));
    });
  }

  const entries = entriesForTaskPicker(parsed);
  dom.taskGroupNote.textContent = taskPickerNote(parsed, entries);
  dom.taskOptionList.replaceChildren();

  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "task-empty";
    empty.textContent = "Kokeile toista hakusanaa tai valitse tehtäväluokka yläpuolelta.";
    dom.taskOptionList.append(empty);
    return;
  }

  entries.forEach((entry) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "task-option";
    if (activeTask?.code === entry.code) button.classList.add("active");

    const code = document.createElement("span");
    code.className = "task-code";
    code.textContent = entry.code;

    const copy = document.createElement("span");
    copy.className = "task-title";
    const title = document.createElement("strong");
    title.textContent = shortTaskTitle(entry.title);
    const group = document.createElement("span");
    group.textContent = profiles[entry.profile]?.label || entry.title;
    copy.append(title, group);

    const response = document.createElement("span");
    response.className = "task-response";
    response.textContent = entry.response;

    button.append(code, copy, response);
    button.addEventListener("click", () => selectTaskEntry(entry));
    dom.taskOptionList.append(button);
  });
}

function stateSnapshot() {
  const priorityKey = currentPriority();
  const priority = priorityProfiles[priorityKey];
  const { profile, task } = findProfile(dom.codeInput.value);
  return { priorityKey, priority, profile, task };
}

function categoryLabelFor(code) {
  const category = categoryForCode(code);
  if (!category) return "";
  const parts = [categoryByValue.get(category).label];
  const subgroup = subgroupForCode(code);
  if (subgroup && subgroup !== "all" && taskSubgroups[subgroup]) parts.push(taskSubgroups[subgroup].label);
  return parts.join(" · ");
}

function renderHero(priorityKey, priority, profile, task) {
  dom.hero.dataset.tone = priority.tone;
  dom.heroPrio.textContent = priorityKey;
  dom.heroCode.textContent = task ? `Tehtävä ${task.code}` : "Yleinen keikka";
  dom.heroTitle.textContent = task ? shortTaskTitle(task.title) : profile.label;
  dom.heroMeta.textContent = task
    ? `${priority.title} · vaste ${task.response}`
    : priority.title;
  dom.heroNote.textContent = profile.headline || priority.summary;
}

function renderDock(task, profile) {
  dom.dockCode.textContent = task ? task.code : "—";
  dom.dockTitle.textContent = task ? shortTaskTitle(task.title) : "Valitse tehtäväkoodi";
  dom.dockGroup.textContent = task
    ? categoryLabelFor(task.code) || profile.label
    : "Napauta ja valitse luokka";
}

/* ---------------------------------------------------------------------------
   Bottom sheet: 1:1 drag tracking, rubber-banded at the top edge, dismissed by
   projected momentum rather than raw distance (Apple's deceleration model).
   --------------------------------------------------------------------------- */

let sheetOpen = false;
const drag = { active: false, startY: 0, offset: 0, samples: [] };

function openSheet() {
  if (sheetOpen) return;
  sheetOpen = true;
  dom.sheet.removeAttribute("inert");
  dom.sheet.classList.add("open");
  dom.scrim.classList.add("open");
  dom.openPicker.setAttribute("aria-expanded", "true");
}

function closeSheet() {
  if (!sheetOpen) return;
  sheetOpen = false;
  dom.sheet.classList.remove("open", "dragging");
  dom.sheet.style.transform = "";
  dom.scrim.classList.remove("open");
  dom.sheet.setAttribute("inert", "");
  dom.openPicker.setAttribute("aria-expanded", "false");
  if (document.activeElement && dom.sheet.contains(document.activeElement)) {
    document.activeElement.blur();
  }
}

// The further past the boundary, the less the sheet follows — real things
// resist before they stop.
function rubberband(overshoot, dimension, constant = 0.55) {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

// Apple's projection: where the flick would come to rest.
function project(velocity, decelerationRate = 0.998) {
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

function onDragStart(event) {
  if (!sheetOpen || event.button > 0) return;
  drag.active = true;
  drag.startY = event.clientY;
  drag.offset = 0;
  drag.samples = [{ y: event.clientY, t: performance.now() }];
  dom.sheet.classList.add("dragging");
  dom.sheetDrag.setPointerCapture(event.pointerId);
}

function onDragMove(event) {
  if (!drag.active) return;
  const delta = event.clientY - drag.startY;
  const height = dom.sheet.offsetHeight || 1;
  drag.offset = delta >= 0 ? delta : rubberband(delta, height);
  dom.sheet.style.transform = `translate3d(0, ${drag.offset}px, 0)`;

  drag.samples.push({ y: event.clientY, t: performance.now() });
  if (drag.samples.length > 5) drag.samples.shift();
}

function onDragEnd(event) {
  if (!drag.active) return;
  drag.active = false;
  dom.sheet.classList.remove("dragging");
  if (dom.sheetDrag.hasPointerCapture?.(event.pointerId)) {
    dom.sheetDrag.releasePointerCapture(event.pointerId);
  }

  const first = drag.samples[0];
  const last = drag.samples[drag.samples.length - 1];
  const elapsed = last && first ? last.t - first.t : 0;
  const velocity = elapsed > 0 ? ((last.y - first.y) / elapsed) * 1000 : 0; // px/s

  const height = dom.sheet.offsetHeight || 1;
  const projected = drag.offset + project(velocity);

  dom.sheet.style.transform = "";
  if (projected > height * 0.35) {
    closeSheet();
  }
}

function render() {
  const { priorityKey, priority, profile, task } = stateSnapshot();
  const parsed = parseEntry(dom.codeInput.value);
  if (parsed.priority && priorityProfiles[parsed.priority] && parsed.priority !== priorityKey) {
    setPriority(parsed.priority);
    return render();
  }

  renderHero(priorityKey, priority, profile, task);
  renderDock(task, profile);
  renderTaskPicker(parsed, task);
  setList(dom.firstMinuteList, unique([...priorityFirst(priorityKey), ...profile.first]).slice(0, 7));
  renderVisual(profile.visual);
  renderDetailTabs(profile);
  renderTargets(profile, priority);
  renderCodeInfo(task, priorityKey);
  renderSources(profile.sourceKeys);

  localStorage.setItem(
    "keikkakamu:last",
    JSON.stringify({
      code: dom.codeInput.value.slice(0, 80),
      priority: priorityKey,
    }),
  );
}

function priorityFirst(priorityKey) {
  if (priorityKey === "A") {
    return ["Jaa roolit heti: johtaja, potilaan tutkiminen, hoidot, kirjaus ja kuljetusvalmistelu."];
  }
  if (priorityKey === "B") {
    return ["Tee nopea ensiarvio ja paata jo ensimmaisten loydosten perusteella, tarvitaanko A-tason toimintaa."];
  }
  if (priorityKey === "C") {
    return ["Varmista, ettei rauhallisen koodin takana ole piilevaa hengitys-, verenkierto- tai neurologista riskia."];
  }
  return ["Arvioi kotiin jaamisen turvallisuus, paatoskyky, tuki ja selkea jatko ennen tehtavan paatosta."];
}

function formatBrief() {
  const { priority, profile, task } = stateSnapshot();
  const code = dom.codeInput.value.trim() || profile.label;
  const take = (items) => items.slice(0, 3).map((item) => `- ${item}`).join("\n");
  const targets = (profile.targets || [])
    .slice(0, 3)
    .map((target) => `- ${target.label}: ${target.value} (${target.source})`)
    .join("\n");

  return [
    `KeikkaKamu: ${code} / ${priority.title}`,
    task ? `${task.code} ${task.title} - vaste ${task.response}` : profile.label,
    profile.headline,
    "",
    "Ensimmäinen minuutti:",
    take(profile.first),
    "",
    "Kysy:",
    take(profile.ask),
    "",
    "Vaarat:",
    take(profile.risks),
    "",
    "Ajalliset tavoitteet:",
    targets,
  ].join("\n");
}

async function copyBrief() {
  try {
    await navigator.clipboard.writeText(formatBrief());
    showToast("Kopioitu");
  } catch {
    showToast("Kopiointi ei onnistunut");
  }
}

function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => dom.toast.classList.remove("show"), 1600);
}

function renderChips() {
  quickChips.forEach((label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = label;
    button.addEventListener("click", () => {
      if (/^\d/.test(label)) {
        selectedCategory = categoryForCode(label) || selectedCategory;
        selectedSubgroup = subgroupForCode(label) || "all";
        persistGroup();
      }
      dom.codeInput.value = label;
      render();
      closeSheet();
    });
    dom.quickChips.append(button);
  });
}

function updateNetworkStatus() {
  const hasServiceWorker = "serviceWorker" in navigator;
  const label = navigator.onLine ? (hasServiceWorker ? "Offline valmis" : "Verkossa") : "Offline";
  dom.networkStatus.dataset.state = navigator.onLine ? "online" : "offline";
  dom.networkStatus.setAttribute("aria-label", label);
  dom.networkStatus.title = label;
}

function syncSearchState() {
  dom.search.classList.toggle("filled", dom.codeInput.value.trim().length > 0);
}

function restoreLastState() {
  try {
    const last = JSON.parse(localStorage.getItem("keikkakamu:last") || "{}");
    if (last.code) dom.codeInput.value = last.code;
    if (last.priority && priorityProfiles[last.priority]) setPriority(last.priority);
  } catch {
    localStorage.removeItem("keikkakamu:last");
  }
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (!["https:", "http:"].includes(window.location.protocol)) return;
  navigator.serviceWorker.register("./sw.js").catch(() => {
    showToast("Offline-valimuisti ei käynnistynyt");
  });
}

renderChips();
restoreLastState();
render();
updateNetworkStatus();
registerServiceWorker();

syncSearchState();

dom.codeInput.addEventListener("input", () => {
  syncSearchState();
  render();
});
dom.clearButton.addEventListener("click", () => {
  dom.codeInput.value = "";
  dom.codeInput.focus();
  syncSearchState();
  render();
});
dom.copyButton.addEventListener("click", copyBrief);
document.querySelectorAll('input[name="priority"]').forEach((input) => input.addEventListener("change", render));

// Sheet
dom.openPicker.addEventListener("click", openSheet);
dom.sheetClose.addEventListener("click", closeSheet);
dom.scrim.addEventListener("click", closeSheet);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sheetOpen) closeSheet();
});
dom.sheetDrag.addEventListener("pointerdown", onDragStart);
dom.sheetDrag.addEventListener("pointermove", onDragMove);
dom.sheetDrag.addEventListener("pointerup", onDragEnd);
dom.sheetDrag.addEventListener("pointercancel", onDragEnd);

window.addEventListener("online", updateNetworkStatus);
window.addEventListener("offline", updateNetworkStatus);
