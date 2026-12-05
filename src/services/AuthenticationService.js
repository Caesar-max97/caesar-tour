import { supabase } from './supabaseClient'

const PASSWORD_RESET_MESSAGE =
  'If that email is registered, a reset link has been sent'

export default class AuthenticationService {
  validatePassword(password) {
    return typeof password === 'string' && password.length >= 8
  }

  async request(operation, message) {
    try {
      const { data, error } = await operation()
      if (error) throw error
      return data
    } catch {
      throw new Error(message)
    }
  }

  async signUp(email, password, fullName) {
    if (!this.validatePassword(password)) {
      throw new Error('Password must be at least 8 characters')
    }

    return this.request(
      () =>
        supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: `${window.location.origin}/login`,
          },
        }),
      'We could not create your account. Please try again.'
    )
  }

  async signIn(email, password) {
    return this.request(
      () => supabase.auth.signInWithPassword({ email, password }),
      'Incorrect email or password'
    )
  }

  async signOut() {
    return this.request(
      () => supabase.auth.signOut(),
      'We could not sign you out. Please try again.'
    )
  }

  async requestPasswordReset(email) {
    await this.request(
      () =>
        supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        }),
      'We could not request a reset link. Please try again.'
    )

    return PASSWORD_RESET_MESSAGE
  }

  async updatePassword(newPassword) {
    if (!this.validatePassword(newPassword)) {
      throw new Error('Password must be at least 8 characters')
    }

    return this.request(
      () => supabase.auth.updateUser({ password: newPassword }),
      'We could not update your password. Please try again.'
    )
  }

  async getSession() {
    const { session } = await this.request(
      () => supabase.auth.getSession(),
      'We could not restore your session. Please try again.'
    )
    return session
  }

  onAuthStateChange(callback) {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(callback)

    return () => subscription.unsubscribe()
  }
}
