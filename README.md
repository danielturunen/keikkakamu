# KeikkaKamu

KeikkaKamu on iPhoneen lisättävä offline-valmis web-sovellus hoitotason ensihoitajan keikkamuistiksi.

Sovellus tukee tehtäväkoodia, A-D-kiireellisyyttä, oirehakua, kuvallisia pikakaavioita, ajallisia tavoitteita ja lähdehuomioita. Se ei tallenna potilastietoja. Se muistaa vain viimeksi valitun koodin ja kiireellisyysluokan samalla laitteella.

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
