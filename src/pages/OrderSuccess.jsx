
import { Link } from 'react-router-dom'
import { CheckCircle, ShoppingBag } from 'lucide-react'

const OrderSuccess = () => {
  return (
    <main className="min-h-[65vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-xl w-full text-center">

        <CheckCircle
          size={75}
          className="mx-auto text-green-600"
        />

        <h1 className="text-3xl md:text-4xl font-black mt-7">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-500 mt-4 leading-7">
          Thank you for shopping with Lucky Shoes.
          Your order has been received and is waiting for confirmation.
        </p>

        <Link
          to="/shop"
          className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 mt-8 hover:bg-orange-600 transition"
        >
          <ShoppingBag size={19} />
          Continue Shopping
        </Link>

      </div>
    </main>
  )
}

export default OrderSuccess

