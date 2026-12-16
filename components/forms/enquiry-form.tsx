'use client'

import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

type Field = {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'url' | 'textarea'
  required?: boolean
  maxLength: number
  autoComplete?: string
  wide?: boolean
}

const forms = {
  contact: {
    submitLabel: 'Send message',
    subject: (data: FormData) => `Website enquiry from ${data.get('name')}`,
    fields: [
      { name: 'name', label: 'Name', required: true, maxLength: 100, autoComplete: 'name' },
      { name: 'email', label: 'Email address', type: 'email', required: true, maxLength: 254, autoComplete: 'email' },
      { name: 'phone', label: 'Phone number', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
      { name: 'company', label: 'Company', required: true, maxLength: 150, autoComplete: 'organization' },
      { name: 'message', label: 'Message', type: 'textarea', required: true, maxLength: 1500, wide: true },
    ],
  },
  quote: {
    submitLabel: 'Submit project details',
    subject: (data: FormData) =>
      `Project request from ${data.get('first-name')} ${data.get('last-name')}`,
    fields: [
      { name: 'first-name', label: 'First name', required: true, maxLength: 100, autoComplete: 'given-name' },
      { name: 'last-name', label: 'Last name', required: true, maxLength: 100, autoComplete: 'family-name' },
      { name: 'email', label: 'Email address', type: 'email', required: true, maxLength: 254, autoComplete: 'email' },
      { name: 'telephone', label: 'Phone number', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
      { name: 'budget', label: 'Project budget', maxLength: 100 },
      { name: 'timeline', label: 'Project timeline', maxLength: 200 },
      { name: 'website', label: 'Website, if any', type: 'url', maxLength: 500, autoComplete: 'url' },
      { name: 'requirements', label: 'Tell us your requirements', type: 'textarea', required: true, maxLength: 1500, wide: true },
    ],
  },
} satisfies Record<
  string,
  { submitLabel: string; subject: (data: FormData) => string; fields: Field[] }
>

const controlClasses =
  'mt-3 w-full bg-transparent text-lg text-foreground outline-none placeholder:text-muted-foreground'

export function EnquiryForm({ variant }: { variant: keyof typeof forms }) {
  const form = forms[variant]
  const [opened, setOpened] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const lines = form.fields
      .map((field) => {
        const value = String(data.get(field.name) ?? '').trim()
        return value ? `${field.label}: ${value}` : null
      })
      .filter(Boolean)

    const query = `subject=${encodeURIComponent(form.subject(data))}&body=${encodeURIComponent(lines.join('\n\n'))}`
    window.location.href = `mailto:${site.enquiriesEmail}?${query}`
    setOpened(true)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="overflow-hidden">
        <div className="-mb-px -mr-px grid md:grid-cols-2 lg:grid-cols-3">
          {form.fields.map((field: Field) => {
            const id = `${variant}-${field.name}`
            return (
              <div
                key={field.name}
                className={cn(
                  'field-cell border-b border-r p-6 lg:p-8',
                  field.wide && 'md:col-span-2',
                )}
              >
                <label htmlFor={id} className="label-mono text-muted-foreground">
                  {field.label}
                  {field.required ? (
                    <span aria-hidden="true" className="text-foreground">
                      {' *'}
                    </span>
                  ) : (
                    <span className="normal-case tracking-normal">
                      {' (optional)'}
                    </span>
                  )}
                </label>
                {field.type === 'textarea' ? (
                  <textarea
                    id={id}
                    name={field.name}
                    required={field.required}
                    maxLength={field.maxLength}
                    rows={5}
                    className={cn(controlClasses, 'resize-y leading-relaxed')}
                  />
                ) : (
                  <input
                    id={id}
                    name={field.name}
                    type={field.type ?? 'text'}
                    required={field.required}
                    maxLength={field.maxLength}
                    autoComplete={field.autoComplete}
                    className={controlClasses}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="grid border-t md:grid-cols-3">
        <div className="p-6 md:col-span-2 lg:p-8">
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Sending opens your email app with these details filled in, addressed
            to our team. Have a supporting document? Attach it to the email
            before you send.
          </p>
          <p
            role="status"
            aria-live="polite"
            className="mt-3 max-w-xl text-pretty font-semibold leading-relaxed"
          >
            {opened &&
              `Your email app should now be open. If nothing happened, write to ${site.enquiriesEmail} directly.`}
          </p>
        </div>
        <button
          type="submit"
          className="tone-signal cell-link flex min-h-28 items-end justify-between gap-4 border-t bg-background p-6 text-left text-xl font-semibold text-foreground md:border-l md:border-t-0 lg:p-8"
        >
          {form.submitLabel}
          <ArrowUpRight aria-hidden="true" className="size-6 shrink-0" />
        </button>
      </div>
    </form>
  )
}
