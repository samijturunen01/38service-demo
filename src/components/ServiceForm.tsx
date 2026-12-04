/**
 * The service request form ("Huoltopyyntö"). Logic, validation, accessibility and the demo/live
 * transport come from core/forms (useForm); this file is the 38 Service design: large tap targets,
 * subject and device as chips, progressive disclosure (device questions hide for a rental inquiry,
 * the insurer field appears for a damage repair).
 */
import { Mail, Phone } from 'lucide-react'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FieldSpec, FormValues } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { EmailLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { serviceRequestForm } from '../forms'
import { Arrow } from './ui'

const inputClass =
  'mt-2 block w-full rounded-md border-2 border-line bg-white px-4 py-3 text-[1.0625rem] text-ink placeholder:text-steel/70 transition-colors focus:border-teal focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-race'

const hints: Record<string, string> = {
  malli: 'Esim. Yamaha MT-07, 2019',
  ajankohta: 'Esim. ensi viikolla tai ennen kauden alkua',
  message: 'Kerro, mitä laitteelle pitäisi tehdä tai miten vika ilmenee.',
}

function Label({ field, htmlFor }: { field: FieldSpec; htmlFor?: string }) {
  const Tag = htmlFor ? 'label' : 'span'
  return (
    <Tag htmlFor={htmlFor} className="font-display text-[1.05rem] font-bold tracking-wide [font-stretch:96%]">
      {field.label}
      {field.required ? (
        <span className="text-race" aria-hidden="true">
          {' '}
          *
        </span>
      ) : (
        <span className="ml-2 font-sans text-sm font-normal tracking-normal text-steel">(vapaaehtoinen)</span>
      )}
    </Tag>
  )
}

function ChipGroup({ form, field, columns }: { form: FormController; field: FieldSpec; columns: string }) {
  return (
    <fieldset>
      <legend className="mb-3">
        <Label field={field} />
        {field.required ? <span className="sr-only"> (pakollinen)</span> : null}
      </legend>
      <div className={`grid gap-2.5 ${columns}`}>
        {field.options?.map((o) => {
          const props = form.option(field.name, o.value)
          return (
            <label
              key={o.value}
              className="flex min-h-12 items-center gap-3 rounded-md border-2 border-line bg-white px-3.5 py-2.5 text-[0.98rem] leading-snug font-medium text-ink transition-colors hover:border-ink/50 has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white"
            >
              <input {...props} className="chip-check" />
              {o.label}
            </label>
          )
        })}
      </div>
      <FieldError form={form} name={field.name} className="mt-2 text-[0.95rem] font-semibold text-race-deep" />
    </fieldset>
  )
}

function TextField({ form, field }: { form: FormController; field: FieldSpec }) {
  const props = form.input(field.name)
  const hint = hints[field.name]
  const hintId = `${props.id}-hint`
  const describedBy = [hint ? hintId : null, props['aria-describedby']].filter(Boolean).join(' ') || undefined
  return (
    <div className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
      <Label field={field} htmlFor={props.id} />
      {hint ? (
        <p id={hintId} className="mt-1 text-[0.95rem] text-steel">
          {hint}
        </p>
      ) : null}
      {field.type === 'textarea' ? (
        <textarea {...props} aria-describedby={describedBy} rows={5} className={inputClass} />
      ) : (
        <input {...props} aria-describedby={describedBy} className={inputClass} />
      )}
      <FieldError form={form} name={field.name} className="mt-2 text-[0.95rem] font-semibold text-race-deep" />
    </div>
  )
}

export function ServiceForm({
  initialValues,
  heading = 'Lähetä huoltopyyntö',
  intro = 'Kerro laite ja tarve, niin sovitaan aika. Tähdellä (*) merkityt kohdat ovat pakollisia.',
  headingId = 'huoltopyynto-otsikko',
  submitLabel = 'Lähetä huoltopyyntö',
}: {
  initialValues?: Partial<FormValues>
  heading?: string
  intro?: string
  headingId?: string
  submitLabel?: string
}) {
  const form = useForm(serviceRequestForm, { initialValues })
  const visible = (name: string) => form.visibleFields.find((f) => f.name === name)
  const field = (name: string) => {
    const f = visible(name)
    return f ? <TextField key={name} form={form} field={f} /> : null
  }
  const asia = visible('asia')!
  const laite = visible('laite')

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:gap-14">
      <form {...form.formProps} aria-labelledby={headingId} className="min-w-0 space-y-8">
        <div>
          <h2 id={headingId} className="display-md">
            {heading}
          </h2>
          <p className="mt-3 max-w-2xl text-steel">{intro}</p>
        </div>
        <ErrorSummary
          form={form}
          heading="Tarkista nämä kohdat:"
          className="rounded-md border-2 border-race bg-white p-5 text-ink [&_a]:font-semibold [&_a]:text-race-deep [&_a]:underline [&_li]:mt-1 [&_p]:font-display [&_p]:text-lg [&_p]:font-bold [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5"
        />
        <ChipGroup form={form} field={asia} columns="grid-cols-1 min-[420px]:grid-cols-2 xl:grid-cols-3" />
        {laite ? <ChipGroup form={form} field={laite} columns="grid-cols-1 min-[420px]:grid-cols-2 xl:grid-cols-3" /> : null}
        <div className="grid gap-6 sm:grid-cols-2">
          {field('malli')}
          {field('vakuutusyhtio')}
          {field('ajankohta')}
          {field('message')}
          {field('name')}
          {field('phone')}
          {field('email')}
        </div>
        <Honeypot form={form} />
        <div className="flex flex-wrap items-center gap-5">
          <button {...form.submitProps} className="btn btn-race disabled:opacity-60">
            {form.isSubmitting ? 'Lähetetään…' : submitLabel}
            <Arrow />
          </button>
          <p className="text-[0.95rem] text-steel">Kiireellisissä asioissa soita: {site.business.phone}</p>
        </div>
        <FormStatusMessage
          form={form}
          className="form-status"
        />
      </form>
      <aside aria-label="Muut yhteydenottotavat" className="h-fit rounded-md bg-asphalt p-6 text-white lg:sticky lg:top-28">
        <p className="eyebrow text-fog">Nopeimmin puhelimella</p>
        <PhoneLink phone={site.business.phone} location="form_aside" className="mt-4 flex items-center gap-3 font-display text-2xl font-extrabold [font-stretch:108%] hover:text-race">
          <Phone aria-hidden="true" className="size-6 text-race" />
          {site.business.phone}
        </PhoneLink>
        <p className="mt-2 text-fog">Ma–pe 8–16</p>
        <EmailLink email={site.business.email} location="form_aside" className="mt-6 flex items-start gap-3 break-all text-[0.98rem] underline decoration-white/30 underline-offset-4 hover:decoration-white">
          <Mail aria-hidden="true" className="mt-0.5 size-5 flex-none text-race" />
          {site.business.email}
        </EmailLink>
      </aside>
    </div>
  )
}
