
import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-black tracking-wider">
              LUCKY<span className="text-orange-600">.</span>
            </h2>
            <p className="text-gray-400 mt-4 leading-7 text-sm">
              Discover stylish and comfortable footwear for women
              and children. Every step deserves style.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-5">Quick Links</h3>
            <div className="flex flex-col gap-3 text-gray-400 text-sm">
              <Link to="/home" className="hover:text-orange-500">Home</Link>
              <Link to="/shop" className="hover:text-orange-500">Shop</Link>
              <Link to="/about" className="hover:text-orange-500">About Us</Link>
              <Link to="/contact" className="hover:text-orange-500">Contact</Link>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-bold text-lg mb-5">Collections</h3>
            <div className="flex flex-col gap-3 text-gray-400 text-sm">
              <Link to="/shop?category=Women" className="hover:text-orange-500">Women's Footwear</Link>
              <Link to="/shop?category=Children" className="hover:text-orange-500">Children's Footwear</Link>
              <Link to="/shop?category=Casual" className="hover:text-orange-500">Casual Shoes</Link>
              <Link to="/shop?category=Joggers" className="hover:text-orange-500">Sports Shoes</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-5">Get In Touch</h3>

            <div className="flex items-center gap-3 text-gray-400 text-sm mb-4">
              <Mail size={17} />
              <span>luckyshoes811@gmail.com</span>
            </div>

            <div className="flex items-center gap-3 text-gray-400 text-sm">
              <Phone size={17} />
              <span>+92 309 8773690</span>
            </div>

            <div className="flex gap-5 mt-6 text-sm font-semibold">
              <a href="https://www.facebook.com/people/LUCKY-SHOES/61582910325821/" className="hover:text-orange-500">Facebook</a>
              <a href="https://www.instagram.com/luckyshoes911?knvt=cnE4eWpqejVobXRl" className="hover:text-orange-500">Instagram</a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Lucky Shoes. All rights reserved.
          </p>

          <Link
            to="/admin/login"
            className="text-gray-500 text-xs hover:text-orange-500 transition"
          >
            Admin Login
          </Link>
        </div>

      </div>
    </footer>
  )
}

export default Footer
