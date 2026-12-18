
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

const products = [
  {
    id: 1,
    name: 'Air Motion',
    category: 'Running Shoes',
    price: '12,500',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700',
  },
  {
    id: 2,
    name: 'Street Classic',
    category: 'Casual Shoes',
    price: '9,500',
    image:
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700',
  },
  {
    id: 3,
    name: 'Urban Runner',
    category: 'Sports Shoes',
    price: '11,000',
    image:
      'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700',
  },
]

const Home = () => {
  return (
    <main>

      {/* Hero Section */}
      <section className="bg-[#f3f0eb]">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 items-center gap-12">

          <div>
            <p className="uppercase tracking-[4px] text-sm font-semibold text-orange-600 mb-5">
              Step Into Something Better
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
              WALK YOUR
              <br />
              OWN <span className="text-orange-600">WAY.</span>
            </h1>

            <p className="text-gray-600 mt-6 leading-7 max-w-md">
              Discover footwear that combines comfort, quality and
              modern style. Find your perfect pair at Lucky Shoes.
            </p>

            <Link
              to="/shop"
              className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 mt-9 hover:bg-orange-600 transition"
            >
              Shop Now
              <ArrowRight size={19} />
            </Link>

            <div className="flex gap-10 mt-12">
              <div>
                <h3 className="text-2xl font-bold">100+</h3>
                <p className="text-sm text-gray-500">Shoe Styles</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold">Premium</h3>
                <p className="text-sm text-gray-500">Footwear Quality</p>
              </div>
            </div>
          </div>

          <div className="relative">
         <img
  src="/images/shoes.jpeg"
  alt="Lucky Shoes featured collection"
  className="w-full h-[350px] sm:h-[450px] md:h-[550px] lg:h-[700px] object-cover"
/>
            <div className="absolute bottom-5 left-5 bg-white px-5 py-4">
              <p className="text-xs text-gray-500 uppercase tracking-widest">
                Featured Collection
              </p>
              <p className="font-bold text-lg">New Season Sneakers</p>
            </div>
          </div>

        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="text-orange-600 uppercase tracking-widest text-xs font-bold">
              Explore Collections
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Shop By Category
            </h2>
          </div>

          <Link to="/shop" className="hidden sm:flex items-center gap-2 font-semibold">
            View All <ArrowUpRight size={18} />
          </Link>
        </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
  {['Children', 'Women', 'Joggers', 'Casual'].map((category) => (
    <Link
      to={`/shop?category=${encodeURIComponent(category)}`}
      key={category}
      className="bg-[#f3f0eb] min-h-36 flex flex-col items-center justify-center text-center px-3 py-12 hover:bg-black hover:text-white transition"
    >
      <h3 className="text-xl font-bold">{category}</h3>
      <p className="text-sm mt-2 opacity-70">Explore Collection</p>
    </Link>
  ))}
</div>
      </section>

      {/* Featured Products */}
      <section id="collections" className="bg-[#faf9f7] py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <p className="text-orange-600 uppercase tracking-widest text-xs font-bold">
              Our Selection
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Featured Footwear
            </h2>
            <p className="text-gray-500 mt-3">
              Find the right pair for every step.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <Link
                to={`/product/${product.id}`}
                key={product.id}
                className="group bg-white"
              >
                <div className="overflow-hidden bg-[#f3f0eb]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-1 text-orange-500 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={13} fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-xs text-gray-500">
                    {product.category}
                  </p>

                  <h3 className="font-bold text-lg mt-1">
                    {product.name}
                  </h3>

                  <p className="font-semibold mt-3">
                    Rs. {product.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 border border-black px-8 py-4 hover:bg-black hover:text-white transition"
            >
              Explore All Shoes <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* About Brand */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-24 text-center">
        <p className="text-orange-600 uppercase tracking-widest text-xs font-bold">
          Welcome to Lucky Shoes
        </p>

        <h2 className="text-3xl md:text-5xl font-bold mt-4">
          Every Step Deserves Style.
        </h2>

        <p className="text-gray-500 max-w-2xl mx-auto mt-6 leading-7">
          We bring together modern footwear, everyday comfort and
          timeless style to help you find shoes that match your lifestyle.
        </p>

        <Link
          to="/about"
          className="inline-flex items-center gap-2 mt-8 font-semibold border-b border-black pb-2"
        >
          Discover Our Story <ArrowRight size={17} />
        </Link>
      </section>

    </main>
  )
}

export default Home
