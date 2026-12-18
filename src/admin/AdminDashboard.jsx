
import { useNavigate } from 'react-router-dom'
import { LogOut, LayoutDashboard } from 'lucide-react'
import { supabase } from '../services/supabase'
import ProductsManager from './ProductsManager'

const AdminDashboard = () => {
  const navigate = useNavigate()

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      alert(error.message)
      return
    }

    navigate('/admin/login', { replace: true })
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-black text-white px-6 py-5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black">
              LUCKY<span className="text-orange-600">.</span> ADMIN
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Store Management
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg hover:bg-orange-600 hover:text-white transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center gap-3 mb-8">
          <LayoutDashboard size={27} />
          <div>
            <h2 className="text-2xl font-bold">Dashboard</h2>
            <p className="text-gray-500 text-sm">
              Manage your footwear products and inventory.
            </p>
          </div>
        </div>

        <ProductsManager />
      </div>
    </main>
  )
}

export default AdminDashboard
