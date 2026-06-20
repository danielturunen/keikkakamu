# KeikkaKamu

KeikkaKamu on iPhoneen lisättävä offline-valmis web-sovellus hoitotason ensihoitajan keikkamuistiksi.

**Web-sovellus: https://danielturunen.github.io/keikkakamu/**

Sovellus tukee tehtäväkoodia, A-D-kiireellisyyttä, oirehakua, kuvallisia pikakaavioita, ajallisia tavoitteita ja lähdehuomioita. Se ei tallenna potilastietoja. Se muistaa vain viimeksi valitun koodin ja kiireellisyysluokan samalla laitteella.

## Tehtäväkoodin valinta

Tehtäväkoodi valitaan kahdessa vaiheessa, yhtä selkeästi kuin kiireellisyysluokka:

1. **Tehtäväluokka** ensimmäisen numeron mukaan: 7 Ensihoito, 0 Väkivalta, 2 Liikenne tai 4 Pelastus.
2. **Tarkenne** valitun luokan alta (esim. 70 Peruselinto, 71 Hapenpuute) – tai "Kaikki" koko luokan koodeille.

Tämän jälkeen valitaan valmis koodi listalta. Voit yhä hakea suoraan koodilla (esim. 703) tai oireella (esim. AVH).

## Käyttö

1. Käynnistä paikallinen palvelin tässä kansiossa tai julkaise kansio HTTPS-sivustona.
2. Avaa osoite iPhonen selaimessa.
3. Lisää aloitusnäyttöön jakovalikosta.

PWA-asennus ja offline-välimuisti vaativat HTTPS-osoitteen tai localhost-kehitysympäristön.

## Materiaalipohja

Paikalliset lähteet:

- `source-materials/Ensihoito-opas (9., uudistettu painos).pdf`
- `source-materials/ensihoitomateriaali_siistitty.md`

Älä julkaise `source-materials`-kansiota julkiseen web-osoitteeseen. Sovellus ei tarvitse näitä tiedostoja ajon aikana, vaan niistä on tiivistetty tarvittava muistimateriaali `app.js`-tiedostoon.

Julkiset tukilähteet:

- STM / Finlex 585/2017: https://www.finlex.fi/fi/laki/alkup/2017/20170585
- Käypä hoito, Elvytys: https://www.kaypahoito.fi/hoi17010
- Käypä hoito, Aivoinfarkti ja TIA: https://www.kaypahoito.fi/hoi50051
- MDN, PWA installability: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable

## Lähdehuomio

A-D-vasteet perustuvat materiaalin tehtäväkooditaulukkoon. Tarkka tavoittamistavoite tulee oman hyvinvointialueen ensihoidon palvelutasopäätöksestä. Sovelluksen ajalliset tavoitteet ovat oppaan kliinisiä toiminnan tavoiteaikoja, eivät juridisia vasteaikalupauksia.

Sovellus ei korvaa alueellista hoito-ohjetta, lääkärikonsultaatiota tai tilannejohtoa.
