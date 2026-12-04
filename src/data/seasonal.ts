/**
 * Winter storage and snowmobile rental – verified on the current website (docs/CONTENT_SOURCES.md).
 * Prices and the rental fleet are shown as published there and must be confirmed before
 * production (the storage price differs on Facebook; the fleet is from 2022).
 */
import type { Faq } from './services'

export const winterStorage = {
  price: '210 €',
  autumn: ['Pesu', 'Akun lataus ja irrotus', 'Bensiinin lisäaine'],
  spring: ['Käyttöönottotarkastus', 'Huuhtelu', 'Akun lataus ja kunnontarkistus'],
  pickup: 'Noudamme pyörän tarvittaessa kotipihastasi ilmaiseksi.',
  faq: [
    {
      question: 'Mitä talvisäilytys maksaa?',
      answer: 'Moottoripyörän talvisäilytys maksaa 210 €. Hintaan kuuluvat syksyn pesu, akun lataus ja irrotus sekä bensiinin lisäaine, ja keväällä käyttöönottotarkastus, huuhtelu sekä akun lataus ja kunnontarkistus.',
    },
    {
      question: 'Voitteko hakea pyörän kotoa?',
      answer: 'Kyllä. Noudamme pyörän tarvittaessa kotipihastasi ilmaiseksi.',
    },
    {
      question: 'Voiko pyörän huoltaa samalla?',
      answer: 'Kyllä. Kun pyörä on talven meillä, sille voidaan sopia samalla huolto tai korjaukset, niin pyörä on valmiina kauden alkaessa.',
    },
  ] satisfies Faq[],
}

export const rental = {
  brand: '38 Rent',
  fleet: [
    { name: 'Lynx Rave Enduro 600R', year: '2022' },
    { name: 'Lynx Rave 600R', year: '2022' },
  ],
  prices: [
    { label: 'Vuorokausi', price: '250 €' },
    { label: 'Viikonloppu pe–su', price: '500 €' },
    { label: 'Viikko', price: '900 €' },
  ],
  limit: 'Enintään 300 km vuorokaudessa',
  faq: [
    {
      question: 'Paljonko moottorikelkan vuokra maksaa?',
      answer: 'Vuorokausi maksaa 250 €, viikonloppu (pe–su) 500 € ja viikko 900 €.',
    },
    { question: 'Onko ajomatkalle rajoitus?', answer: 'Kelkalla voi ajaa enintään 300 km vuorokaudessa.' },
    {
      question: 'Miten varaan kelkan?',
      answer: 'Soita numeroon 040 736 8799 tai lähetä vuokrauspyyntö lomakkeella. Kerro toivottu vuokra-aika, niin kerromme kelkkojen saatavuuden.',
    },
  ] satisfies Faq[],
}
