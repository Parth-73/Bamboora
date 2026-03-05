import { useEffect } from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const features = [
    {
      title: 'Furniture',
      description: 'Handcrafted bamboo furniture that brings natural elegance to your living spaces.',
      image: '/images/b1.jpg'
    },
    {
      title: 'Home Decor',
      description: 'Beautiful decorative pieces that add a touch of nature to your home.',
      image: '/images/b2.jpg'
    },
    {
      title: 'Utility Products',
      description: 'Practical everyday items crafted from sustainable bamboo.',
      image: '/images/b3.jpg'
    }
  ]

  return (
    <div>
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/b4.jpg"
            alt="Bamboo Forest"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-forest/70 via-dark-forest/50 to-dark-forest/70"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-heading font-bold mb-4 animate-fade-in">
            BAMBOORA
          </h1>
          <p className="text-2xl md:text-3xl font-heading mb-6 text-accent-gold">
            Crafted by Nature, Shaped by the North-East
          </p>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Supporting local artisans and sustainable innovation through bamboo products designed for modern living.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="bg-primary-green text-white px-8 py-3 rounded-full hover:bg-accent-gold transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              Explore Products
            </Link>
            <Link
              to="/artisans"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-dark-forest transition-all duration-300"
            >
              Learn About Artisans
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="scroll-reveal group bg-bamboo-beige rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-bold text-primary-green mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-dark-forest mb-4">{feature.description}</p>
                  <Link
                    to="/products"
                    className="inline-block text-accent-gold hover:text-primary-green transition-colors font-semibold"
                  >
                    Explore →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/b5.jpg"
            alt="Bamboo Forest"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-dark-forest/80"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Sustainable by Nature
          </h2>
          <p className="text-lg md:text-xl mb-12 leading-relaxed">
            Bamboo is one of the fastest growing plants on Earth. Our mission is to support eco-friendly craftsmanship while empowering local communities in North-East India.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '🌱', label: 'Eco Friendly' },
              { icon: '♻️', label: 'Renewable Material' },
              { icon: '✋', label: 'Handcrafted' },
              { icon: '🤝', label: 'Community Support' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-3">{item.icon}</div>
                <p className="text-sm font-semibold">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
