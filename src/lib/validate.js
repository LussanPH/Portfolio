// Mesmas regras de api/contact.py: altere os dois juntos.
const EMAIL_RE = /^[^@\s<>,;]+@[^@\s<>,;]+\.[^@\s<>,;]+$/

export function validateContact({ name, email, subject, message }) {
  const errors = {}
  const length = (value) => [...value.trim()].length

  if (length(name) < 2 || length(name) > 100) errors.name = true
  if (!EMAIL_RE.test(email.trim()) || length(email) > 254) errors.email = true
  if (length(subject) > 150) errors.subject = true
  if (length(message) < 10 || length(message) > 5000) errors.message = true

  return errors
}
