/**
 * PROJECT FORM REGISTRY – the forms whose payload a backend receives, by form id.
 * apps-script/Site.js declares which form it serves (SITE.formId); the unit test
 * apps-script/site-sync.test.ts checks that its fields mirror the spec registered here.
 *
 * 38 Service has one form, the service request ("Huoltopyyntö"). It is shown on the contact page
 * and at the end of every service page, preselected for that service (initialValues).
 */
import type { FormSpec, FormValues } from './core/forms/types'

export const ASIA_OPTIONS = [
  { value: 'huolto', label: 'Huolto tai korjaus' },
  { value: 'iskunvaimennin', label: 'Iskunvaimentimet ja jousitus' },
  { value: 'vahinkokorjaus', label: 'Vahinkokorjaus (vakuutus)' },
  { value: 'varaosat', label: 'Renkaat tai varaosat' },
  { value: 'talvisailytys', label: 'Talvisäilytys' },
  { value: 'kelkkavuokraus', label: 'Kelkan vuokraus' },
  { value: 'muu', label: 'Muu asia' },
] as const

export const LAITE_OPTIONS = [
  { value: 'moottoripyora', label: 'Moottoripyörä' },
  { value: 'moottorikelkka', label: 'Moottorikelkka' },
  { value: 'monkija', label: 'Mönkijä' },
  { value: 'peramoottori', label: 'Perämoottori tai vene' },
  { value: 'vesijetti', label: 'Vesijetti' },
  { value: 'muu', label: 'Muu (esim. auto tai polkupyörä)' },
] as const

/** The device questions are skipped for a rental inquiry. */
const asksDevice = (v: FormValues) => Boolean(v.asia) && v.asia !== 'kelkkavuokraus'

export const serviceRequestForm: FormSpec = {
  id: 'huoltopyynto',
  fields: [
    { name: 'asia', label: 'Mitä asia koskee?', type: 'radio', required: true, options: ASIA_OPTIONS },
    { name: 'laite', label: 'Mikä laite?', type: 'radio', required: true, options: LAITE_OPTIONS, showWhen: asksDevice },
    { name: 'malli', label: 'Merkki, malli ja vuosimalli', type: 'text', maxLength: 120, showWhen: asksDevice },
    { name: 'vakuutusyhtio', label: 'Vakuutusyhtiö', type: 'text', maxLength: 80, showWhen: (v) => v.asia === 'vahinkokorjaus' },
    { name: 'ajankohta', label: 'Toivottu ajankohta', type: 'text', maxLength: 120 },
    { name: 'message', label: 'Viesti', type: 'textarea', required: true, minLength: 10, maxLength: 2000 },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
  ],
}

/** Plain names of the collected data for the privacy notice (the labels are partly questions). */
export const serviceRequestFieldNames = [
  'asian aihe',
  'laitteen tyyppi',
  'merkki, malli ja vuosimalli',
  'vakuutusyhtiö',
  'toivottu ajankohta',
  'viesti',
  'nimi',
  'puhelinnumero',
  'sähköpostiosoite',
]

export const forms: Record<string, FormSpec> = {
  huoltopyynto: serviceRequestForm,
}
