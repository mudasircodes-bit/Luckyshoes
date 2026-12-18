
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../services/supabase'

const AdminRoute = ({ children }) => {
  const [checking, setChecking] = useState(true)
  const [authorized, setAuthorized] = useState(false)

  useEffect(() => {
    let active = true

    const checkAdmin = async (session) => {
      if (!session) {
        if (active) {
          setAuthorized(false)
          setChecking(false)
        }
        return
      }

      const { data, error } = await supabase.rpc('is_lucky_admin')

      if (active) {
        setAuthorized(!error && data === true)
        setChecking(false)
      }
    }

    supabase.auth.getSession().then(({ data }) => {
      checkAdmin(data.session)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        checkAdmin(session)
      }
    )

    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [])

  if (checking) {
    return <div className="text-center py-24">Checking admin access...</div>
  }

  if (!authorized) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

export default AdminRoute
