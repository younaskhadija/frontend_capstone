import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginCustomer, registerCustomer } from '../../services/firebaseService'
import './AuthView.css'

type AuthMode = 'login' | 'register'

interface FormErrors {
  email?: string
  password?: string
}

function validate(email: string, password: string): FormErrors {
  const errors: FormErrors = {}

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  return errors
}

export function AuthView() {
  const navigate = useNavigate()
  const [mode, setMode] = useState<AuthMode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isRegistering = mode === 'register'

  function switchMode() {
    setMode(isRegistering ? 'login' : 'register')
    setErrors({})
    setFormError(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(email.trim(), password)
    setErrors(nextErrors)
    setFormError(null)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setIsSubmitting(true)

    try {
      if (isRegistering) {
        await registerCustomer(email.trim(), password)
      } else {
        await loginCustomer(email.trim(), password)
      }

      navigate('/')
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : 'Unable to sign in. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="auth-view">
      <section aria-labelledby="auth-title" className="auth-view__card">
        <p className="auth-view__eyebrow">Welcome</p>
        <h1 id="auth-title">{isRegistering ? 'Create your account' : 'Sign in to your account'}</h1>
        <p className="auth-view__subtitle">
          {isRegistering
            ? 'Save your favourites and enjoy a quicker checkout.'
            : 'Continue to your wishlist and checkout.'}
        </p>

        <form className="auth-view__form" noValidate onSubmit={(event) => void handleSubmit(event)}>
          <label className="auth-view__field" htmlFor="auth-email">
            <span>Email address</span>
            <input
              aria-describedby={errors.email ? 'auth-email-error' : undefined}
              aria-invalid={Boolean(errors.email)}
              autoComplete="email"
              id="auth-email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              type="email"
              value={email}
            />
            {errors.email && <span id="auth-email-error" role="alert">{errors.email}</span>}
          </label>

          <label className="auth-view__field" htmlFor="auth-password">
            <span>Password</span>
            <input
              aria-describedby={errors.password ? 'auth-password-error' : undefined}
              aria-invalid={Boolean(errors.password)}
              autoComplete={isRegistering ? 'new-password' : 'current-password'}
              id="auth-password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 6 characters"
              type="password"
              value={password}
            />
            {errors.password && <span id="auth-password-error" role="alert">{errors.password}</span>}
          </label>

          {formError && <p className="auth-view__error" role="alert">{formError}</p>}

          <button className="auth-view__submit" disabled={isSubmitting} type="submit">
            {isSubmitting
              ? 'Please wait…'
              : isRegistering
                ? 'Create account'
                : 'Sign in'}
          </button>
        </form>

        <p className="auth-view__switch">
          {isRegistering ? 'Already have an account?' : 'New here?'}{' '}
          <button onClick={switchMode} type="button">
            {isRegistering ? 'Sign in' : 'Create an account'}
          </button>
        </p>
      </section>
    </main>
  )
}
