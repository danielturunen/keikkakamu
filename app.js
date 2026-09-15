const sources = {
  guidePdf: {
    title: "Ensihoito-opas PDF",
    meta: "9. uudistettu painos, paikallinen tiedosto, 159 sivua",
    local: true,
  },
  cleanMd: {
    title: "ensihoitomateriaali_siistitty.md",
    meta: "paikallinen koonti: tehtäväkoodit, vasteet ja ajalliset tavoitteet",
    local: true,
  },
  ensihoitoOnline: {
    title: "Ensihoito-online: tehtäväkoodit ja rytmihäiriöt",
    meta: "tehtäväkoodien kokoluokat, kiireellisyysluokat ja rytmien tunnistus",
    url: "https://www.ensihoito-online.fi/ensihoidon-tehtavakoodit/",
  },
  finlex: {
    title: "STM / Finlex 585/2017",
    meta: "ensihoitopalvelu ja palvelutasopäätös",
    url: "https://www.finlex.fi/fi/laki/alkup/2017/20170585",
  },
  khElvytys: {
    title: "Käypä hoito: Elvytys",
    meta: "ABCDE, PPE, defibrillointi ja elvytyksen periaatteet",
    url: "https://www.kaypahoito.fi/hoi17010",
  },
  khAvh: {
    title: "Käypä hoito: Aivoinfarkti ja TIA",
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
      "Oleta henkea uhkaava peruselintoiminnon häiriö. Tee cABCDE heti, jaa roolit ja pyydä lisäresurssi matalalla kynnyksellä.",
    time: "Aika kriittinen: toimi minuuttitasolla.",
    source:
      "A-D vaste tulee tehtäväkooditaulukosta ja alueellinen tavoittamistavoite palvelutasopäätöksestä. Alla olevat tavoiteajat ovat oppaan kliinisia ajallisia tavoitteita.",
  },
  B: {
    title: "B – kiireellinen",
    tone: "amber",
    summary:
      "Tila voi huonontua nopeasti. Tee peruselintoimintojen arvio ennen pitkiä taustakysymyksiä ja päätä kuljetuslinja ajoissa.",
    time: "Nopea tavoittaminen ja varhainen uudelleenarvio.",
    source:
      "Tarkka tavoittamisaika on aluekohtainen. Käytä oppaan ajallisia tavoitteita kohteessa tapahtuvan toiminnan rytmittämiseen.",
  },
  C: {
    title: "C – nopea arvio",
    tone: "blue",
    summary:
      "Peruselintoiminnot vaikuttavat vakaammilta, mutta tee ABCDE kokonaan ja etsi hiljaiset riskit: ikä, antikoagulaatio, infektio, yksinasuminen.",
    time: "Ei saa muuttua odotteluksi, jos löydös muuttuu.",
    source:
      "C-luokan vaste ja tavoittaminen vahvistetaan oman hyvinvointialueen palvelutasopäätöksestä.",
  },
  D: {
    title: "D – ei kiireellinen",
    tone: "green",
    summary:
      "Rauhallinen vaste ei poista arviointivelvollisuutta. Varmista päätöskyky, kotiin jäämisen turvallisuus ja selkeä jatko.",
    time: "Aikaa on enemmän, mutta piilevä riski voi nostaa luokan.",
    source:
      "D-luokan vaste on aluekohtainen. Jos peruselintoiminto tai riskilöydös häiriintyy, nosta kiireellisyys.",
  },
};

