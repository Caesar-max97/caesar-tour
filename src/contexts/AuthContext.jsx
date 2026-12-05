import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useNavigate } from 'react-router-dom'
import AuthenticationService from '../services/AuthenticationService'
import ProfileRepository from '../repositories/ProfileRepository'

export const AuthContext = createContext(null)

const authenticationService = new AuthenticationService()
const profileRepository = new ProfileRepository()

export default function AuthProvider({ children }) {
  const navigate = useNavigate()
  const navigateRef = useRef(navigate)
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [profileError, setProfileError] = useState('')
  const [loading, setLoading] = useState(true)
  const profileRequest = useRef(0)

  useEffect(() => {
    navigateRef.current = navigate
  }, [navigate])

  useEffect(() => {
    let active = true
    let authRevision = 0

    const clearAccount = () => {
      profileRequest.current += 1
      setUser(null)
      setProfile(null)
      setProfileError('')
      setLoading(false)
    }

    const loadAccount = async (nextUser) => {
      const requestId = ++profileRequest.current
      setUser(nextUser)

      if (!nextUser) {
        setProfile(null)
        setProfileError('')
        setLoading(false)
        return
      }

      setLoading(true)
      setProfileError('')

      try {
        const nextProfile = await profileRepository.getById(
          nextUser.id,
          nextUser.email ?? ''
        )

        if (active && requestId === profileRequest.current) {
          setProfile(nextProfile)
        }
      } catch {
        if (active && requestId === profileRequest.current) {
          setProfile(null)
          setProfileError('We could not load your profile. Please try again.')
        }
      } finally {
        if (active && requestId === profileRequest.current) {
          setLoading(false)
        }
      }
    }

    const unsubscribe = authenticationService.onAuthStateChange(
      (event, session) => {
        if (event === 'PASSWORD_RECOVERY') {
          navigateRef.current('/reset-password', { replace: true })
        }

        if (event === 'INITIAL_SESSION') return

        authRevision += 1

        if (event === 'SIGNED_OUT' || !session?.user) {
          clearAccount()
          return
        }

        window.setTimeout(() => {
          if (active) void loadAccount(session.user)
        }, 0)
      }
    )

    const initialRevision = authRevision
    authenticationService
      .getSession()
      .then((session) => {
        if (active && authRevision === initialRevision) {
          void loadAccount(session?.user ?? null)
        }
      })
      .catch(() => {
        if (active && authRevision === initialRevision) {
          clearAccount()
          setProfileError('We could not restore your session. Please try again.')
        }
      })

    return () => {
      active = false
      profileRequest.current += 1
      unsubscribe()
    }
  }, [])

  const signOut = useCallback(async () => {
    await authenticationService.signOut()
    setUser(null)
    setProfile(null)
    setProfileError('')
    setLoading(false)
  }, [])

  const updateProfile = useCallback(
    async ({ fullName }) => {
      if (!user) throw new Error('You must be signed in to update your profile')

      const updatedProfile = await profileRepository.updateOwn(
        user.id,
        { fullName },
        user.email ?? ''
      )
      setProfile(updatedProfile)
      setProfileError('')
      return updatedProfile
    },
    [user]
  )

  const value = useMemo(
    () => ({
      user,
      profile,
      profileError,
      isAdmin: Boolean(profile?.isAdmin),
      loading,
      signUp: (email, password, fullName) =>
        authenticationService.signUp(email, password, fullName),
      signIn: (email, password) =>
        authenticationService.signIn(email, password),
      signOut,
      requestPasswordReset: (email) =>
        authenticationService.requestPasswordReset(email),
      updatePassword: (password) =>
        authenticationService.updatePassword(password),
      getSession: () => authenticationService.getSession(),
      onAuthStateChange: (callback) =>
        authenticationService.onAuthStateChange(callback),
      validatePassword: (password) =>
        authenticationService.validatePassword(password),
      updateProfile,
    }),
    [user, profile, profileError, loading, signOut, updateProfile]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
