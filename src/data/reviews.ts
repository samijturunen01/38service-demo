/**
 * Genuine Google reviews of 38 Service Oy, quoted word for word (shortened only with "…").
 * Source: the company's Google Business Profile, read 4.12.2026 (docs/CONTENT_SOURCES.md).
 * Names: first name + last-name initial, or the public name as shown on Google.
 * Refresh the quotes, the average and the count before production. Never add review or rating
 * structured data.
 */
export interface Review {
  id: string
  name: string
  stars: 5 | 4
  text: string
}

export const reviews = {
  ari: {
    id: 'ari',
    name: 'Ari R.',
    stars: 5,
    text: 'Kesken reissun pyörään tuli pientä vikaa. Otin yhteyttä kyseiseen huoltoon ja homma pelasi loistavasti. Pyörä samantien työn alle ja 30min jälkeen matka jatkui. Iso suositus!',
  },
  petri: {
    id: 'petri',
    name: 'Petri K.',
    stars: 5,
    text: 'Lähestyin yritystä sähköpostilla ja sain vastauksen alle 15 min ja huoltoajan moottoripyörälle samalle viikolle. Huollon aikana soitettiin ja kysyttiin, että laitetaanko samalla avaamisella löydösten pohjalta muutakin kuntoon. Mukava huomata, että on olemassa huoltoliike, missä asiakasta vielä kohdellaan asiakkaana. Vahva suositus!',
  },
  hanna: {
    id: 'hanna',
    name: 'Hanna',
    stars: 5,
    text: 'Olen käyttänyt moottoripyörääni huollossa useita kertoja, ja kokemus on ollut joka kerta erittäin positiivinen alusta loppuun. Asiakaspalvelu on ystävällistä ja asiantuntevaa, ja minut ollaan pidetty hyvin ajan tasalla huollon etenemisestä. … Erityisesti arvostan rehellistä ja selkeää viestintää sekä sitä, että asiakkaan tarpeet otetaan huomioon. …',
  },
  onni: {
    id: 'onni',
    name: 'Onni M.',
    stars: 5,
    text: 'Loistavaa palvelua! Omasta pyörästä takarengas kului kankaalle kesken reissun. … Illalla lähetettiin sähköpostia firmalle ja melkein saman tien saatiin vastaus, että vaihto onnistuu. Seuraavana päivänä firman pihaan ja koko homma oli noin 30 minuutissa valmis. …',
  },
  antti: {
    id: 'antti',
    name: 'Antti K.',
    stars: 5,
    text: 'Kuopiosta asti käytän BMW:n huollossa kun lähempää ei löydy yhtä ammattitaitoista ja joustavaa laittajaa.',
  },
  jukka: {
    id: 'jukka',
    name: 'Jukka S.',
    stars: 5,
    text: 'Kun moottoripyöräni hajosi lomamatkalla, niin Erno teki pidemmän päivän jotta kun pääsin korjaamolle niin saatiin vianmääritys tehtyä. Varaosien tilaaminen ja korjaus sujui asiantuntevasti. Yhteydenpito toimi hyvin ja asenne oli kaikin puolin reilu.',
  },
  anssi: {
    id: 'anssi',
    name: 'Anssi H.',
    stars: 5,
    text: 'Nopeaa ja hyvää iskarihuoltoa.',
  },
  es: {
    id: 'es',
    name: 'E. S.',
    stars: 5,
    text: 'Moottorikelkan vuokraus sujui hyvin ja haasteista huolimatta palvelu pysyi hyvänä ja joustavana. Otan kelkan joskus toistekin.',
  },
  mikko: {
    id: 'mikko',
    name: 'Mikko R.',
    stars: 5,
    text: 'Suosittelen Ernon 38 Serviceä lämpimästi kaikille moottoripyöräilijöille, jotka arvostavat ystävällistä palvelua, ammattitaitoista työskentelyä ja erinomaista lopputulosta. … Pyörä tuli huollossa todella hyvään kuntoon ja kaikki paikat rasvattuna. …',
  },
} satisfies Record<string, Review>

export type ReviewId = keyof typeof reviews