const taskCodes = [
  // Ensihoito (7-alkuiset) ja poliisijohtoiset (0-alkuiset)
  ["700", "Peruselintoiminnan häiriö: eloton", "A, B", "arrest", "Vasteeseen liitetään automaattisesti lääkäri- ja pelastusyksikkö."],
  ["701", "Peruselintoiminnan häiriö: elvytys", "A", "arrest"],
  ["702", "Peruselintoiminnan häiriö: tajuttomuus", "A, B", "unconscious"],
  ["703", "Peruselintoiminnan häiriö: hengitysvaikeus", "A, B, C", "dyspnea"],
  ["704", "Peruselintoiminnan häiriö: rintakipu", "A, B, C", "chestPain"],
  ["705", "Peruselintoiminnan häiriö: rytmihäiriö", "A, B, C", "arrhythmia"],
  ["706", "Peruselintoiminnan häiriö: aivoverenkiertohäiriö", "B, C", "stroke"],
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
  ["753", "Onnettomuus: sähköisku", "A, B, C", "thermalElectrical"],
  ["754", "Onnettomuus: palovamma", "A, B, C", "thermalElectrical"],
  ["755", "Onnettomuus: ylilämpö", "A, B, C", "thermalElectrical"],
  ["756", "Onnettomuus: paleltuminen tai alilämpö", "A, B, C", "hypothermia"],
  ["761", "Verenvuoto: suusta", "A, B, C", "bleeding"],
  ["762", "Verenvuoto: gynekologinen tai urologinen", "A, B, C, D", "bleeding"],
  ["763", "Verenvuoto: korva tai nenä", "B, C, D", "bleeding"],
  ["764", "Verenvuoto: säärihaava tai muu", "B, C, D", "bleeding"],
  ["770", "Epäselvä sairauskohtaus", "B", "acuteIllness"],
  ["771", "Sokeritasapainon häiriö", "A, B, C", "hypoglycemia"],
  ["772", "Kouristelu", "A, B, C", "seizure"],
  ["773", "Yliherkkyysreaktio", "A, B, C", "allergy"],
  ["774", "Muu sairastuminen, yleistilan lasku", "C, D", "generalDecline"],
  ["775", "Oksentelu, ripuli, virtsavaiva", "C, D", "abdominal"],
  ["781", "Vatsakipu", "A, B, C, D", "abdominal"],
  ["782", "Pää- tai niskasärky", "A, B, C, D", "headachePain"],
  ["783", "Selkä- tai lonkkakipu", "B, C, D", "headachePain"],
  ["784", "Raajakipu", "C, D", "headachePain"],
  ["785", "Mielenterveysongelma", "C, D", "mentalHealth"],
  ["786", "Vartalokipu", "B, C, D", "headachePain"],
  ["790", "Hälytys puhelun aikana", "B", "transport", "Riskialtis koodi: muuttuu usein elottomuustehtäväksi (A700)."],
  ["791", "Synnytys", "A, B, C, D", "birth"],
  ["792", "Varautuminen ensihoitotehtävään, varallaolo", "C", "transport"],
  ["793", "Hoitolaitossiirto", "A, B, C, D", "transport"],
  ["794", "Muu sairaankuljetustehtävä, aikatilaustehtävä", "D", "transport"],
  ["796", "Monipotilastilanne, suuronnettomuus", "A, B", "trauma"],
  ["031", "Pahoinpitely: ampuminen", "A, B", "trauma"],
  ["032", "Pahoinpitely: puukotus", "A, B, C", "trauma"],
  ["033", "Pahoinpitely: potkiminen tai hakkaaminen", "A, B, C", "trauma"],
  ["034", "Pahoinpitely: tekotapa epäselvä", "B", "trauma"],
  // Pelastusjohtoiset: liikenne (2-) ja onnettomuus tai vaarallinen tilanne (4-).
  // Koon määritelmät hätäkeskuksen tehtäväkoodiluettelosta (ensihoito-online.fi).
  ["200", "Tieliikenne: muu tai onnettomuuden uhka", "B, C", "trauma"],
  ["201", "Tieliikenne: peltikolari tai suistuminen", "C, D", "trauma", "Peltikolari tai suistuminen."],
  ["202", "Tieliikenne: pieni", "B, C", "trauma", "Lievästi loukkaantuneita."],
  ["203", "Tieliikenne: keskisuuri", "A, B", "trauma", "Loukkaantuneita, haittaa liikenteelle."],
  ["204", "Tieliikenne: suuri", "A, B", "trauma", "Vakavasti loukkaantuneita, estää liikenteen."],
  ["205", "Tieliikenne: eläin osallisena", "D", "trauma", "Ei henkilövahinkoja."],
  ["206", "Tieliikenne maan alla: pieni", "B, C", "trauma", "Lievästi loukkaantuneita."],
  ["207", "Tieliikenne maan alla: keskisuuri", "A, B", "trauma", "Loukkaantuneita, haittaa liikenteelle."],
  ["208", "Tieliikenne maan alla: suuri", "A, B", "trauma", "Vakavasti loukkaantuneita, estää liikenteen."],
  ["210", "Raideliikenne: muu", "B, C", "trauma"],
  ["211", "Raideliikenne: peltikolari", "C, D", "trauma", "Peltikolari."],
  ["212", "Raideliikenne: pieni", "B, C", "trauma", "Lievästi loukkaantuneita."],
  ["213", "Raideliikenne: keskisuuri", "A, B", "trauma", "Loukkaantuneita, haittaa liikenteelle."],
  ["214", "Raideliikenne: suuri", "A, B", "trauma", "Vakavasti loukkaantuneita, estää liikenteen."],
  ["215", "Raideliikenne: eläin osallisena", "D", "trauma", "Ei henkilövahinkoja."],
  ["216", "Raideliikenne maan alla: pieni", "B, C", "trauma", "Lievästi loukkaantuneita."],
  ["217", "Raideliikenne maan alla: keskisuuri", "A, B", "trauma", "Loukkaantuneita, haittaa liikenteelle."],
  ["218", "Raideliikenne maan alla: suuri", "A, B", "trauma", "Vakavasti loukkaantuneita, estää liikenteen."],
  ["220", "Vesiliikenne: muu", "B, C", "drowning"],
  ["221", "Vesiliikenne: pieni", "B, C", "drowning", "Pienvene, ei hukkumisvaaraa."],
  ["222", "Vesiliikenne: keskisuuri", "A, B", "drowning", "Loukkaantuneita, hukkumisvaara."],
  ["223", "Vesiliikenne: suuri", "A, B", "drowning", "Matkustaja-alus tai rahtilaiva, myös ympäristövaara."],
  ["231", "Ilmaliikenne onnettomuus: pieni", "B, C", "trauma"],
  ["232", "Ilmaliikenne onnettomuus: keskisuuri", "A, B", "trauma"],
  ["233", "Ilmaliikenne onnettomuus: suuri", "A, B", "trauma"],
  ["234", "Ilmaliikenne vaara: pieni", "B, C", "trauma"],
  ["235", "Ilmaliikenne vaara: keskisuuri", "B, C", "trauma"],
  ["236", "Ilmaliikenne vaara: suuri", "B, C", "trauma"],
  ["271", "Maastoliikenneonnettomuus", "A, B, C", "trauma"],
  ["401", "Rakennuspalo: pieni", "tilannekohtainen", "toxicExposure", "Pieni rajattu palo tai tarkistustehtävä."],
  ["402", "Rakennuspalo: keskisuuri", "tilannekohtainen", "toxicExposure", "Huoneisto tai asuinrakennus."],
  ["403", "Rakennuspalo: suuri", "tilannekohtainen", "toxicExposure", "Laajeneva palo tai suuri rakennus."],
  ["404", "Rakennuspalo maan alla: pieni", "tilannekohtainen", "toxicExposure", "Pieni rajattu palo."],
  ["405", "Rakennuspalo maan alla: keskisuuri", "tilannekohtainen", "toxicExposure", "Huoneisto tai vastaava."],
  ["406", "Rakennuspalo maan alla: suuri", "tilannekohtainen", "toxicExposure", "Laajeneva palo."],
  ["411", "Liikennevälinepalo: pieni", "tilannekohtainen", "thermalElectrical", "Mopo, henkilö- tai pakettiauto, vene."],
  ["412", "Liikennevälinepalo: keskisuuri", "tilannekohtainen", "thermalElectrical", "Kuorma-auto tai bussi."],
  ["413", "Liikennevälinepalo: suuri", "tilannekohtainen", "thermalElectrical", "Säiliöauto, juna tai laiva."],
  ["414", "Liikennevälinepalo maan alla: pieni", "tilannekohtainen", "thermalElectrical", "Henkilöauto tai vastaava."],
  ["415", "Liikennevälinepalo maan alla: keskisuuri", "tilannekohtainen", "thermalElectrical", "Kuorma-auto tai bussi."],
  ["416", "Liikennevälinepalo maan alla: suuri", "tilannekohtainen", "thermalElectrical", "Säiliöauto tai juna."],
  ["420", "Savuhavainto tai tarkastustehtävä", "tilannekohtainen", "toxicExposure", "Koodi tarkentuu kohteessa."],
  ["421", "Maastopalo: pieni", "tilannekohtainen", "toxicExposure", "Noin 2 aaria tai vähemmän."],
  ["422", "Maastopalo: keskisuuri", "tilannekohtainen", "toxicExposure", "Yli 2 aaria."],
  ["423", "Maastopalo: suuri", "tilannekohtainen", "toxicExposure", "Laaja alue tai uhkaava palo."],
  ["424", "Turvetuotantoaluepalo: pieni", "tilannekohtainen", "toxicExposure"],
  ["425", "Turvetuotantoaluepalo: keskisuuri", "tilannekohtainen", "toxicExposure"],
  ["426", "Turvetuotantoaluepalo: suuri", "tilannekohtainen", "toxicExposure"],
  ["431", "Tulipalo muu: pieni", "tilannekohtainen", "toxicExposure", "Pieni rajattu palo, esim. roskalaatikko."],
  ["432", "Tulipalo muu: keskisuuri", "tilannekohtainen", "toxicExposure", "Suurehko tai laajeneva palo."],
  ["433", "Tulipalo muu: suuri", "tilannekohtainen", "toxicExposure", "Suuri tai laajeneva palo, esim. öljyvarasto."],
  ["434", "Tulipalo muu maan alla: pieni", "tilannekohtainen", "toxicExposure"],
  ["435", "Tulipalo muu maan alla: keskisuuri", "tilannekohtainen", "toxicExposure"],
  ["436", "Tulipalo muu maan alla: suuri", "tilannekohtainen", "toxicExposure"],
  ["441", "Räjähdys tai sortuma: pieni", "tilannekohtainen", "trauma", "Ulkona tai vastaavaa, vähäiset vauriot."],
  ["442", "Räjähdys tai sortuma: keskisuuri", "tilannekohtainen", "trauma", "Omakotitalossa, vauriot vähäistä suuremmat."],
  ["443", "Räjähdys tai sortuma: suuri", "tilannekohtainen", "trauma", "Kerros- tai liikerakennuksessa, vauriot suuret."],
  ["444", "Räjähdys- tai sortumavaara", "tilannekohtainen", "trauma"],
  ["451", "Vaarallinen aine: pieni", "tilannekohtainen", "toxicExposure", "Vaaratilanne tai rajattu vuoto."],
  ["452", "Vaarallinen aine: keskisuuri", "tilannekohtainen", "toxicExposure", "Suurehko tai laajeneva vuoto."],
  ["453", "Vaarallinen aine: suuri", "tilannekohtainen", "toxicExposure", "Suuri tai nopeasti laajeneva vuoto."],
  ["455", "Vaarallinen aine: vaara", "tilannekohtainen", "toxicExposure"],
  ["456", "Ydinvoimalaitos: varautumistilanne", "tilannekohtainen", "toxicExposure"],
  ["457", "Ydinvoimalaitos: laitoshätätilanne", "tilannekohtainen", "toxicExposure"],
  ["458", "Ydinvoimalaitos: yleishätätilanne", "tilannekohtainen", "toxicExposure"],
  ["461", "Vahingontorjunta: pieni", "tilannekohtainen", "trauma", "Kaatunut puu tai vesivahinko."],
  ["462", "Vahingontorjunta: keskisuuri", "tilannekohtainen", "trauma", "Suurehko myrskyvaurio."],
  ["463", "Vahingontorjunta: suuri", "tilannekohtainen", "trauma", "Merkittäviä omaisuusvahinkoja."],
  ["471", "Öljy- tai ympäristövahinko maalla: pieni", "tilannekohtainen", "toxicExposure", "Vaaratilanne tai rajattu vuoto."],
  ["472", "Öljy- tai ympäristövahinko maalla: keskisuuri", "tilannekohtainen", "toxicExposure", "Suurehko tai laajeneva vuoto."],
  ["473", "Öljy- tai ympäristövahinko maalla: suuri", "tilannekohtainen", "toxicExposure", "Suuri tai nopeasti laajeneva vuoto."],
  ["474", "Öljy- tai ympäristövahinko vesistössä: pieni", "tilannekohtainen", "toxicExposure", "Rajattu vuoto."],
  ["475", "Öljy- tai ympäristövahinko vesistössä: keskisuuri", "tilannekohtainen", "toxicExposure", "Suurehko tai laajeneva vuoto."],
  ["476", "Öljy- tai ympäristövahinko vesistössä: suuri", "tilannekohtainen", "toxicExposure", "Suuri tai nopeasti laajeneva vuoto."],
  ["477", "Öljy- tai ympäristövahinko: vaara", "tilannekohtainen", "toxicExposure"],
  ["480", "Ihmisen pelastaminen: muu", "tilannekohtainen", "trauma"],
  ["481", "Ihmisen pelastaminen: etsintä", "tilannekohtainen", "trauma"],
  ["482", "Ihmisen pelastaminen: avunanto", "tilannekohtainen", "trauma"],
  ["483", "Ihmisen pelastaminen vedestä", "tilannekohtainen", "drowning"],
  ["484", "Ihmisen pelastaminen: pintapelastus", "tilannekohtainen", "drowning"],
  ["485", "Ihmisen pelastaminen maastosta", "tilannekohtainen", "trauma"],
  ["486", "Ihmisen pelastaminen puristuksista", "tilannekohtainen", "trauma"],
  ["487", "Ihmisen pelastaminen ylhäältä tai alhaalta", "tilannekohtainen", "trauma"],
  ["490", "Onnettomuustilanne maan päällä", "tilannekohtainen", "trauma", "Epäselvä tilanne, koodi tarkentuu."],
  ["492", "Onnettomuus maan alla: keskisuuri", "tilannekohtainen", "toxicExposure"],
  ["493", "Onnettomuus maan alla: suuri", "tilannekohtainen", "toxicExposure"],
];

// Kaikki tehtäväkoodit on lueteltu nyt suoraan taskCodes-taulukossa (lähde: EH-Info / Ensihoito-opas).
const rangeCodes = [];

const codeByValue = new Map(
  taskCodes.map(([code, title, response, profile, detail]) => [code, { code, title, response, profile, detail }]),
);

const codeCatalog = [
  ...taskCodes.map(([code, title, response, profile, detail]) => ({ code, title, response, profile, detail })),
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
  headline: "Aloita aina turvallisuudesta ja cABCDE:sta. Koodi auttaa suuntaamaan ajattelua, mutta löydös ratkaisee.",
  first: [
    "Turvallisuus, potilasmäärä, työpari, poistumisreitti ja lisävoiman tarve.",
    "cABCDE ennen diagnoosia: vuoto, ilmatie, hengitys, verenkierto, tajunta, paljastus ja lämpö.",
    "Aika-ankkurit: oireen alku, viimeksi normaali, hälytys, kohtaaminen, hoidot ja muutos.",
    "Päätös: kohteessa hoito, kuljetus, kohde, ennakkoilmoitus ja konsultaatio.",
  ],
  ask: [
    "Mikä muuttui tänään ja mihin aikaan?",
    "Mitä potilas, läheinen tai silminnäkijä huomasi ensimmäisenä?",
    "Perussairaudet, lääkitys, allergiat, antikoagulaatio, päihteet ja hoidonrajaukset.",
    "Mikä on potilaan normaali toimintakyky, tajunta ja avuntarve?",
  ],
  assess: [
    "RR, pulssi, SpO2, hengitystaajuus, lämpö, glukoosi, kipu ja GCS/AVPU.",
    "12-kytkentäinen EKG herkästi rintaoireessa, hengitysvaikeudessa, pyörtymisessä ja yleistilan laskussa.",
    "Katso trendi: onko potilas paranemassa, samana vai huononemassa.",
  ],
  actions: [
    "Tue peruselintoimintoja ja hoida löydös, ei pelkkää hälytyskoodia.",
    "Tee vain ne kohdehoidot, jotka parantavat kuljetuskuntoa tai estävät välittömän vaaran.",
    "Konsultoi, jos kuljettamatta jättäminen, kohdevalinta, hoitolinja tai kiireellisyys mietityttää.",
  ],
  transport: [
    "Raportoi ISBAR: tilanne, tausta, arvio, suositus ja selkeä kysymys vastaanottajalle.",
    "Kerro aikatiedot ja trendit, ei vain yksittäisiä mittausarvoja.",
    "Varmista potilaan omaisuus, avaimet, koti ja jatko-ohjeet, jos ei kuljeteta.",
  ],
  risks: [
    "Hengitystie uhattuna, hengitystyö kasvaa, SpO2 laskee tai tajunta huononee.",
    "Sokki, uusi neurologinen puutos, kouristelu, sepsisepäily, antikoagulaatio + trauma.",
    "Potilas jää yksin ilman toimintakykyä tai ymmärrystä hakea apua uudelleen.",
  ],
  targets: [{ label: "Ensiarvio", value: "0-5 min", source: "Ensihoito-opas: useat kiireelliset artikkelit" }],
  sourceKeys: ["guidePdf", "cleanMd", "finlex"],
};

