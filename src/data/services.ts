/**
 * The six workshop services: page copy, FAQ and form preselection. Every statement is based on
 * the company's own website, Google Business Profile or Facebook page (docs/CONTENT_SOURCES.md);
 * general explanations of a service type are worded as such. Pure data – the route registry
 * reads the FAQ for structured data.
 */
import type { ReviewId } from './reviews'

export type ImageKey = keyof typeof import('./images.generated.json')

export interface Faq {
  question: string
  answer: string
  link?: { to: string; label: string }
}

export interface ServiceData {
  /** Route id and URL slug under /palvelut. */
  id: string
  path: string
  /** Name in lists and breadcrumbs. */
  name: string
  /** Timing-tower row: label and the short "gap" column. */
  tower: string
  gap: string
  title: string
  description: string
  h1: string
  lead: string
  teaser: string
  hero: { image: ImageKey; alt: string }
  need: { heading: string; paragraphs: string[] }
  work: { heading: string; style: 'grid' | 'steps'; items: { title: string; text: string }[] }
  includes?: { heading: string; note: string; items: string[] }
  brands?: { heading: string; text: string; items: string[] }
  extraList?: { heading: string; text: string; items: string[] }
  gallery?: { image: ImageKey; alt: string }[]
  sameDay?: boolean
  reviews: ReviewId[]
  faq: Faq[]
  form: { asia: string; laite?: string }
}

const SAME_DAY_MP = 'Mikäli pyöräsi hajoaa yllättäen tai tarvitset pikaista huoltoa, autamme samana päivänä ja parhaamme mukaan.'

