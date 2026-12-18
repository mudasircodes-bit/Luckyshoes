
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../services/supabase'

const AdminLogin = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data, error: loginError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      })

    if (loginError) {
      setError(loginError.message)
      setLoading(false)
      return
    }

    const { data: isAdmin, error: adminError } =
      await supabase.rpc('is_lucky_admin')

    if (adminError || !isAdmin) {
      await supabase.auth.signOut()
      setError('This account does not have administrator access.')
      setLoading(false)
      return
    }

    navigate('/admin', { replace: true })
  }

  return (
    <main className="min-h-[75vh] flex items-center justify-center px-6 py-16">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md border border-gray-200 rounded-2xl p-8 shadow-sm"
      >
        <h1 className="text-3xl font-black text-center">
          LUCKY<span className="text-orange-600">.</span>
        </h1>

        <h2 className="text-2xl font-bold text-center mt-5">
          Admin Login
        </h2>

        <p className="text-gray-500 text-center mt-2 mb-8">
          Sign in to manage your store.
        </p>

        <label className="block font-semibold mb-2">
          Email Address
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter admin email"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-5 outline-none focus:border-orange-600"
        />

        <label className="block font-semibold mb-2">
          Password
        </label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-5 outline-none focus:border-orange-600"
        />

        {error && (
          <p className="text-red-600 text-sm mb-4">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-orange-600 disabled:opacity-50"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <Link
          to="/"
          className="block text-center text-sm text-gray-500 mt-6 hover:text-orange-600"
        >
          Back to Store
        </Link>
      </form>
    </main>
  )
}

export default AdminLogin
