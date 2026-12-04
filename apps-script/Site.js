/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * 38 Service: mirrors the service request form (src/forms.ts → serviceRequestForm). The unit
 * test apps-script/site-sync.test.ts fails if these fields drift from the frontend form.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'huoltopyynto',
  name: '38 Service',
  senderName: '38 Service – huoltopyyntö',
  subjectPrefix: 'Uusi huoltopyyntö verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'huoltopyynto',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (npm run turnstile -- show): the customer's production domain
   * and, while testing, the GitHub Pages host. An empty list would accept any hostname: never
   * deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email (38 Service red). */
  accentColor: '#e30613',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   * Conditional fields (laite, malli, vakuutusyhtio) can be absent, so they are optional here.
   */
  fields: [
    {
      key: 'asia',
      label: 'Asia',
      required: true,
      max: 200,
      options: {
        huolto: 'Huolto tai korjaus',
        iskunvaimennin: 'Iskunvaimentimet ja jousitus',
        vahinkokorjaus: 'Vahinkokorjaus (vakuutus)',
        varaosat: 'Renkaat tai varaosat',
        talvisailytys: 'Talvisäilytys',
        kelkkavuokraus: 'Kelkan vuokraus',
        muu: 'Muu asia',
      },
    },
    {
      key: 'laite',
      label: 'Laite',
      max: 200,
      options: {
        moottoripyora: 'Moottoripyörä',
        moottorikelkka: 'Moottorikelkka',
        monkija: 'Mönkijä',
        peramoottori: 'Perämoottori tai vene',
        vesijetti: 'Vesijetti',
        muu: 'Muu (esim. auto tai polkupyörä)',
      },
    },
    { key: 'malli', label: 'Merkki, malli ja vuosimalli', max: 120 },
    { key: 'vakuutusyhtio', label: 'Vakuutusyhtiö', max: 80 },
    { key: 'ajankohta', label: 'Toivottu ajankohta', max: 120 },
    { key: 'message', label: 'Viesti', required: true, min: 10, max: 2000, type: 'long' },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'phone', label: 'Puhelinnumero', required: true, max: 30, type: 'phone' },
    { key: 'email', label: 'Sähköposti', max: 120, type: 'email' },
  ],
}
