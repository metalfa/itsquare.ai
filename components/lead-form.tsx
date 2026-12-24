"use client"

import { useId, useRef, useState, type FormEvent } from "react"
import { CircleCheck, Copy, Loader2, Send } from "lucide-react"
import { trackEvent } from "@/lib/analytics"
import { site } from "@/lib/site"

export type LeadIndustry = "general" | "sports" | "healthcare" | "professional-services"

type LeadFormProps = {
  source: string
  industry?: LeadIndustry
  subject?: string
  submitLabel?: string
  helpPlaceholder?: string
  intro?: string
}

type FieldName = "name" | "email" | "company" | "employees" | "phone" | "help"
type Values = Record<FieldName, string>
type Errors = Partial<Record<FieldName, string>>
type Status = "idle" | "preparing" | "ready" | "error"

const EMPLOYEE_COUNTS = ["1–10", "11–50", "51–200", "200+"] as const
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const FIELD_ORDER: FieldName[] = ["name", "email", "company", "employees", "phone", "help"]
const EMPTY_VALUES: Values = { name: "", email: "", company: "", employees: "", phone: "", help: "" }

function validate(values: Values): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = "Please enter your name."
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter a valid business email address."
  if (values.company.trim().length < 2) errors.company = "Please enter your company name."
  if (!values.employees) errors.employees = "Select the number of employees."
  if (values.help.trim().length < 10) errors.help = "Tell us a little more about what you need help with (at least 10 characters)."
  const digits = values.phone.replace(/\D/g, "")
  if (values.phone.trim() && digits.length < 7) errors.phone = "Enter a valid phone number, or leave this field blank."
  return errors
}

