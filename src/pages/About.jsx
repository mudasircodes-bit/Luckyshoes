
import { ArrowRight, Heart, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <main>

      {/* Hero Section */}
      <section className="bg-[#f3f0eb]">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">

          <p className="text-orange-600 uppercase tracking-[4px] text-sm font-semibold">
            Welcome to Lucky Shoes
          </p>

          <h1 className="text-4xl md:text-6xl font-black mt-5 leading-tight">
            STYLE YOU LOVE.
            <br />
            <span className="text-orange-600">QUALITY YOU TRUST.</span>
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-6 leading-7">
            At Lucky Shoes, our customers come first. We are committed
            to making every shopping experience simple, enjoyable
            and satisfying through stylish footwear for women and children.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 mt-9 hover:bg-orange-600 transition"
          >
            Explore Collection
            <ArrowRight size={19} />
          </Link>

        </div>
      </section>

      {/* Our History */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900"
              alt="Lucky Shoes footwear collection"
              className="w-full h-[350px] md:h-[480px] object-cover"
            />
          </div>

          <div>
            <p className="text-orange-600 uppercase tracking-widest text-xs font-bold">
              Our History
            </p>

            <h2 className="text-3xl md:text-5xl font-bold mt-4 leading-tight">
              The Story Behind Lucky Shoes.
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              Every successful brand begins with an idea and a vision.
              Lucky Shoes was established with the aim of bringing
              stylish, comfortable and quality footwear within
              everyone's reach.
            </p>

            <p className="text-gray-600 mt-4 leading-8">
              [Add your brand's founding year, how the business started,
              the people behind it and how it has grown over time.]
            </p>

            <p className="text-gray-600 mt-4 leading-8">
              Today, our focus is on offering carefully selected
              footwear collections for women and children while
              building lasting relationships with our customers.
            </p>
          </div>

        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-[#faf9f7] py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <p className="text-orange-600 uppercase tracking-widest text-xs font-bold">
              Why Customers Choose Us
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              A Brand Built on Trust.
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto leading-7">
              Customer trust is the foundation of our business.
              We work to earn it through honest service, quality
              products and a shopping experience that puts customers first.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white p-8 text-center">
              <ShieldCheck size={34} className="text-orange-600 mx-auto" />
              <h3 className="text-xl font-bold mt-6">
                Trust & Confidence
              </h3>
              <p className="text-gray-500 mt-3 leading-7">
                We believe in honest communication, clear product
                information and dependable customer service.
              </p>
            </div>

            <div className="bg-white p-8 text-center">
              <Heart size={34} className="text-orange-600 mx-auto" />
              <h3 className="text-xl font-bold mt-6">
                Customer Happiness
              </h3>
              <p className="text-gray-500 mt-3 leading-7">
                Our goal is to make every customer feel valued
                and satisfied with their shopping experience.
              </p>
            </div>

            <div className="bg-white p-8 text-center">
              <Sparkles size={34} className="text-orange-600 mx-auto" />
              <h3 className="text-xl font-bold mt-6">
                Style & Quality
              </h3>
              <p className="text-gray-500 mt-3 leading-7">
                We focus on bringing together attractive designs,
                comfort and quality in our footwear collections.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Customer Commitment */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-black text-white p-10 md:p-16 text-center">

          <Users size={40} className="text-orange-500 mx-auto" />

          <p className="text-orange-500 uppercase tracking-widest text-xs font-bold mt-6">
            Our Promise
          </p>

          <h2 className="text-3xl md:text-5xl font-black mt-4">
            YOUR SATISFACTION
            <br />
            IS OUR PRIORITY.
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto mt-6 leading-8">
            We want every customer to shop with confidence.
            From exploring our collections to receiving an order,
            we aim to make the entire journey convenient,
            reliable and enjoyable.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-3 bg-orange-600 text-white px-8 py-4 mt-9 hover:bg-white hover:text-black transition"
          >
            Discover Lucky Shoes
            <ArrowRight size={19} />
          </Link>

        </div>
      </section>

    </main>
  )
}

export default About
