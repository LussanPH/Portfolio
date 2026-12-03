import { useEffect, useRef, useState } from 'react'
import { CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { validateContact } from '../lib/validate.js'

const EMPTY = { name: '', email: '', subject: '', message: '', website: '' }

export default function ContactForm() {
  const { t } = useLanguage()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  // idle | sending | success | failure | tooFast | fix
  const [status, setStatus] = useState('idle')
  const startedAt = useRef(0)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  const change = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: false }))
    if (status !== 'sending') setStatus('idle')
  }

  const showFieldErrors = (found, form) => {
    setErrors(found)
    setStatus('fix')
    form.elements[Object.keys(found)[0]]?.focus()
  }

  const submit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const found = validateContact(values)
    if (Object.keys(found).length > 0) return showFieldErrors(found, form)

    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, elapsedMs: Date.now() - startedAt.current }),
        signal: AbortSignal.timeout(20_000),
      })
      const body = await response.json().catch(() => ({}))

      if (response.ok && body.ok) {
        setValues(EMPTY)
        setStatus('success')
        startedAt.current = Date.now()
        return
      }
      if (body.errors?.spam === 'too_fast') return setStatus('tooFast')

      const fields = Object.keys(body.errors ?? {}).filter((field) => field in t.contact.errors)
      if (fields.length > 0) return showFieldErrors(Object.fromEntries(fields.map((f) => [f, true])), form)
      setStatus('failure')
    } catch {
      setStatus('failure')
    }
  }

  const field = (name, { optional, multiline, ...props } = {}) => {
    const Tag = multiline ? 'textarea' : 'input'
    return (
      <div className={name === 'name' || name === 'email' ? '' : 'sm:col-span-2'}>
        <label htmlFor={`contact-${name}`} className="mb-1.5 block text-sm font-medium">
          {t.contact[name]}
          {optional && <span className="font-normal text-muted"> ({t.contact.optional})</span>}
        </label>
        <Tag
          id={`contact-${name}`}
          name={name}
          value={values[name]}
          onChange={change}
          required={!optional}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
          className="field"
          {...props}
        />
        {errors[name] && (
          <p id={`contact-${name}-error`} className="mt-1 text-sm text-danger">
            {t.contact.errors[name]}
          </p>
        )}
      </div>
    )
  }

  const message = ['success', 'failure', 'tooFast', 'fix'].includes(status) ? t.contact[status] : null
  const StatusIcon = status === 'success' ? CircleCheck : CircleAlert

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      {field('name', { autoComplete: 'name', maxLength: 100 })}
      {field('email', { type: 'email', autoComplete: 'email', maxLength: 254 })}
      {field('subject', { optional: true, maxLength: 150 })}
      {field('message', { multiline: true, rows: 6, maxLength: 5000 })}

      {/* Armadilha para robôs: pessoas não veem nem alcançam este campo. */}
      <div className="sr-only" aria-hidden="true">
        <label>
          Website
          <input name="website" value={values.website} onChange={change} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={status === 'sending'} className="btn btn-primary">
          {status === 'sending' ? (
            <>
              <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> {t.contact.sending}
            </>
          ) : (
            <>
              <Send size={16} aria-hidden="true" /> {t.contact.send}
            </>
          )}
        </button>
        <p role="status" aria-live="polite" className={`flex items-center gap-2 text-sm ${status === 'success' ? 'text-accent' : 'text-danger'}`}>
          {message && (
            <>
              <StatusIcon size={16} className="shrink-0" aria-hidden="true" />
              {message}
            </>
          )}
        </p>
      </div>
    </form>
  )
}