export const services: ServiceData[] = [
  {
    id: 'moottoripyorahuolto',
    path: '/palvelut/moottoripyorahuolto',
    name: 'Moottoripyörähuolto',
    tower: 'Moottoripyörät',
    gap: 'Kaikki merkit',
    title: 'Moottoripyörähuolto Joensuu – huolto ja korjaus kaikille merkeille',
    description:
      'Moottoripyörien huollot, korjaukset, vianetsintä ja renkaat Joensuussa kaikille merkeille. Merkkikoulutukset: Yamaha, KTM, Suzuki, Kawasaki ja Honda.',
    h1: 'Moottoripyörän huolto ja korjaus Joensuussa',
    lead: 'Määräaikaishuollot, vianetsintä, korjaukset ja renkaat kaikille pyörämerkeille – yli 20 vuoden kokemuksella ja varikoilta opitulla tarkkuudella.',
    teaser:
      'Määräaikaishuollot, vianetsintä, korjaukset ja renkaat kaikille pyörämerkeille. Merkkikoulutukset Yamahalle, KTM:lle, Suzukille, Kawasakille ja Hondalle.',
    hero: { image: 'mp-nostimilla', alt: 'Moottoripyöriä huoltonostimilla 38 Servicen korjaamolla Joensuussa' },
    need: {
      heading: 'Pyörä kuntoon ennen kautta – tai kesken sen',
      paragraphs: [
        'Huoltoväli täyttyy, kausi lähestyy tai pyörästä alkaa kuulua jotain uutta. Kun tiedät, missä kunnossa pyörä on, voit ajaa huoletta.',
        `${SAME_DAY_MP} Google-arvosteluissa useampi matkalainen kertoo päässeensä jatkamaan reissuaan nopeasti.`,
      ],
    },
    work: {
      heading: 'Mitä teemme moottoripyörille',
      style: 'grid',
      items: [
        { title: 'Määräaikaishuollot', text: 'Huolto pyörän huolto-ohjelman mukaan: öljyt, suodattimet, nesteet, jarrut ja säädöt.' },
        { title: 'Vianetsintä ja korjaukset', text: 'Vikakoodien luku, vianmääritys ja korjaus alkuperäis- tai tarvikeosilla.' },
        { title: 'Renkaat pikahuoltona', text: 'Pikahuoltomme kautta saat renkaat alta alle nopeasti ja vaivattomasti.' },
        { title: 'Jousitus', text: 'Iskunvaimentimien ja etuhaarukan huollot ja muutostyöt ovat erikoisosaamistamme.' },
        { title: 'Kolarikorjaukset', text: 'Vakuutusyhtiöiden vahinkokorjaukset – kustannusarvio suoraan vakuutusyhtiölle.' },
        { title: 'Moottori- ja viritystyöt', text: 'Moottori- ja viritystyöt sekä kilpapyörien rakentaminen sopimuksen mukaan.' },
      ],
    },
    includes: {
      heading: 'Esimerkki: mitä perushuoltoon voi kuulua',
      note: 'Lopullinen sisältö sovitaan pyörän huolto-ohjelman ja tarpeen mukaan.',
      items: [
        'Moottoriöljyn ja öljynsuodattimen vaihto',
        'Jarrujärjestelmän tarkastus: palat, levyt ja nesteet',
        'Nestetasojen tarkastus',
        'Akun kuormitustesti ja latauksen tarkastus',
        'Renkaiden kunto ja ilmanpaineet',
        'Etu- ja takajousituksen tarkastus',
        'Ketjun ja rattaiden tarkastus, säätö ja voitelu – kardaanivedossa öljytaso',
        'Sähkölaitteiden tarkastus: valot ja vilkut',
        'Vikakoodien luku ja huoltovalon nollaus',
        'Koeajo',
        'Laitekohtainen raportti tehdyistä töistä',
      ],
    },
    brands: {
      heading: 'Merkkikoulutukset',
      text: 'Huollamme ja korjaamme kaikki pyörämerkit. Lisäksi meillä on merkkikoulutukset näille merkeille:',
      items: ['Yamaha', 'KTM', 'Suzuki', 'Kawasaki', 'Honda'],
    },
    gallery: [
      { image: 'bmw-r1200gs', alt: 'BMW R 1200 GS huoltonostimella korjaamolla' },
      { image: 'harley-v-rod', alt: 'Harley-Davidson V-Rod korjaamon nostimella' },
      { image: 'honda-vfr', alt: 'Honda VFR huoltonostimella' },
      { image: 'ktm-enduro', alt: 'KTM-enduropyörä korjaamolla' },
    ],
    sameDay: true,
    reviews: ['ari', 'petri', 'antti'],
    faq: [
      {
        question: 'Huollatteko kaikkia moottoripyörämerkkejä?',
        answer: 'Kyllä. Huollamme ja korjaamme kaikki pyörämerkit. Merkkikoulutukset meillä on Yamahalle, KTM:lle, Suzukille, Kawasakille ja Hondalle.',
      },
      {
        question: 'Pyörä hajosi kesken matkan – voitteko auttaa heti?',
        answer: 'Soita numeroon 040 736 8799. Kun pyörä hajoaa yllättäen tai tarvitset pikaista huoltoa, autamme samana päivänä ja parhaamme mukaan.',
      },
      {
        question: 'Paljonko huolto maksaa?',
        answer:
          'Hinta riippuu pyörästä, sen huolto-ohjelmasta ja tarvittavista osista. Kerro merkki, malli ja tarve puhelimessa tai huoltopyynnöllä, niin kerromme hinnasta tarkemmin.',
      },
      {
        question: 'Vaihdatteko myös renkaat?',
        answer:
          'Kyllä. Pikahuoltomme kautta saat renkaat alta alle nopeasti ja vaivattomasti. Yleisimmät koot löytyvät varastosta, ja erikoiskoot saadaan nopealla toimituksella.',
        link: { to: '/palvelut/varaosat-ja-renkaat', label: 'Renkaat ja varaosat' },
      },
      {
        question: 'Hoidatteko kolarikorjauksen vakuutusyhtiön kanssa?',
        answer: 'Kyllä. Teemme yhteistyötä kaikkien vakuutusyhtiöiden kanssa ja lähetämme kustannusarvion suoraan vakuutusyhtiölle.',
        link: { to: '/palvelut/vahinkokorjaukset', label: 'Vahinkokorjaukset' },
      },
    ],
    form: { asia: 'huolto', laite: 'moottoripyora' },
  },
  {
    id: 'moottorikelkkahuolto',
    path: '/palvelut/moottorikelkkahuolto',
    name: 'Moottorikelkkahuolto',
    tower: 'Moottorikelkat',
    gap: 'Diagnostiikka',
    title: 'Moottorikelkan huolto Joensuu – kausihuollot ja korjaukset',
    description:
      'Moottorikelkkojen kausihuollot, vianetsintä ja korjaukset kaikille merkeille Joensuussa. Merkkikoulutukset: Yamaha, BRP (Ski-Doo, Lynx) ja Arctic Cat.',
    h1: 'Moottorikelkan huolto ja korjaus Joensuussa',
    lead: 'Kausihuollot, vianetsintä ja korjaukset kaikille kelkkamerkeille. Käytössämme ovat valmistajien diagnostiikkaohjelmistot, ja merkkikoulutukset meillä on Yamahalle, BRP:lle ja Arctic Catille.',
    teaser: 'Kausihuollot, vianetsintä ja korjaukset kaikille kelkkamerkeille valmistajien diagnostiikkaohjelmistoilla.',
    hero: { image: 'korjaamo-kelkat', alt: 'Arctic Cat -moottorikelkkoja huoltonostimilla 38 Servicen korjaamolla' },
    need: {
      heading: 'Kelkan pitää toimia, kun lunta on',
      paragraphs: [
        'Kelkkakausi on lyhyt, ja jokainen hyvä keli on arvokas. Huolto ennen kautta ja nopea apu kesken talven pitävät kelkan liikkeellä.',
        'Mikäli kelkkasi hajoaa yllättäen tai tarvitset pikaista huoltoa, autamme samana päivänä ja parhaamme mukaan.',
      ],
    },
    work: {
      heading: 'Mitä teemme moottorikelkoille',
      style: 'grid',
      items: [
        { title: 'Kausi- ja perushuollot', text: 'Kelkka käydään läpi valmistajan huolto-ohjelman ja käytön mukaan.' },
        { title: 'Vianetsintä', text: 'Valmistajien diagnostiikkaohjelmistot auttavat löytämään vian nopeasti.' },
        { title: 'Korjaukset', text: 'Korjaukset alkuperäis- ja tarvikeosilla, merkistä riippumatta.' },
        { title: 'Jousitus', text: 'Kelkan iskunvaimentimien huollot ja muutostyöt.' },
        { title: 'Vahinkokorjaukset', text: 'Vakuutusyhtiöiden vahinkokorjaukset CABAS-kustannusarviolla.' },
        { title: 'Kilpakelkat', text: 'Kelkkojen rakentaminen kilpailukäyttöön sopimuksen mukaan.' },
      ],
    },
    brands: {
      heading: 'Merkkikoulutukset',
      text: 'Huollamme ja korjaamme kaikki kelkkamerkit. Merkkikoulutukset meillä on näille merkeille:',
      items: ['Yamaha', 'BRP: Lynx ja Ski-Doo', 'Arctic Cat'],
    },
    gallery: [
      { image: 'kelkka-diagnostiikka', alt: 'Lynx-moottorikelkka ja diagnostiikkatietokone korjaamolla' },
      { image: 'kelkka-purettuna', alt: 'Purettu moottorikelkka korjaamon nostimella' },
    ],
    sameDay: true,
    reviews: [],
    faq: [
      {
        question: 'Mitä kelkkamerkkejä huollatte?',
        answer: 'Kaikkia. Merkkikoulutukset meillä on Yamahalle, BRP:lle (Lynx ja Ski-Doo) ja Arctic Catille.',
      },
      {
        question: 'Kelkka hajosi kesken kauden – kuinka nopeasti saan apua?',
        answer: 'Soita numeroon 040 736 8799. Kun kelkka hajoaa yllättäen tai tarvitset pikaista huoltoa, autamme samana päivänä ja parhaamme mukaan.',
      },
      {
        question: 'Käytättekö alkuperäisosia?',
        answer: 'Käytämme alkuperäis- ja tarvikeosia tarpeen mukaan. Alkuperäiset varaosat saamme kaikkiin merkkeihin.',
      },
      {
        question: 'Vuokraatteko myös moottorikelkkoja?',
        answer: 'Kyllä. 38 Rent vuokraa Lynx-moottorikelkkoja vuorokaudeksi, viikonlopuksi tai viikoksi.',
        link: { to: '/kelkkavuokraus', label: 'Kelkkavuokraus' },
      },
    ],
    form: { asia: 'huolto', laite: 'moottorikelkka' },
  },
  {
    id: 'iskunvaimenninhuolto',
    path: '/palvelut/iskunvaimenninhuolto',
    name: 'Iskunvaimenninhuolto',
    tower: 'Iskunvaimentimet',
    gap: 'Erikoisosaaminen',
    title: 'Iskunvaimentimien huolto ja muutostyöt – Öhlins, Fox, KYB',
    description:
      'Iskunvaimentimien ja etujousitusten huollot ja muutostyöt kaikille merkeille Joensuussa: moottoripyörät, kelkat, ralli- ja kilpa-autot sekä polkupyörät.',
    h1: 'Iskunvaimentimien huolto ja muutostyöt',
    lead: 'Iskunvaimennuksen huollot ja muutostyöt ovat erikoisosaamistamme. Huollamme kaikkien merkkien vaimentimet ja etujousitukset – moottoripyöristä ja kelkoista ralli- ja kilpa-autoihin sekä polkupyöriin.',
    teaser: 'Iskunvaimennuksen huollot ja muutostyöt ovat erikoisosaamistamme. Kaikki merkit, ammattitason Andreani-laitteisto.',
    hero: { image: 'iskunvaimentimet-fox', alt: 'Fox-iskunvaimentimia ja jousia huoltopöydällä korjaamolla' },
    need: {
      heading: 'Kun ajo ei enää tunnu samalta',
      paragraphs: [
        'Vaimenninöljy ja tiivisteet kuluvat käytössä. Muutos tapahtuu niin hitaasti, että sen huomaa usein vasta, kun huollettu jousitus palauttaa pidon ja ajotuntuman.',
        'Huolto on paikallaan myös silloin, kun jousitusta halutaan muuttaa omalle ajotavalle, painolle tai uudelle käyttötarkoitukselle sopivaksi.',
      ],
    },
    work: {
      heading: 'Näin vaimennin huolletaan',
      style: 'steps',
      items: [
        { title: 'Täydellinen purku', text: 'Vaimennin puretaan kokonaan.' },
        { title: 'Pesu', text: 'Osat pestään huolellisesti.' },
        { title: 'Tarkastus', text: 'Jokainen osa tarkastetaan huolellisesti ennen kokoamista.' },
        { title: 'Ammattilaitteisto', text: 'Käytössämme on ammattitason Andreani Group -tyhjiökone.' },
      ],
    },
    brands: {
      heading: 'Uudet vaimentimet',
      text: 'Huollamme kaikkien merkkien vaimentimia. Uusina myymme:',
      items: ['Öhlins', 'KYB Factor', 'Fox'],
    },
    extraList: {
      heading: 'Mihin laitteisiin',
      text: 'Huollamme ja muutamme vaimentimia laajasti eri käyttöön:',
      items: ['Moottoripyörät', 'Moottorikelkat', 'Ralli- ja kilpa-autot', 'Polkupyörät'],
    },
    gallery: [{ image: 'etujousitukset', alt: 'Etuhaarukoita ja takaiskunvaimennin huoltopöydällä' }],
    reviews: ['anssi'],
    faq: [
      {
        question: 'Minkä merkkisiä iskunvaimentimia huollatte?',
        answer: 'Kaikkien merkkien. Uusina myymme Öhlins-, KYB Factor- ja Fox-iskunvaimentimia.',
      },
      {
        question: 'Huollatteko myös auton ja polkupyörän vaimentimia?',
        answer: 'Kyllä. Moottoripyörien ja moottorikelkkojen lisäksi huollamme ralli- ja kilpa-autojen sekä polkupyörien vaimentimia.',
      },
      {
        question: 'Mitä vaimentimen huoltoon kuuluu?',
        answer: 'Vaimennin puretaan kokonaan, osat pestään ja tarkastetaan huolellisesti. Käytössämme on ammattitason Andreani Group -tyhjiökone.',
      },
    ],
    form: { asia: 'iskunvaimennin' },
  },
  {
    id: 'monkijat-ja-vesikulkuneuvot',
    path: '/palvelut/monkijat-ja-vesikulkuneuvot',
    name: 'Mönkijät, perämoottorit ja vesijetit',
    tower: 'Mönkijät ja vesille',
    gap: 'Marine-koulutus',
    title: 'Mönkijän, perämoottorin ja vesijetin huolto Joensuu',
    description:
      'Mönkijöiden, perämoottorien, veneiden ja vesijettien huollot ja korjaukset Joensuussa. Merkkikoulutukset: Yamaha Marine, Evinrude, Can-Am ja Sea-Doo.',
    h1: 'Mönkijöiden, perämoottorien ja vesijettien huolto',
    lead: 'Huollamme ja korjaamme mönkijät, perämoottorit, veneet ja vesijetit merkistä riippumatta – perushuolloista säätöihin ja korjauksiin.',
    teaser: 'Mönkijöiden, perämoottorien, veneiden ja vesijettien huollot ja korjaukset kaikille merkeille.',
    hero: { image: 'monkija-nostimella', alt: 'Mönkijä huoltonostimella 38 Servicen korjaamolla' },
    need: {
      heading: 'Yksi korjaamo kaikille harrastelaitteille',
      paragraphs: [
        'Kun sama korjaamo huoltaa pyörän, kelkan, mönkijän ja veneen moottorin, yksi puhelu riittää.',
        'Teemme perushuollot, säädöt ja korjaukset asiakkaan tarpeiden mukaan.',
      ],
    },
    work: {
      heading: 'Laitteet, joita huollamme',
      style: 'grid',
      items: [
        { title: 'Mönkijät', text: 'Kaikkien merkkien mönkijöiden huollot ja korjaukset. Merkkikoulutus: Can-Am.' },
        { title: 'Perämoottorit ja veneet', text: 'Perämoottorien huollot ja korjaukset kaikille merkeille. Merkkikoulutukset: Yamaha Marine ja Evinrude.' },
        { title: 'Vesijetit', text: 'Vesijettien huollot ja korjaukset. Merkkikoulutukset: Sea-Doo ja Yamaha.' },
      ],
    },
    brands: {
      heading: 'Merkkikoulutukset',
      text: 'Huollamme kaikkia merkkejä. Merkkikoulutukset meillä on näille merkeille:',
      items: ['Yamaha Motor ja Marine', 'Evinrude', 'Can-Am', 'Sea-Doo'],
    },
    gallery: [
      { image: 'peramoottori-vene', alt: 'Perämoottori ja vene korjaamolla' },
      { image: 'vesijetti-moottori', alt: 'Vesijetin moottori huollossa korjaamolla' },
    ],
    reviews: [],
    faq: [
      {
        question: 'Huollatteko kaikkia perämoottorimerkkejä?',
        answer: 'Kyllä, huollamme ja korjaamme kaikkien merkkien perämoottorit. Merkkikoulutukset meillä on Yamaha Marinelle ja Evinrudelle.',
      },
      {
        question: 'Huollatteko mönkijät merkistä riippumatta?',
        answer: 'Kyllä. Huollamme ja korjaamme kaikkien merkkien mönkijät.',
      },
    ],
    form: { asia: 'huolto' },
  },
  {
    id: 'vahinkokorjaukset',
    path: '/palvelut/vahinkokorjaukset',
    name: 'Vahinkokorjaukset',
    tower: 'Vahinkokorjaukset',
    gap: 'CABAS',
    title: 'Vahinkokorjaukset – kolarikorjaus vakuutusyhtiön kautta Joensuussa',
    description:
      'Moottoripyörien ja muiden harrastelaitteiden vahinkokorjaukset kaikkien vakuutusyhtiöiden kanssa. CABAS-kustannusarvio suoraan vakuutusyhtiölle.',
    h1: 'Vahinkokorjaukset vakuutusyhtiön kautta',
    lead: 'Kolari tai kaatuminen? Teemme yhteistyötä kaikkien vakuutusyhtiöiden kanssa ja lähetämme kustannusarvion suoraan vakuutusyhtiölle. Arviot laaditaan CABAS-järjestelmällä.',
    teaser: 'Kolarikorjaukset kaikkien vakuutusyhtiöiden kanssa. CABAS-kustannusarvio suoraan vakuutusyhtiölle.',
    hero: { image: 'mp-halli', alt: 'Moottoripyöriä 38 Servicen korjaamohallissa' },
    need: {
      heading: 'Vahingon jälkeen riittää vahinkoilmoitus',
      paragraphs: [
        'Vahingon jälkeen mielessä on moni asia: kuka korjaa ja mitä vakuutusyhtiö tarvitsee. Sinun tarvitsee tehdä vain vahinkoilmoitus – me hoidamme loput.',
      ],
    },
    work: {
      heading: 'Näin vahinkokorjaus etenee',
      style: 'steps',
      items: [
        { title: 'Vahinkoilmoitus', text: 'Ilmoita vahingosta omaan vakuutusyhtiöösi.' },
        { title: 'Yhteydenotto', text: 'Soita tai lähetä huoltopyyntö, niin sovitaan, milloin laite tuodaan arvioitavaksi.' },
        { title: 'Kustannusarvio', text: 'Laadimme kustannusarvion CABAS-järjestelmällä ja lähetämme sen suoraan vakuutusyhtiölle.' },
        { title: 'Korjaus', text: 'Laite korjataan vakuutusyhtiön hyväksymän arvion mukaan.' },
      ],
    },
    reviews: [],
    faq: [
      { question: 'Minkä vakuutusyhtiöiden kanssa teette yhteistyötä?', answer: 'Kaikkien vakuutusyhtiöiden kanssa.' },
      {
        question: 'Mikä on CABAS?',
        answer: 'CABAS on vakuutusyhtiöiden ja korjaamojen käyttämä järjestelmä, jolla korjauskustannukset arvioidaan yhdenmukaisesti.',
      },
      { question: 'Mitä minun pitää tehdä itse?', answer: 'Tee vahinkoilmoitus vakuutusyhtiöösi ja ota yhteyttä meihin – me hoidamme loput.' },
    ],
    form: { asia: 'vahinkokorjaus' },
  },
  {
    id: 'varaosat-ja-renkaat',
    path: '/palvelut/varaosat-ja-renkaat',
    name: 'Varaosat ja renkaat',
    tower: 'Varaosat ja renkaat',
    gap: 'Varastossa',
    title: 'Moottoripyörän renkaat ja varaosat Joensuu',
    description:
      'Moottoripyörän renkaat Michelinistä Mitasiin, alkuperäisosat kaikkiin merkkeihin ja tarvikeosat luotettavilta toimittajilta. Rengastyöt pikahuoltona Joensuussa.',
    h1: 'Renkaat, varaosat ja tarvikkeet',
    lead: 'Alkuperäisosat kaikkiin merkkeihin ja laaja valikoima tarvikeosia luotettavilta toimittajilta. Yleisimmät rengaskoot löytyvät varastosta, erikoiskoot saadaan nopealla toimituksella.',
    teaser: 'Alkuperäis- ja tarvikeosat sekä renkaat. Yleisimmät rengaskoot varastossa, rengastyöt pikahuoltona.',
    hero: { image: 'renkaat-varasto', alt: 'Moottoripyörän renkaita pinoissa 38 Servicen varastossa' },
    need: {
      heading: 'Rengas loppui kesken reissun?',
      paragraphs: [
        'Pikahuoltomme kautta saat renkaat alta alle nopeasti ja vaivattomasti. Yleisimmät koot löytyvät varastosta, ja erikoiskoot saadaan nopealla toimituksella.',
      ],
    },
    work: {
      heading: 'Mitä saat meiltä',
      style: 'grid',
      items: [
        { title: 'Renkaat', text: 'Moottoripyörän renkaat johtavilta valmistajilta, asennus pikahuoltona.' },
        { title: 'Alkuperäisosat', text: 'Alkuperäiset varaosat kaikkiin merkkeihin.' },
        { title: 'Tarvikeosat', text: 'Laaja valikoima tarvikeosia luotettavilta toimittajilta.' },
      ],
    },
    brands: {
      heading: 'Rengasmerkit',
      text: 'Myymme ja asennamme renkaita näiltä valmistajilta:',
      items: ['Michelin', 'Dunlop', 'Bridgestone', 'Metzeler', 'Pirelli', 'Continental', 'Mitas'],
    },
    extraList: {
      heading: 'Varaosatoimittajat',
      text: 'Tarvikeosia toimittavat muun muassa:',
      items: ['Duell', 'Black Seven', 'Storm-Motor', 'PSE Parts', 'Parts Europe', 'MP-Racing', 'Wheel Factor Finland', 'Powerfactory'],
    },
    gallery: [{ image: 'myymala-renkaat', alt: 'Rengasvalikoimaa 38 Servicen myymälässä' }],
    reviews: ['onni'],
    faq: [
      { question: 'Onko renkaita varastossa?', answer: 'Yleisimmät koot löytyvät varastosta, ja erikoiskoot saadaan nopealla toimituksella.' },
      { question: 'Mitä rengasmerkkejä myytte?', answer: 'Michelin, Dunlop, Bridgestone, Metzeler, Pirelli, Continental ja Mitas.' },
      {
        question: 'Saako varaosia muihinkin merkkeihin?',
        answer: 'Kyllä. Alkuperäiset varaosat saamme kaikkiin merkkeihin, ja tarvikeosia toimittavat muun muassa Duell, Parts Europe ja PSE Parts.',
      },
    ],
    form: { asia: 'varaosat' },
  },
]

export const serviceById = (id: string) => services.find((s) => s.id === id)