export function LeadForm({
  source,
  industry = "general",
  subject,
  submitLabel = "Send request",
  helpPlaceholder = "What is getting in the way? Describe the issue, the systems involved and what a good outcome looks like.",
  intro,
}: LeadFormProps) {
  const idPrefix = useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [values, setValues] = useState<Values>(EMPTY_VALUES)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>("idle")
  const [draft, setDraft] = useState<{ href: string; subject: string; body: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const startedRef = useRef(false)

  const fieldId = (name: FieldName) => `${idPrefix}-${name}`
  const errorId = (name: FieldName) => `${idPrefix}-${name}-error`
  const hasErrors = Object.values(errors).some(Boolean)

  function markStarted() {
    if (startedRef.current) return
    startedRef.current = true
    trackEvent("contact_form_start", { industry, source })
  }

  function setField(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current }
        delete next[name]
        return next
      })
    }
    markStarted()
  }

  async function copyDraft() {
    if (!draft) return
    try {
      await navigator.clipboard.writeText(`Subject: ${draft.subject}\n\n${draft.body}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 3500)
    } catch {
      setCopied(false)
    }
  }

  function resetForm() {
    setValues(EMPTY_VALUES)
    setErrors({})
    setDraft(null)
    setCopied(false)
    setStatus("idle")
    startedRef.current = false
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field])
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus()
      return
    }

    setStatus("preparing")
    const cleanSubject = subject ?? `Website inquiry${values.company.trim() ? ` — ${values.company.trim()}` : ""}`
    const body = [
      `Name: ${values.name.trim()}`,
      `Business email: ${values.email.trim()}`,
      `Company: ${values.company.trim()}`,
      `Number of employees: ${values.employees}`,
      values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
      "",
      "What can we help with?",
      values.help.trim(),
      "",
      `Source: ${source}`,
      `Industry: ${industry}`,
    ]
      .filter((line): line is string => line !== null)
      .join("\n")
    const href = `mailto:${site.email}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(body)}`

    window.setTimeout(() => {
      try {
        window.location.href = href
        setDraft({ href, subject: cleanSubject, body })
        setStatus("ready")
        trackEvent("contact_submit", { industry, source })
      } catch {
        setStatus("error")
      }
    }, 350)
  }

  if (status === "ready" && draft) {
    return (
      <div className="lead-form">
        <div className="form-success" role="status" aria-live="polite">
          <div className="form-success__head">
            <CircleCheck aria-hidden="true" />
            <div>
              <h3>Your email draft is ready</h3>
              <p>
                Your email app should now be open with everything filled in. Review the message and press send to finish
                — nothing has been transmitted or stored by this website.
              </p>
            </div>
          </div>
          <div className="form-success__actions">
            <a className="button button--primary" href={draft.href}>
              Open the email draft
            </a>
            <button type="button" className="button button--secondary" onClick={copyDraft}>
              <Copy aria-hidden="true" />
              {copied ? "Message copied" : "Copy the message"}
            </button>
          </div>
          <p className="form-success__meta">
            If nothing opened, copy the message and email it to{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>. We reply within one business day.
          </p>
          <button type="button" className="form-reset" onClick={resetForm}>
            Send another message
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate data-source={source} data-industry={industry}>
      {intro && <p className="form-card__sub">{intro}</p>}
      {hasErrors && (
        <p className="form-error-summary" role="alert">
          Please check the highlighted fields below.
        </p>
      )}
      {status === "error" && (
        <p className="form-error-summary" role="alert">
          We couldn&apos;t prepare your email draft automatically. Please email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> directly.
        </p>
      )}

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor={fieldId("name")}>
            Name<span aria-hidden="true"> *</span>
          </label>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? errorId("name") : undefined}
            value={values.name}
            onChange={(event) => setField("name", event.target.value)}
          />
          {errors.name && (
            <p className="field-error" id={errorId("name")}>
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={fieldId("email")}>
            Business email<span aria-hidden="true"> *</span>
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? errorId("email") : undefined}
            value={values.email}
            onChange={(event) => setField("email", event.target.value)}
          />
          {errors.email && (
            <p className="field-error" id={errorId("email")}>
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={fieldId("company")}>
            Company<span aria-hidden="true"> *</span>
          </label>
          <input
            id={fieldId("company")}
            name="company"
            type="text"
            autoComplete="organization"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? errorId("company") : undefined}
            value={values.company}
            onChange={(event) => setField("company", event.target.value)}
          />
          {errors.company && (
            <p className="field-error" id={errorId("company")}>
              {errors.company}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={fieldId("employees")}>
            Number of employees<span aria-hidden="true"> *</span>
          </label>
          <select
            id={fieldId("employees")}
            name="employees"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.employees)}
            aria-describedby={errors.employees ? errorId("employees") : undefined}
            value={values.employees}
            onChange={(event) => setField("employees", event.target.value)}
          >
            <option value="">Select a range</option>
            {EMPLOYEE_COUNTS.map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
          {errors.employees && (
            <p className="field-error" id={errorId("employees")}>
              {errors.employees}
            </p>
          )}
        </div>

        <div className="form-field form-field--full">
          <label htmlFor={fieldId("phone")}>
            Phone <span className="form-optional">(optional)</span>
          </label>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? errorId("phone") : undefined}
            value={values.phone}
            onChange={(event) => setField("phone", event.target.value)}
          />
          {errors.phone && (
            <p className="field-error" id={errorId("phone")}>
              {errors.phone}
            </p>
          )}
        </div>

        <div className="form-field form-field--full">
          <label htmlFor={fieldId("help")}>
            What can we help with?<span aria-hidden="true"> *</span>
          </label>
          <textarea
            id={fieldId("help")}
            name="help"
            rows={5}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.help)}
            aria-describedby={errors.help ? errorId("help") : undefined}
            placeholder={helpPlaceholder}
            value={values.help}
            onChange={(event) => setField("help", event.target.value)}
          />
          {errors.help && (
            <p className="field-error" id={errorId("help")}>
              {errors.help}
            </p>
          )}
        </div>
      </div>

      <div className="lead-form__foot">
        <p className="lead-form__note">
          Fields marked * are required. This form opens your email app with everything filled in — nothing is sent or
          stored by this website. Please don&apos;t include passwords, patient information or confidential member
          information.
        </p>
        <button
          type="submit"
          className="button button--primary lead-form__submit"
          disabled={status === "preparing"}
          aria-busy={status === "preparing"}
        >
          {status === "preparing" ? (
            <>
              <Loader2 aria-hidden="true" className="spin" />
              Preparing draft
            </>
          ) : (
            <>
              {submitLabel}
              <Send aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