const profiles = {
  arrest: {
    id: "arrest",
    label: "Eloton / elvytys",
    visual: "arrest",
    aliases: ["eloton", "elvytys", "sydänpysähdys", "sydänpysähdys", "cpr", "pea", "vf", "vt"],
    headline: "Tunnista elottomuus, aloita laadukas PPE ja defibrilloi rytmin mukaan. Tauot ratkaisevat.",
    first: [
      "Totea reagoimattomuus ja epänormaali hengitys nopeasti, aloita PPE.",
      "Defibrillaattori kiinni heti, roolit selkeiksi ja painelutauot minimiin.",
      "Hengitystie, ventilaatio, EtCO2 jos käytössä ja palautuvat syyt.",
      "ROSC:n jälkeen ABCDE, 12-kytkentäinen EKG, verenpaine, hapetus ja kohdesairaala.",
    ],
    ask: [
      "Nähty vai ei nähty elottomuus, viimeksi elossa/normaalina ja maallikkoelvytyksen alku.",
      "Alkuoireet: rintakipu, hengenahdistus, päänsarky, kouristus, trauma, hukkuminen tai myrkytys.",
      "DNAR, hoitotahto, terminaalivaihe, vaikea perussairaus ja löytyvät dokumentit.",
    ],
    assess: [
      "Rytmi, painelun laatu, tauot, EtCO2-trendi ja defibrillaation vaste.",
      "Hypoksia, hypovolemia, hypo/hyperkalemia, hypotermia, tromboosi, tamponaatio, tensio ja toksinen syy.",
      "ROSC-potilaalla sokki, hengitysvajaus, uusi rytmihäiriö ja tajunnan taso.",
    ],
    actions: [
      "Pidä painelurytmi ja roolinvaihto sovitusti noin 2 min jaksoissa.",
      "Anna lääkehoito ja ilmatien hallinta vain alueohjeen ja roolijaon mukaisesti.",
      "Ennakoi kuljetus elvyttäen vain, jos siitä on hoitoketjussa todellinen hyöty.",
    ],
    transport: [
      "ROSC: ennakkoilmoitus, syyepäily, alku- ja loppurytmi, no-flow/low-flow ja annetut hoidot.",
      "Jos elvytys jatkuu, varmista painelun jatkuvuus, laitteiden kiinnitys ja turvallinen siirto.",
      "Jos lopetetaan kohteessa, kirjaa ajat, perusteet, konsultaatio ja omaisten kohtaaminen.",
    ],
    risks: [
      "Painelutauot venyvät tai ventilaatio vie huomion painelulta.",
      "Hypotermia, hukuksiin joutuminen, raskaus, trauma ja myrkytys muuttavat tavallista polkua.",
      "ROSC romahtaa heti siirrossa, jos verenkierto ja hengitys jäävät tukematta.",
    ],
    targets: [
      { label: "PPE ja defibrillaattori", value: "heti", source: "PDF s. 52-54, Aikuisen ja lapsen elvytys" },
      { label: "Rytminmukainen sykli", value: "noin 2 min", source: "PDF s. 52-54; Käypä hoito: Elvytys" },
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
      "Glukoosi, GCS/AVPU, pupillit, lämpö, EKG ja trauma-arvio.",
      "Etsi hypoksia, hypoglykemia, intoksikaatio, kouristus, AVH, sepsis ja pään vamma.",
      "Seuraa trendia jatkuvasti kuljetuksen ja siirtojen aikana.",
    ],
    ask: [
      "Viimeksi normaali, löytymisasento, tapahtuman todistajat ja mahdollinen kaatuminen.",
      "Diabetes, epilepsia, päihteet, uudet lääkkeet, infektio, päänsarky ja antikoagulaatio.",
      "Kouristiko, oksensiko, oliko rintakipua, hengenahdistusta tai neurologista puutosta ennen tajuttomuutta?",
    ],
    assess: [
      "Kuorsaava hengitys, aspiraatio, hengitystaajuus, syanoosi ja hengityksen riittävyys.",
      "Puolierot, katseen deviaatio, pupillit, niskajäykkyys, iho ja neulanjäljet.",
      "Hiilimonoksidi- tai ympäristöaltistus, jos useampi oireilee.",
    ],
    actions: [
      "Korjaa ilmeinen hengitystie-, hapetus- tai glukoosiongelma heti.",
      "Vältä rauhoittumista, vaikka potilas hetkellisesti heräisi.",
      "Konsultoi herkästi, jos tajunta ei palaudu tai syy jää epäselväksi.",
    ],
    transport: [
      "Kuljeta, jos syy on epäselvä, tajunta ei palaudu normaaliksi tai mukana on trauma/riskilääke.",
      "Raportoi GCS-trendi, glukoosi, hengitys, löytymisolosuhteet ja todistajan kertomus.",
      "Varmista hengitystien hallinta ennen ahtaita siirtoja.",
    ],
    risks: [
      "Aspiraatio, hiljainen hengitysvajaus tai opiaattimyrkytys.",
      "Antikoagulaatio + pään isku, vaikka ulkoiset vammat puuttuvat.",
      "Hypoglykemia, AVH tai sepsis tulkitaan päihteeksi.",
    ],
    targets: [
      { label: "Peruselintoimintojen turva", value: "0-5 min", source: "PDF s. 70-72, Tajunnanhäiriö" },
      { label: "Välitön hoito ja syyn haku", value: "6-15 min", source: "PDF s. 70-72" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 70-72" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  dyspnea: {
    id: "dyspnea",
    label: "Hengitysvaikeus",
    visual: "breathing",
    aliases: ["hengitys", "hengenahdistus", "hengitysvaikeus", "dyspnea", "astma", "copd", "keuhkopöhö", "keuhkopöhö"],
    headline: "Arvioi hengitystyö, ei pelkkää happisaturaatiota. Uupuminen on vaarallinen löydös.",
    first: [
      "Istuva asento, hapetus, hengitystaajuus, puhekyky ja apuhengityslihakset.",
      "Kuuntele hengitysäänet ja etsi hiljainen rintakehä, rahina, vinkuna tai toispuoleisuus.",
      "EKG ja verenkierto mukaan, jos rintaoire, sokki, rytmihäiriö tai sydänperäinen epäily.",
      "Erota astma/COPD, keuhkopöhö, anafylaksia, infektio, embolia ja pneumothorax.",
    ],
    ask: [
      "Alku äkillisesti vai hitaasti, aiemmat kohtaukset ja kotilääkkeiden vaste.",
      "Rintakipu, kuume, yskös, allergia, aspiraatio, immobilisaatio, syöpä, raskaus tai leikkaus.",
      "Oma happihoito, COPD/astma, sydänsairaus, diureetit ja hoidonrajaukset.",
    ],
    assess: [
      "Puhekyky, asento, hengitystaajuus, SpO2, EtCO2 jos käytössä ja tajunnan taso.",
      "Iho, turvotus, kaulalaskimot, urtikaria, kielen/kasvojen turvotus ja keuhkoäänet.",
      "Hengityksen trendi hoidon aikana: helpottaako työ vai vain mittari?",
    ],
    actions: [
      "Aloita syynmukainen hoito alueohjeen mukaan ja arvioi vaste nopeasti.",
      "Valmistaudu ventiloinnin tukemiseen, jos potilas väsyy tai tajunta laskee.",
      "Konsultoi, jos CPAP/PEEP, intubaatio tai kohdevalinta mietityttää.",
    ],
    transport: [
      "Kuljeta istuen, jos mahdollista, ja varaa tila ventiloinnin tukemiseen.",
      "Raportoi hengitystaajuus, työ, hapen tarve, EKG, keuhkoäänet ja hoitovaste.",
      "Ennakkoilmoitus, jos korkea hapen tarve, CPAP, sokki, anafylaksia tai paheneva trendi.",
    ],
    risks: [
      "Hiljainen rintakehä, laskeva tajunta, CO2-nousu tai uupuminen.",
      "Hengitysvaikeus onkin STEMI, embolia, sepsis tai anafylaksia.",
      "Happi peittää huonon ventiloinnin.",
    ],
    targets: [
      { label: "Ensiarvio ja hätätoimet", value: "0-5 min", source: "PDF s. 69, 75-78, Hengitysvaikeus" },
      { label: "Välitön hoito", value: "6-15 min", source: "PDF s. 69, 75-78" },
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
      "Arvioi puhe, yskä, hengitysilma, syanoosi ja tajunta.",
      "Toimi vierasesine- tai kuristumistilanteessa viipymättä alueohjeen mukaan.",
      "Valmistaudu hengitystien vaikeutumiseen, aspiraatioon ja elvytykseen.",
      "Hae taustalta trauma, anafylaksia, palovamma, vierasesine tai neurologinen syy.",
    ],
    ask: [
      "Mitä tapahtui juuri ennen oiretta: ruokailu, leikki, oksennus, riita, ripustautuminen?",
      "Kuinka kauan hapenpuute kesti ja oliko tajuttomuutta tai kouristelua?",
      "Pään, kaulan tai rintakehän vammat ja päihde-/itsetuhoepäily.",
    ],
    assess: [
      "Ilmavirta, stridor, kuolaaminen, äänen muutos, palovamma kasvoissa ja hengitystaajuus.",
      "Kaulan vammat, petekkiat, neurologia ja tajunnan taso.",
      "Jälkeinen hengitysvajaus tai keuhko-oire voi kehittyä viiveellä.",
    ],
    actions: [
      "Poista ilmeinen este vain, jos se näkyy ja on turvallisesti poistettavissa.",
      "Tue hengitystä ja hapetusta, valmistaudu vaikeaan ilmatiehen.",
      "Pyydä lisäapua varhain, jos ilmatie ei pysy auki.",
    ],
    transport: [
      "Kuljeta herkästi, jos tajuttomuutta, hengitysoire, kuristuminen, lapsi tai vierasesineen epäily.",
      "Raportoi hapenpuutteen arvioitu kesto ja toimenpiteet.",
      "Pidä välineet käsillä koko kuljetuksen ajan.",
    ],
    risks: [
      "Osittainen este muuttuu täydelliseksi.",
      "Kuristuminen voi aiheuttaa viiveisen turvotuksen tai neurologisen oireen.",
      "Lapsen hengitystie heikkenee nopeasti.",
    ],
    targets: [
      { label: "Hengitystie ja alkutoimet", value: "heti", source: "PDF s. 73-74, Vierasesine hengitysteissä" },
      { label: "Välitön hoito", value: "0-5 min", source: "PDF s. 73-74" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 73-74" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  arrhythmia: {
    id: "arrhythmia",
    label: "Rytmihäiriö",
    visual: "arrhythmia",
    aliases: ["rytmihäiriö", "rytmi", "tykytys", "takykardia", "bradykardia", "eteisvärinä", "flimmeri", "flutteri", "svt", "kammiotakykardia", "fa"],
    headline: "Epävakaus ratkaisee, ei rytmin nimi. Käy SHIT-kriteerit läpi ennen kuin mietit diagnoosia.",
    first: [
      "ABCDE, syke, verenpaine, tajunta ja ihon lämpö.",
      "12-kytkentäinen EKG ja monitori heti, defibrillaattori potilaan viereen.",
      "Arvioi SHIT: sokki, hengenahdistus, iskemia, tajunnan häiriö.",
      "Suoniyhteys ja elvytysvalmius jo ennen hoitopäätöstä.",
    ],
    ask: [
      "Milloin tykytys alkoi ja onko kestänyt yli vai alle 48 tuntia?",
      "Aiemmat rytmihäiriöt, rytminsiirrot, tahdistin ja WPW-oireyhtymä.",
      "Beetasalpaaja, antikoagulaatio, digoksiini, päihteet ja viimeisin ateria.",
      "Liittyykö rintakipu, pyörtyminen, hengenahdistus tai yleistilan lasku?",
    ],
    assess: [
      "Kapea vai leveä QRS, säännöllinen vai epäsäännöllinen, taajuus.",
      "Epäsäännöllinen ilman F-aaltoja sopii eteisvärinään, F-aallot lepatukseen.",
      "Kapea, säännöllinen ja ilman P-aaltoja 120-200 sopii SVT:hen.",
      "Iäkkään sydänpotilaan leveäkompleksinen takykardia on lähes aina kammioperäinen.",
    ],
    actions: [
      "Epävakaa eli SHIT-positiivinen hoidetaan sähköllä: synkronoitu kardioversio alueohjeen mukaan.",
      "Synkronointi iskee R-piikkiin, koska T-aaltoon osuminen voi laukaista kammiovärinän.",
      "Vakaassa kapeakompleksisessa kokeile ensin modifioitua Valsalvaa, sitten adenosiini ohjeen mukaan.",
      "Eteisvärinässä syketavoite on alle 110, tavallisesti beetasalpaajalla.",
    ],
    transport: [
      "Ennakkoilmoitus, jos potilas on epävakaa, rytmi kääntyi tai tarvitaan rytminsiirtoa.",
      "Ota EKG-nauhat mukaan: alkurytmi, hoidon aikainen ja lopputilanne.",
      "Rytminsiirtoa varten potilaan tulee olla noin 6 tuntia syömättä.",
    ],
    risks: [
      "WPW ja eteisvärinä yhdessä: syke voi ylittää 250 ja tavanomainen hoito on vaarallinen.",
      "Totaaliblokissa atropiini ei tehoa, koska sinussolmukkeesta ei johdu impulsseja.",
      "Yli 48 tuntia jatkunut eteisvärinä nostaa aivoinfarktin riskiä rytminsiirrossa.",
      "Nopea rytmi vähentää sepelvaltimovirtausta ja voi itsessään aiheuttaa iskemian.",
    ],
    targets: [
      { label: "EKG ja rytmidiagnoosi", value: "noin 10 min", source: "Ensihoito-online: rytmihäiriö" },
      { label: "Epävakaan hoitopäätös", value: "viiveettä", source: "Ensihoito-online: SHIT-kriteerit" },
      { label: "Uudelleenarvio hoidon jälkeen", value: "5-10 min", source: "Ensihoito-opas" },
    ],
    sourceKeys: ["ensihoitoOnline", "guidePdf"],
  },
  chestPain: {
    id: "chestPain",
    label: "Rintakipu / sydänperäinen oire",
    visual: "cardiac",
    aliases: ["rintakipu", "rinta", "stemi", "acs", "sydän", "sydän", "infarkti", "iskemia"],
    headline: "EKG aikaisin ja uudelleen. Normaali alku-EKG ei yksin tee oireesta vaaratonta.",
    first: [
      "ABCDE, kipu, verenkierto, rytmi ja sokin merkit.",
      "12-kytkentäinen EKG varhain, uusi EKG jos oire jatkuu tai muuttuu.",
      "Tunnista STEMI/ACS-polku, mutta muista aortta, embolia ja pneumothorax.",
      "Arvioi kivun vaste ja verenpaine ennen siirtoja.",
    ],
    ask: [
      "OPQRST: alku, provosointi, laatu, säteily, voimakkuus, kesto ja muutos.",
      "Hengenahdistus, pahoinvointi, hikisyys, pyörtyminen, neurologia, selkä- tai vatsakipu.",
      "Aiempi sepelvaltimotauti, pallolaajennus, lääkitys, antikoagulaatio ja erektiolääkkeet.",
    ],
    assess: [
      "ST-muutokset, rytmihäiriö, hypotensio, keuhkokongestio ja kivun trendi.",
      "Epätyypillinen oire iäkkäällä, naisella ja diabeetikolla.",
      "Paine-ero, repivä kipu tai neurologia nostaa aorttaepäilyä.",
    ],
    actions: [
      "Toimi alueen rintakipu- ja STEMI-ohjeen mukaan.",
      "Konsultoi, jos EKG, oire, verenpaine tai lääkitys tekee hoitolinjasta epäselvän.",
      "Pidä kuljetusviive lyhyenä, jos reperfuusiopolku aktivoituu.",
    ],
    transport: [
      "Ennakkoilmoitus, jos STEMI/ACS-epäily, epävakaa rytmi, sokki tai jatkuva kova kipu.",
      "Raportoi oireen alku, EKG-ajat ja -löydökset, hoitovaste ja riskitekijät.",
      "Uusi EKG ennen perille tuloa, jos oire elää.",
    ],
    risks: [
      "Aorttaepäilyssä vaarallinen hoitolinja ilman konsultaatiota.",
      "Normaali EKG rauhoittaa liikaa.",
      "Oire on hengenahdistus, heikotus tai pahoinvointi ilman selvää kipua.",
    ],
    targets: [
      { label: "EKG ja työdiagnoosi", value: "noin 10 min", source: "PDF s. 60-62, Rintakipu" },
      { label: "Välitön hoito", value: "5-15 min", source: "PDF s. 60-62" },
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
      "Selvitä heti viimeksi normaali ja oireen tarkka alku.",
      "FAST/neurologinen status, glukoosi, verenpaine, rytmi ja 12-kytkentäinen EKG.",
      "Noudata alueen AVH-ohjetta kohdesairaalasta ja ennakkoilmoituksesta.",
      "Erota hypoglykemia, kouristus, migreeni, intoksikaatio ja trauma.",
    ],
    ask: [
      "Milloin potilas oli viimeksi täysin oma itsensä?",
      "Mitä tuli ensin: puhe, kasvot, raajavoima, näkö, tasapaino, päänsarky tai tajunta?",
      "Antikoagulantit, aiempi AVH/TIA, epilepsia, diabetes, trauma ja lähtotason toimintakyky.",
    ],
    assess: [
      "Puolierot, afasia, dysartria, neglect, katse, ataksia, näkökenttä ja nielun toiminta.",
      "Takaverenkierron oireet: huimaus, kaksoiskuvat, oksentelu, ataksia.",
      "Tajunnan lasku, kova päänsarky tai oksentelu voi viitata vuotoon.",
    ],
    actions: [
      "Korjaa hypoglykemia ja varmista hapetus, mutta vältä turhaa kohdeviivettä.",
      "Tee ennakkoilmoitus ajoissa, jos AVH-polku on mahdollinen.",
      "Pidä ajat kirjattuna: LKW, oirehavainto, hälytys, kohtaaminen, lähtö.",
    ],
    transport: [
      "Kuljeta alueellisen AVH-polun mukaiseen kohteeseen.",
      "Raportoi LKW, oireet, löydökset, glukoosi, antikoagulaatio, toimintakyky ja puhelinnumero silminnäkijälle.",
      "Oireen ohittuminen ei yksin poista kiirettä, jos TIA sopii kuvaan.",
    ],
    risks: [
      "Hypoglykemia näyttää AVH:lta.",
      "Takaverenkierron oireet ja lievät puhe-/näköoireet jäävät tunnistamatta.",
      "Antikoagulaatio + pään isku tai päänsarky nostaa vuotoriskia.",
    ],
    targets: [
      { label: "Ensiarvio ja glukoosi", value: "0-5 min", source: "PDF s. 8-10, Aivoverenkiertohäiriö" },
      { label: "Hätäkuljetuksen aloitus", value: "alle 20 min", source: "PDF s. 8-10" },
      { label: "Liuotusikkuna", value: "aika ratkaisee", source: "PDF s. 10; Käypä hoito: Aivoinfarkti ja TIA" },
    ],
    sourceKeys: ["guidePdf", "cleanMd", "khAvh"],
  },
  seizure: {
    id: "seizure",
    label: "Kouristelu",
    visual: "abcde",
    aliases: ["kouristus", "kouristelu", "epilepsia", "status", "eclampsia", "eklampsia"],
    headline: "Suojaa potilas, kellota kohtaus ja varmista hengitys. Pitkittyvä tai toistuva kohtaus on statusriski.",
    first: [
      "Suojaa potilas, arvioi hengitys, hapetus ja kellota kohtaus.",
      "Glukoosi, lämpö, trauma-arvio ja tajunnan palautumisen seuranta.",
      "Toistuva tai pitkittyvä kohtaus: toimi alueohjeen mukaan nopeasti.",
      "Etsi syy: epilepsia, hypoglykemia, infektio, myrkytys, vieroitus, raskaus, trauma tai AVH.",
    ],
    ask: [
      "Kohtauksen kesto, kohtausten määrä, palautuiko välissä ja onko tämä tyypillistä potilaalle?",
      "Lääkkeiden otto, alkoholi/päihteet, kuume, päänsarky, raskaus, diabetes ja trauma.",
      "Silminnäkijän kuvaus: alku, katse, puolierot, purema, inkontinenssi ja hengityskatkos.",
    ],
    assess: [
      "Postiktaalinen vaihe, puolierot, aspiraatio, vammat, lämpö ja niskajäykkyys.",
      "Hengitysvajaus kohtauksen, lääkityksen tai aspiraation jälkeen.",
      "Ensimmäinen kohtaus aikuisella vaatii syyn aktiivisen etsinnän.",
    ],
    actions: [
      "Hoida hengitys- tai verenkiertohäiriö heti.",
      "Aloita kohtauslääkitys alueohjeen mukaan, jos kohtaus pitkittyy tai uusiutuu.",
      "Raskaana kouristelu = eklampsiaepäily, konsultoi ja kuljeta synnytyssairaalaan.",
    ],
    transport: [
      "Kuljeta, jos ensimmäinen kohtaus, pitkittynyt/toistuva kohtaus, trauma, raskaus, infektio tai tajunta ei palaudu.",
      "Raportoi kesto, kohtausmäärä, glukoosi, lääkkeet, lämpö ja neurologinen jälkitila.",
      "Varmista aspiraatioriski ja hengitystie siirroissa.",
    ],
    risks: [
      "Status epilepticus, hypoglykemia tai intoksikaatio jää hoitamatta.",
      "Pään vamma tai AVH selittää kohtauksen.",
      "Raskauskomplikaatio tunnistetaan myöhään.",
    ],
    targets: [
      { label: "Lääkehoidon aloitus", value: "5 min", source: "PDF s. 11-13, Kouristelu" },
      { label: "Välitön hoito", value: "6-15 min", source: "PDF s. 11-13" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 11-13" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  generalDecline: {
    id: "generalDecline",
    label: "Akuutti yleistilan lasku / sepsisepäily",
    visual: "sepsis",
    aliases: ["yleistila", "heikotus", "sepsis", "infektio", "kuume", "sekavuus", "shokki", "sokki"],
    headline: "Yleistilan lasku on vaarallinen roskakori. Etsi sepsis, sokki, hypoksia, hypoglykemia, rytmihäiriö ja AVH.",
    first: [
      "ABCDE, glukoosi, lämpö, EKG ja hengitystaajuus.",
      "Sepsisepäilyssä tunnista sokki, sekavuus, korkea hengitystaajuus ja matala verenpaine.",
      "Kysy lähtotaso: onko tämä potilaalle uutta?",
      "Aloita tukihoidot ja kuljetuspäätös varhain, jos peruselintoiminto häiriintyy.",
    ],
    ask: [
      "Mikä muuttui ja milloin? Kuume, vilunväristys, kipu, virtsa, yskä, iho, vatsaoireet?",
      "Uudet lääkkeet, infektiot, leikkaukset, immunosuppressio, diabetes ja asuminen yksin.",
      "Normaali toimintakyky, muistisairaus, kaatumiset ja nesteytys.",
    ],
    assess: [
      "qSOFA-henkisesti: hengitystaajuus, tajunta ja systolinen paine.",
      "Iho, kapillaarit, virtsamäärän muutos, niskajäykkyys, petekkiat ja kipupesake.",
      "Yksittäinen normaali lämpö ei sulje vakavaa infektiota pois.",
    ],
    actions: [
      "Tue hapetusta ja verenkiertoa alueohjeen mukaan.",
      "Konsultoi ja ennakoi, jos septinen sokki, meningokokkiepäily tai nopeasti huononeva tila.",
      "Älä jätä kotiin ilman vahvaa perustetta ja turvaverkkoa.",
    ],
    transport: [
      "Kuljeta vaikea sepsis, sokki, sekavuus tai toimintakyvyn äkillinen lasku.",
      "Raportoi infektiopesake, vitaalitrendi, nesteytys, lääkkeet ja lähtotaso.",
      "Ennakkoilmoitus, jos sokki, korkea hapentarve tai tajunnan muutos.",
    ],
    risks: [
      "Sepsis näyttää 'vain yleistilan laskulta'.",
      "Iäkäs tai immunosuppressoitu ei nosta kuumetta.",
      "Kotiin jääminen ilman seurantaa tai omaista.",
    ],
    targets: [
      { label: "Yleistilan tilanarvio", value: "0-5 min", source: "PDF s. 30-31, Sepsisepäily" },
      { label: "Vaikea sepsis / sokki työdiagnoosiksi", value: "6-10 min", source: "PDF s. 30-31" },
      { label: "Tukihoidot ja kuljetus", value: "5-25 min", source: "PDF s. 30-31" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  intoxication: {
    id: "intoxication",
    label: "Myrkytys / yliannos",
    visual: "safety",
    aliases: ["myrkytys", "intoks", "intoksikaatio", "yliannos", "lääke", "lääke", "alkoholi", "huume", "opioidi"],
    headline: "ABCDE ensin. Aine, aika ja määrä ratkaisevat, mutta hengityslama tappaa nopeimmin.",
    first: [
      "Työturvallisuus, eritteet, neulat, kaasut ja muut altistuneet.",
      "ABCDE, glukoosi, lämpö, EKG ja hengitystaajuus.",
      "Selvitä aine, määrä, aika, yhteiskäyttö ja tahallisuus.",
      "Ota pakkaukset, reseptit ja todistajan tiedot mukaan.",
    ],
    ask: [
      "Mitä on otettu, paljonko, milloin ja kenen lääkkeitä?",
      "Oliko tarkoitus vahingoittaa itseä tai muita?",
      "Oksentelu, kouristus, tajuttomuus, alkoholi, huumeet, pitkävaikutteiset valmisteet ja perussairaudet.",
    ],
    assess: [
      "Hengityslama, pupillit, QT/QRS, rytmi, hypotensio, hypertermia, hypoglykemia ja trauma.",
      "Sekamyrkytys on oletus, jos tarina on epäselvä.",
      "Potilaan vointi voi huonontua pitkällä viiveellä.",
    ],
    actions: [
      "Tue hengitystä ja verenkiertoa ennen pitkiä selvittelyjä.",
      "Käytä vasta-aineet ja lääkehoito vain alueohjeen ja konsultaation mukaan.",
      "Itsetuhoepäilyssä tee turvallinen jatkoarvio, vaikka vitaalit korjaantuvat.",
    ],
    transport: [
      "Kuljeta vitaalioireiset, tahalliset, epäselvät, pitkävaikutteiset tai ilman luotettavaa seurantaa olevat.",
      "Raportoi aine, aika, määrä, löydökset, EKG ja tehdyt hoidot.",
      "Huolehdi omasta turvallisuudesta myös kuljetuksessa.",
    ],
    risks: [
      "Hengityslama, rytmihäiriö, kouristus tai hypertermia.",
      "Potilas vaikuttaa ensin hyvältä mutta imeytyminen jatkuu.",
      "Itsetuhoinen potilas jää yksin.",
    ],
    targets: [
      { label: "Vakavuuden arvio", value: "0-5 min", source: "PDF s. 14-16, Myrkytys" },
      { label: "Välitön hoito", value: "6-15 min", source: "PDF s. 14-16" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 14-16" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  trauma: {
    id: "trauma",
    label: "Vamma / onnettomuus",
    visual: "trauma",
    aliases: ["trauma", "vamma", "kolari", "liikenne", "putoaminen", "kaatuminen", "haava", "puukotus", "ampuminen", "räjähdys", "räjähdys"],
    headline: "cABCDE: massiivivuoto ensin. Vakavasti vammautunut tarvitsee oikeaan hoitopaikkaan, ei pitkää kohdehoitoa.",
    first: [
      "Oma turvallisuus, potilasmäärä, mekanismi ja lisävoima.",
      "Massiivinen ulkoinen vuoto heti hallintaan, sitten ilmatie ja hengitys.",
      "Tunnista paineilmarinta, sokki, aivovamma, lantio/vatsa/rintakehä ja hypotermia.",
      "Aloita hätäkuljetus varhain, hoito jatkuu matkalla.",
    ],
    ask: [
      "Mekanismi: nopeus, korkeus, turvalaitteet, puristuksissa olo, ase, putoamiskorkeus ja tajuttomuus.",
      "Kipu, hengenahdistus, puutuminen, antikoagulaatio, päihteet ja raskaus.",
      "Oliko useita potilaita, vaara-aineita, paloa tai räjähdystä?",
    ],
    assess: [
      "Vuoto, hengityksen epäsymmetria, rintakehä, vatsa, lantio, neurologia, iho ja lämpö.",
      "Aivovamma: GCS, pupillit, puolierot, oksentelu, kouristus ja pään vamma.",
      "Iäkkäällä pieni mekanismi voi olla suuri vamma.",
    ],
    actions: [
      "Vuodon tyrehdytys, hengityksen tuki, rintakehän hätätoimet ja hypotermian esto alueohjeella.",
      "Kipuhoito vasteen mukaan, mutta älä viivasta kuljetusta.",
      "Oikea hoitopaikka ja ennakkoilmoitus varhain.",
    ],
    transport: [
      "Hätäkuljetus, jos epävakaus, korkeaenerginen mekanismi, lävistävä vamma, sokki tai aivovammaepäily.",
      "Raportoi mekanismi, löydökset, GCS, vuoto, annetut hoidot ja immobilisaatio.",
      "Pidä potilas lämpimänä ja tutki systemaattisesti uudelleen matkalla.",
    ],
    risks: [
      "Sisäinen vuoto normaalien alkuarvojen takana.",
      "Paineilmarinta, lantion vuoto, antikoagulaatio + pään isku.",
      "Kohteeseen jäädään tekemään liian paljon.",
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
    aliases: ["hukkuminen", "hukkunut", "vedestä", "vedestä", "hypotermia", "uimari"],
    headline: "Hengitystie, alkupuhallukset ja hypotermia-ajattelu. Hukkunut voi olla elvytettävä ja kuljetettava elvyttäen.",
    first: [
      "Oma turvallisuus vedessä ja rannalla.",
      "Avaa hengitystie, aloita hengityksen tuki ja PPE, jos eloton.",
      "Arvioi hypotermia, vammat, aspiraatio ja hukuksissa olo aika.",
      "Hapetus ja lampösuoja heti, märät vaatteet pois kun se on turvallista.",
    ],
    ask: [
      "Kauanko veden alla, oliko nähty tapahtuma ja milloin viimeksi hengitti normaalisti?",
      "Veden lämpö, sukellus, alkoholi, sairauskohtaus, trauma ja elvytys ennen yksikköä.",
      "Oireet pelastuksen jälkeen: yskä, hengenahdistus, väsymys, sekavuus.",
    ],
    assess: [
      "Hengitys, SpO2, lämpö, tajunta, rytmi, trauma ja keuhkoäänet.",
      "Hypotermiassa sykkeen ja hengityksen arvio vie tavallista kauemmin.",
      "Keuhko-oire voi pahentua viiveellä.",
    ],
    actions: [
      "Tue hengitystä ja hapetusta, aloita elvytys heti kun mahdollista.",
      "Hoida hypotermiaa varovaisella käsittelyllä ja lämpösuojalla.",
      "Konsultoi, jos elvyttäen kuljetus tai kohdevalinta mietityttää.",
    ],
    transport: [
      "Kuljeta oireiset ja kaikki elvytetyt/hypotermiset.",
      "Raportoi veden alla olo, veden lämpö, elvytyksen alku, rytmit, lämpö ja hengitysoire.",
      "Ennakkoilmoitus, jos elvytys, hypotermia, korkea hapentarve tai tajunnan muutos.",
    ],
    risks: [
      "Hypoksia on ensisijainen kuolinsyy, ei pelkkä kylmyys.",
      "Hypoterminen potilas käsitellään liian rajusti.",
      "Oireetonkin voi muuttua oireiseksi viiveellä.",
    ],
    targets: [
      { label: "Hätätoimet", value: "0-5 min", source: "PDF s. 10-12, Hukkunut" },
      { label: "Välitön ensihoito", value: "6-15 min", source: "PDF s. 10-12" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 10-12" },
    ],
    sourceKeys: ["guidePdf", "cleanMd", "khElvytys"],
  },
  allergy: {
    id: "allergy",
    label: "Yliherkkyys / anafylaksia",
    visual: "breathing",
    aliases: ["allergia", "anafylaksia", "yliherkkyys", "urtikaria", "turvotus", "ampia", "pähkinä"],
    headline: "Anafylaksia on hengitystie- ja verenkiertoriski. Iho-oire voi puuttua.",
    first: [
      "ABCDE, altistus pois ja arvioi hengitystie, hengitys ja verenkierto.",
      "Etsi kielen/kasvojen turvotus, stridor, vinkuna, hypotensio ja tajunnan muutos.",
      "Toimi alueen anafylaksiaohjeen mukaan viipymättä.",
      "Seuraa uusiutumista ja vastetta.",
    ],
    ask: [
      "Altiste, aika altistuksesta, aiempi anafylaksia ja oma adrenaliini-injektori.",
      "Kurkun kiristys, äänen muutos, nielemisvaikeus, hengenahdistus, huimaus, vatsaoire.",
      "Astma, beetasalpaaja, ACE-estäjä, raskaus ja muut riskit.",
    ],
    assess: [
      "Hengitystie, iho, verenpaine, pulssi, SpO2, hengitystaajuus ja tajunta.",
      "Pelkkä ihottuma vs systeeminen reaktio.",
      "Oireiden uusiutuminen hoidon jälkeen.",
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
      "Oire uusiutuu alkuvasteen jälkeen.",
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
    label: "Sokeritasapainon häiriö",
    visual: "glucose",
    aliases: ["hypoglykemia", "hyperglykemia", "diabetes", "sokeri", "glukoosi", "dka", "ketoasidoosi"],
    headline: "Glukoosi on nopea testi tajunnan, kouristelun, heikkouden ja AVH-epäilyn yhteydessä.",
    first: [
      "Mittaa glukoosi varhain tajunnan muutoksessa, kouristelussa, AVH-epäilyssä ja yleistilan laskussa.",
      "Arvioi hengitys, verenkierto, kuivuma, lämpö ja infektion merkit.",
      "Hypoglykemia korjataan alueohjeella ja vaste varmistetaan.",
      "Selvitä miksi sokeri romahti tai nousi.",
    ],
    ask: [
      "Insuliini/tabletit, viimeisin ateria, liikunta, alkoholi, oksentelu ja infektio.",
      "Oireen alku, tajuttomuus/kouristus, aiemmat samanlaiset tilanteet ja omaseuranta.",
      "Pumppu/sensori, munuaisten vajaatoiminta, raskaustilanne ja yksinasuminen.",
    ],
    assess: [
      "Glukoosin lisäksi tajunta, hengitystaajuus, kuivuma, ketoasidoosin viitteet ja EKG tarvittaessa.",
      "Korjautuuko oire glukoosin mukana vai jääkö neurologia?",
      "Uusiutumisriski pitkävaikutteisen insuliinin tai tablettien takia.",
    ],
    actions: [
      "Korjaa hypoglykemia alueohjeella ja anna syötävää vain, jos nieleminen on turvallista.",
      "Hyperglykemia/DKA-epäilyssä tukihoito ja kuljetus, ei viivytystä.",
      "Konsultoi kuljettamatta jättämisestä, jos syy tai turvallinen seuranta ei ole selvä.",
    ],
    transport: [
      "Kuljeta, jos tajunta ei normalisoidu, uusiutumisriski, pitkävaikutteinen lääke, lapsi, raskaus tai DKA-epäily.",
      "Raportoi glukoosit, hoito, vaste, lääkkeet, ateria ja miksi tilanne tuli.",
      "Anna selkeä jatko ja seuranta vain, jos kuljetus ei ole tarpeen.",
    ],
    risks: [
      "AVH-oire jää hypoglykemian jälkeenkin.",
      "Sokeri laskee uudelleen kuljettamatta jättäessä.",
      "Ketoasidoosi näyttää vatsataudilta.",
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
    aliases: ["verenvuoto", "vuoto", "nenäverenvuoto", "gynekologinen", "urologinen", "gi-vuoto", "verioksennus", "melena"],
    headline: "Arvioi vuodon määrä vaikutuksesta peruselintoimintoihin, ei pelkästä näkyvästä verestä.",
    first: [
      "ABCDE, vuodon määrä, sokin merkit ja antikoagulaatio.",
      "Paina tai tyrehdytä ulkoinen vuoto, suojaa hengitystie suuverenvuodossa.",
      "GI-/gynekologisessa vuodossa tunnista sokki ja nopea kuljetustarve.",
      "Avaa suoniyhteys ja tukihoito alueohjeen mukaan, jos sokki tai uhka.",
    ],
    ask: [
      "Milloin vuoto alkoi, kuinka paljon, jatkuuko ja onko pyörtymistä tai heikotusta?",
      "Antikoagulantit, ASA/NSAID, maksasairaus, raskaus, synnytys, leikkaukset ja trauma.",
      "Veri oksennuksessa, ulosteessa, virtsassa, emättimessä tai suussa.",
    ],
    assess: [
      "RR, pulssi, iho, kapillaarit, tajunta, hengitystaajuus ja vuodon jatkuvuus.",
      "Sokki voi tulla jo 500-1000 ml äkillisesta vuodosta.",
      "Nenä-/korvavuodossa pään vamma ja antikoagulaatio.",
    ],
    actions: [
      "Tyrehdytä ulkoinen vuoto ja tue verenkiertoa alueohjeella.",
      "Konsultoi, jos antikoagulaatio, sokki, raskaus tai suuri GI-/gynekologinen vuoto.",
      "Älä viivytä kuljetusta jatkuvassa tai sokkisessa vuodossa.",
    ],
    transport: [
      "Kuljeta sokkinen, runsas, jatkuva, antikoaguloitu tai raskauteen liittyvä vuoto.",
      "Raportoi arvioitu määrä, trendi, lääkkeet, painesiteet ja vaste.",
      "Ennakkoilmoitus, jos sokki tai suuri vuoto.",
    ],
    risks: [
      "Vuodon määrä aliarvioidaan.",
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
      "ABCDE, kipu, verenkierto, lämpö, glukoosi ja kuivuma.",
      "Etsi sokki, sepsis, GI-vuoto, AAA, ektopia, DKA ja suolitukos.",
      "Tarkista antikoagulaatio, raskausmahdollisuus ja aiemmat leikkaukset.",
      "Iäkkäällä oire voi olla pieni, riski suuri.",
    ],
    ask: [
      "Kivun alku, sijainti, säteily, luonne, kesto ja muutos.",
      "Kuume, oksentelu, ripuli, veri, virtsa, kuukautiset, raskaus ja syöminen/juominen.",
      "Aiemmat leikkaukset, tyrät, diabetes, immunosuppressio, lääkkeet ja päihteet.",
    ],
    assess: [
      "Vatsan aristus, puolustus, pulssi/RR, iho, sekavuus, kuivuma ja hengitystaajuus.",
      "Selkäkipu + sokki voi olla AAA.",
      "Oksentelu + neurologia tai rintaoire voi olla muuta kuin vatsatauti.",
    ],
    actions: [
      "Tue verenkiertoa ja hapetusta, hoida kipu alueohjeen mukaan.",
      "Konsultoi, jos sokki, raskaus, GI-vuoto, AAA-epäily tai kuljettamatta jättäminen.",
      "Vältä kotiin jättämistä ilman selkeää syytä ja seurantaa.",
    ],
    transport: [
      "Kuljeta, jos kova kipu, peruselintoiminnon häiriö, veri, raskaus, iäkäs riskipotilas tai epäselvä tila.",
      "Raportoi kipukartta, vitaalit, glukoosi, nesteytys, oksennus/ripuli ja lääkkeet.",
      "Ennakkoilmoitus sokissa tai suurissa vuodoissa.",
    ],
    risks: [
      "Sepsis tai sokki peittyy vatsataudin alle.",
      "AAA, ektopia tai DKA jää tunnistamatta.",
      "Kuivunut iäkäs jää kotiin ilman tukea.",
    ],
    targets: [
      { label: "Perusarvio", value: "0-5 min", source: "PDF ja MD: yleistila, sepsis, vatsaoireet" },
      { label: "Riskin ja kuljetuksen päätös", value: "15-30 min", source: "PDF s. 23-31, 38-40" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  headachePain: {
    id: "headachePain",
    label: "Pää-, niska-, selkä- tai raajakipu",
    visual: "pain",
    aliases: ["päänsärky", "päänsärky", "niskasärky", "selkäkipu", "raajakipu", "kipu", "sähköpistos", "halvausoire"],
    headline: "Kipu ei ole aina harmiton. Etsi neurologia, infektio, trauma, iskemia, vuoto ja cauda-oireet.",
    first: [
      "ABCDE, kipuaste, neurologia, lämpö, glukoosi ja tarvittaessa EKG.",
      "Päänsärky: äkillinen pahin, niskajäykkyys, tajunta, neurologia ja antikoagulaatio.",
      "Selkäkipu: raajapuutos, virtsa-/ulosteretentio, kuume, syöpä, trauma ja AAA-oire.",
      "Raajakipu: iskemia, turvotus, infektio, vamma ja kipu suhteessa löydökseen.",
    ],
    ask: [
      "Milloin kipu alkoi, oliko äkillinen, mihin säteilee ja mikä pahentaa?",
      "Trauma, kuume, neurologia, virtsa/uloste, antikoagulaatio, syöpä, raskaus ja infektiot.",
      "Mikä on potilaan normaali liikkuminen ja kipuhistoria?",
    ],
    assess: [
      "Puolierot, tunto, voima, puhe, pupillit, niskajäykkyys ja ihottuma.",
      "Raajan pulssit, lämpö, väri, turvotus, kapillaarit ja kipu passiivisessa liikkeessä.",
      "Kivun vaste hoitoon ja toimintakyky.",
    ],
    actions: [
      "Hoida kipu alueohjeen mukaan, jos peruselintoiminnot sallivat.",
      "Konsultoi punaisissa lipuissa tai jos kuljettamatta jättäminen mietityttää.",
      "Älä anna kipudiagnoosin peittää sokkia, sepsistä tai neurologiaa.",
    ],
    transport: [
      "Kuljeta punaiset liput, uusi neurologia, kuume/niskajäykkyys, trauma, raajan iskemia tai toimintakyvyttömyys.",
      "Raportoi kivun alku, neurologia, punaiset liput, lääkkeet ja vaste.",
      "Selkeä kotihoito vain, jos riskit on suljettu ja seuranta toimii.",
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
      "Mikä aine, missä tilassa, kuinka kauan, paljonko altistuneita ja onko oireisia auttajia?",
      "Savu, palokaasu, suljettu tila, generaattori, kemikaali, pesuaineet tai teollisuusaltistus.",
      "Oireet: päänsärky, pahoinvointi, sekavuus, hengenahdistus, silmä/iho-oire, kouristus.",
    ],
    assess: [
      "Hengitystie, bronkospasmi, palovamma kasvoissa, tajunta, EKG ja SpO2:n rajoitukset häkässä.",
      "Kontaminaatio vaatteissa tai iholla.",
      "Useampi potilas samassa tilassa viittaa ympäristösyyn.",
    ],
    actions: [
      "Odota oikea suojaus ja dekontaminaatio, jos riski jatkuu.",
      "Tue hapetus ja verenkierto, konsultoi myrkytystietoa/alueohjetta.",
      "Ilmoita vastaanottajalle kontaminaatioriski ennen kuljetusta.",
    ],
    transport: [
      "Kuljeta oireiset, merkittävästi altistuneet, häkäepäilyt ja hengitysoireiset.",
      "Raportoi aine, altistusaika, suojautuminen, dekontaminaatio ja kaikki oireiset.",
      "Huolehdi ambulanssin ja henkilöstön puhtaudesta.",
    ],
    risks: [
      "Pelastaja altistuu kohteessa tai ambulanssissa.",
      "SpO2 voi näyttää harhaanjohtavalta häkämyrkytyksessa.",
      "Vastaanotto ei tiedä kontaminaatioriskia.",
    ],
    targets: [
      { label: "Suojautuminen", value: "ennen kontaktia", source: "PDF s. 23-31 ja 43-47, Altistuminen" },
      { label: "Välitön ensihoito", value: "5-15 min", source: "PDF s. 43-47" },
      { label: "Kuljetuskunto", value: "16-30 min", source: "PDF s. 43-47" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  thermalElectrical: {
    id: "thermalElectrical",
    label: "Palovamma / ylilämpö / sähkö",
    visual: "burn",
    aliases: ["palovamma", "sähköisku", "sähköisku", "salama", "ylilämpö", "hypertermia", "lämpöhalvaus", "lämpöhalvaus"],
    headline: "Lopeta altistus, arvioi hengitystie ja jäähdytä tai lämmitä tilanteen mukaan. Palokaasu muuttaa riskin.",
    first: [
      "Oma turvallisuus: virta pois, paloturvallisuus, kemikaalit ja kuuma ympäristö.",
      "ABCDE, hengitystiepalovamman merkit, häkäepaily ja kivun arvio.",
      "Palovammassa jäähdytys ohjeen mukaan ja hypotermian esto.",
      "Ylilämmössä altistus pois ja aktiivinen jäähdytys heti.",
    ],
    ask: [
      "Mitä tapahtui, altistuksen kesto, suljettu tila, savua, sähkön jännite ja tajuttomuus?",
      "Palovamman sijainti, hengitysoire, kasvopalovamma, noki, äänen muutos, kipu.",
      "Perussairaudet, lääkkeet, alkoholi, fyysinen rasitus ja ympäristön lämpö.",
    ],
    assess: [
      "Hengitystie, palovamman pinta-ala/syvyys, ympäri kiertävä vamma, EKG sähköiskussa.",
      "Lämpö, tajunta, kouristelu, rabdomyolyysin riskit ja sokki.",
      "Kipu, nesteytystarve ja kuljetuskohde.",
    ],
    actions: [
      "Lopeta altistus ja tue hengitystie/hapetus.",
      "Jäähdytä ylilämpöinen ja palovamma ohjeistetusti, mutta estä hypotermia.",
      "Konsultoi palovammakeskusta tai lääkäriä vakavissa vammoissa.",
    ],
    transport: [
      "Kuljeta kasvot/hengitystie, laaja tai syvä vamma, sähköisku oireilla, lapsi, iäkäs tai perussairas.",
      "Raportoi altistus, palokaasu, EKG, lämpö, pinta-ala, syvyys ja kipuhoito.",
      "Ennakkoilmoitus hengitystieriskissä tai laajassa palovammassa.",
    ],
    risks: [
      "Hengitystie turpoaa viiveellä.",
      "Sähköisku aiheuttaa rytmihäiriön tai piilevän lihasvaurion.",
      "Jäähdytys aiheuttaa hypotermian laajassa palovammassa.",
    ],
    targets: [
      { label: "Hengitystieriski", value: "1 min", source: "PDF s. 14-15, Laaja palovamma" },
      { label: "Lisähappi / hätätoimet", value: "2 min", source: "PDF s. 14-15" },
      { label: "Ylilämmön jäähdytys", value: "0-5 min", source: "PDF s. 31-32, Ylilämpö" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  hypothermia: {
    id: "hypothermia",
    label: "Alilämpö / paleltuminen",
    visual: "temp",
    aliases: ["alilämpö", "hypotermia", "paleltuminen", "kylmä", "kylmä"],
    headline: "Kylmää potilasta käsitellään rauhallisesti. Elottomuuden arvio ja elvytys poikkeavat tavallisesta.",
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
      "Kuljeta vaikea hypotermia, tajunnan muutos, rytmihäiriö, hukkuminen tai trauma.",
      "Raportoi lämpö, altistusaika, rytmi, elvytys ja lämmitystoimet.",
      "Vältä tarpeetonta potilaan riisumista kylmässä ympäristössä.",
    ],
    risks: [
      "Elintoiminnot todetaan liian nopeasti puuttuviksi.",
      "Käsittely aiheuttaa rytmihäiriön.",
      "Hypoglykemia tai trauma jää kylmyyden alle.",
    ],
    targets: [
      { label: "Elottomuuden tunnistus ja PPE", value: "2 min", source: "PDF s. 33-34, Alilämpö" },
      { label: "Syke ja hengitys syvässä hypotermiassa", value: "1 min arvioon", source: "PDF s. 33-34" },
      { label: "Elvyttäen kuljetus", value: "5 min kuluessa", source: "PDF s. 33-34" },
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
      { label: "Vaarallinen/harhainen potilas", value: "M1-arvioon heti", source: "PDF s. 28-29, Mielenterveyden häiriö" },
      { label: "Myrkytykset/vitaalihäiriöt", value: "hoida välittömästi", source: "PDF s. 28-29" },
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
    label: "Sairauskohtaus / rytmihäiriö",
    visual: "cardiac",
    aliases: ["sairauskohtaus", "rytmihäiriö", "rytmihäiriö", "takykardia", "bradykardia", "pyörtyminen", "synkope"],
    headline: "Sairauskohtaus on laaja koodi. Etsi rytmi, sepsis, hypoglykemia, AVH, rintaoire ja hengitysvajaus.",
    first: [
      "ABCDE, glukoosi, 12-kytkentäinen EKG, lämpö ja neurologia.",
      "Jos rytmihäiriö on epävakaa, toimi alueohjeen mukaan ja konsultoi varhain.",
      "Pyörtymisessä etsi rytmi, vuoto, embolia, hypoglykemia, kouristus ja trauma.",
      "Päätä kuljetus löydösten ja riskien perusteella.",
    ],
    ask: [
      "Mitä tapahtui ennen kohtausta: rasitus, kipu, hengenahdistus, palpitointi, asento, tunne?",
      "Tajuttomuuden kesto, kouristusliikkeet, vammat, rintaoireet ja aiempi rytmihäiriö.",
      "Lääkkeet, tahdistin, sydänsairaus, antikoagulaatio, diabetes ja infektiot.",
    ],
    assess: [
      "Rytmi, syke, verenpaine, sokki, keuhkokongestio, neurologia ja glukoosi.",
      "Leveäkompleksinen takykardia sydänpotilaalla on vaarallinen.",
      "Bradykardia + hypotensio/tajunta/hengenahdistus vaatii nopean suunnitelman.",
    ],
    actions: [
      "Hoida epävakaus ensin, ei EKG:n nimeä.",
      "Kardioversio, tahdistus ja lääkehoito vain alueohjeen ja tarvittavan konsultaation mukaan.",
      "Pidä defibrillaatiovalmius, jos rytmi on epävakaa.",
    ],
    transport: [
      "Kuljeta epävakaat rytmihäiriöt, uusi synkope riskitekijöillä, rintaoire tai löydöksellinen EKG.",
      "Raportoi EKG, oireen alku, tajuttomuus, hoitovaste ja perussairaudet.",
      "Ennakkoilmoitus epävakaassa rytmissä tai toistuvassa pyortymisessä.",
    ],
    risks: [
      "Rytmihäiriö uusiutuu siirrossa.",
      "Pyörtyminen johtuu vuodosta, emboliasta tai sydänsairaudesta.",
      "Vitaalit paranevat hetkeksi, mutta EKG on edelleen vaarallinen.",
    ],
    targets: [
      { label: "Rytmihäiriön työdiagnoosi", value: "noin 10 min", source: "PDF s. 63-66, Rytmihäiriö" },
      { label: "Epävakauden hoito", value: "heti", source: "PDF s. 34-40, toimenpiteet" },
    ],
    sourceKeys: ["guidePdf", "cleanMd"],
  },
  transport: {
    id: "transport",
    label: "Siirto / sairaankuljetus / peruutus",
    visual: "handover",
    aliases: ["siirto", "sairaankuljetus", "varautuminen", "peruutus", "kuljetus", "x-91", "x-51", "x"],
    headline: "Myös siirtotehtävä alkaa peruselintoiminnoista. Varmista hoidon jatkuvuus ja kuljetuksen riskit.",
    first: [
      "Varmista potilaan henkilöllisyys, syy siirtoon, nykytila ja hoidon rajaukset.",
      "ABCDE, monitorointi, lääkitys, happi, infuusiot, laitteet ja kuljetusasento.",
      "Selvitä mitä tehdään, jos tila huononee matkalla.",
      "Peruutuksessa tai X-koodissa varmista, että potilas on arvioitu riittävästi.",
    ],
    ask: [
      "Miksi siirto tehdään nyt ja mihin potilas on menossa?",
      "Mikä on potilaan tavallinen tila ja mikä on muuttunut?",
      "Mitä lääkkeitä, nesteitä, happea, eristyksiä tai laitteita kuljetus vaatii?",
    ],
    assess: [
      "Vitaalit ennen lähtöä ja kuljetuksen aikana, kipu, tajunta, hengitys ja painehaavat.",
      "Laitteiden akut, happi, kanyylit, letkut, dreenit ja dokumentit.",
      "Kuljettamatta jättämisessä päätöskyky ja riskien ymmärrys.",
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
      { label: "Potilasarvio", value: "ennen päätöstä", source: "MD: X-koodit ja kuljetukseen johtamattomat tehtävät" },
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
    subgroups: ["40", "41", "42", "43", "44", "45", "46", "47", "48", "49"],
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
  "20": { label: "Tieliikenneonnettomuus", note: "Tieliikenneonnettomuus, myös maan alla. Pieni = lievästi loukkaantuneita, keskisuuri = loukkaantuneita ja haittaa liikenteelle, suuri = vakavasti loukkaantuneita ja liikenne estyy." },
  "21": { label: "Raideliikenneonnettomuus", note: "Raideliikenneonnettomuus, myös maan alla." },
  "22": { label: "Vesiliikenneonnettomuus", note: "Vesiliikenneonnettomuus. Pieni = pienvene ilman hukkumisvaaraa, suuri = matkustaja-alus tai rahtilaiva." },
  "23": { label: "Ilmaliikenneonnettomuus", note: "Ilmaliikenneonnettomuus tai -vaara." },
  "27": { label: "Maastoliikenne", note: "Maastoliikenneonnettomuus." },
  "40": { label: "Rakennuspalo", note: "Rakennuspalo, myös maan alla. Koko: pieni = rajattu palo, keskisuuri = huoneisto, suuri = laajeneva tai suuri rakennus." },
  "41": { label: "Liikennevälinepalo", note: "Liikennevälinepalo. Koko: pieni = henkilöauto tai vene, keskisuuri = kuorma-auto tai bussi, suuri = säiliöauto, juna tai laiva." },
  "42": { label: "Maastopalo", note: "Maasto- ja turvetuotantoaluepalo sekä savuhavainto. Pieni = noin 2 aaria tai vähemmän." },
  "43": { label: "Muu tulipalo", note: "Muu tulipalo, myös maan alla." },
  "44": { label: "Räjähdys tai sortuma", note: "Räjähdys, sortuma tai niiden vaara. Koko kertoo vaurioiden laajuuden." },
  "45": { label: "Vaarallinen aine", note: "Vaarallisen aineen onnettomuus ja ydinvoimalaitostilanteet. Koko kertoo vuodon laajuuden." },
  "46": { label: "Vahingontorjunta", note: "Myrskyvauriot, kaatuneet puut ja vesivahingot." },
  "47": { label: "Öljy- tai ympäristövahinko", note: "Öljy- ja ympäristövahinko maalla tai vesistössä." },
  "48": { label: "Ihmisen pelastaminen", note: "Ihmisen pelastaminen vedestä, puristuksista tai korkealta/alhaalta." },
  "49": { label: "Onnettomuustilanne: muu", note: "Epäselvä onnettomuustilanne maan päällä tai maan alla. Koodi tarkentuu kohteessa." },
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
      ["c", "Massiivivuoto", "tyrehdytä heti"],
      ["A", "Ilmatie", "ääni, eritteet, aspiraatio"],
      ["B", "Hengitys", "taajuus, työ, SpO2"],
      ["C", "Verenkierto", "pulssi, RR, iho"],
      ["D", "Tajunta", "GCS, glukoosi"],
      ["E", "Paljastus", "lämpö, löydökset"],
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
      ["5", "Väsyy", "tajunta, CO2"],
    ],
  },
  airway: {
    type: "flow",
    title: "Ilmatieuhka",
    items: [
      ["1", "Puhuuko?", "ilma liikkuu"],
      ["2", "Yskiikö?", "tehokas vai heikko"],
      ["3", "Turvotus", "ääni, kieli, stridor"],
      ["4", "Este", "näkyykö turvallisesti"],
      ["5", "Valmius", "BVM, imu, apu"],
    ],
  },
  arrhythmia: {
    type: "flow",
    title: "Epävakaa rytmihäiriö: SHIT",
    items: [
      ["S", "Sokki", "systolinen alle 90"],
      ["H", "Hengenahdistus", "työ ja SpO2"],
      ["I", "Iskemia", "rintakipu, ST-muutos"],
      ["T", "Tajunta", "sekavuus tai tajuttomuus"],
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
      ["4", "Lämpö", "myös matala"],
      ["5", "Pesake", "kipu/iho/virtsa"],
    ],
  },
  trauma: {
    type: "flow",
    title: "Trauman cABCDE",
    items: [
      ["c", "Vuoto", "1 min"],
      ["A", "Ilmatie", "ranka"],
      ["B", "Rintakehä", "tensio"],
      ["C", "Sokki", "lantio/vatsa"],
      ["E", "Lämpö", "suojaa"],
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
      ["T", "Lämpö", "hypotermia"],
    ],
  },
  glucose: {
    type: "timeline",
    title: "Sokerihäiriön tarkistus",
    items: [
      ["1", "Glukoosi", "mittaa"],
      ["2", "Tajunta", "GCS/AVPU"],
      ["3", "Syy", "lääke/ateria"],
      ["4", "Vaste", "uusi mittaus"],
      ["5", "Jatko", "uusiutumisriski"],
    ],
  },
  bleeding: {
    type: "flow",
    title: "Vuotopotilaan sokkiajattelu",
    items: [
      ["1", "Näkyvä", "paina/tyrehdytä"],
      ["2", "Piilevä", "GI/gyn/urologinen"],
      ["3", "C", "pulssi/RR/iho"],
      ["4", "Lääke", "antikoagulaatio"],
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
      ["I", "Iskemia", "raaja/sydän"],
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
    .replace(/^Peruselintoiminnan h[aä]iri[oö]:\s*/i, "")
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
    dom.codeInfo.textContent = "Ei tarkkaa tehtäväkoodia tunnistettu. Käytän oirepohjaista muistilistaa.";
    setList(dom.codeList, [
      "Voit hakea koodilla, kuten 703 tai 706.",
      "Voit hakea myös sanalla, kuten AVH, rintakipu, myrkytys tai synnytys.",
    ]);
    return;
  }

  const allowed = task.response
    .split(",")
    .map((item) => item.trim())
    .filter((item) => /^[ABCD]$/.test(item));
  const mismatch = allowed.length > 0 && !allowed.includes(priorityKey);
  dom.codeInfo.textContent = `${task.code} – ${task.title}. Lähteen vaste: ${task.response}.`;
  if (task.detail) dom.codeInfo.textContent += ` ${task.detail}`;
  if (mismatch) {
    dom.codeInfo.classList.add("warning");
    dom.codeInfo.textContent += ` Valittu ${priorityKey} ei ole kooditaulukon tavallinen vaste - tarkista hätäkeskuksen tieto, tilanne ja alueohje.`;
  }

  setList(dom.codeList, [
    "Vaste kertoo tehtäväkooditaulukon kiireellisyysvaihtoehdot, ei yksilöllistä hoitopäätöstä.",
    "Jos löydös on vakavampi kuin koodi, nosta kiireellisyys ja pyydä lisäapua.",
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
    group.textContent = entry.detail || profiles[entry.profile]?.label || entry.title;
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
    return ["Tee nopea ensiarvio ja päätä jo ensimmäisten löydösten perusteella, tarvitaanko A-tason toimintaa."];
  }
  if (priorityKey === "C") {
    return ["Varmista, ettei rauhallisen koodin takana ole piilevää hengitys-, verenkierto- tai neurologista riskia."];
  }
  return ["Arvioi kotiin jäämisen turvallisuus, päätöskyky, tuki ja selkeä jatko ennen tehtävän päätöstä."];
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
    showToast("Offline-välimuisti ei käynnistynyt");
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
