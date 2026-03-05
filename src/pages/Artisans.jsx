import { useEffect } from 'react'

const Artisans = () => {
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

  const artisans = [
    { 
      name: 'Ravi Kumar', 
      region: 'Assam', 
      image: '/artisans/a1.jpg',
      description: 'Master craftsman specializing in intricate bamboo furniture with 25 years of experience.'
    },
    { 
      name: 'Arun Singh', 
      region: 'Meghalaya', 
      image: '/artisans/a2.jpg',
      description: 'Expert in traditional weaving techniques, creating beautiful bamboo baskets and home decor.'
    },
    { 
      name: 'Tenzin Norbu', 
      region: 'Nagaland', 
      image: '/artisans/a3.jpg',
      description: 'Third-generation artisan known for innovative bamboo lighting and contemporary designs.'
    },
    { 
      name: 'Priya Sharma', 
      region: 'Tripura', 
      image: '/artisans/a4f.jpg',
      description: 'Skilled in crafting utility products, blending functionality with artistic bamboo patterns.'
    },
    { 
      name: 'Maya Devi', 
      region: 'Manipur', 
      image: '/artisans/a5f.jpg',
      description: 'Specializes in bamboo wall art and decorative pieces inspired by tribal motifs.'
    },
    { 
      name: 'Dawa Lhamo', 
      region: 'Arunachal Pradesh', 
      image: '/artisans/a6.jpg',
      description: 'Creates sustainable bamboo kitchenware using ancient preservation techniques.'
    },
    { 
      name: 'Lalita Rai', 
      region: 'Mizoram', 
      image: '/artisans/a7f.jpg',
      description: 'Renowned for delicate bamboo jewelry and accessories with modern aesthetic appeal.'
    },
    { 
      name: 'Karma Dorji', 
      region: 'Sikkim', 
      image: '/artisans/a1.jpg',
      description: 'Expert in bamboo construction techniques, crafting durable outdoor furniture pieces.'
    },
  ]

  return (
    <div className="pt-20">
      <section className="bg-primary-green text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-heading font-bold mb-4">Our Artisans</h1>
          <p className="text-xl">Meet the skilled craftspeople behind every piece</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-4xl font-heading font-bold text-primary-green mb-4">
              Preserving Traditional Craftsmanship
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Our artisans represent generations of bamboo craftsmanship from across North-East India. 
              Each piece tells a story of tradition, skill, and sustainable living.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {artisans.map((artisan, index) => (
              <div
                key={index}
                className="scroll-reveal group bg-bamboo-beige rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-80 overflow-hidden">
                  <img
                    src={artisan.image}
                    alt={artisan.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-heading font-bold text-primary-green mb-2">
                    {artisan.name}
                  </h3>
                  <p className="text-accent-gold font-semibold mb-3">{artisan.region}</p>
                  <p className="text-sm text-gray-700">
                    {artisan.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/b4.jpg"
            alt="Bamboo Craftsmanship"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-dark-forest/85"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Empowering Communities
          </h2>
          <p className="text-lg md:text-xl leading-relaxed mb-8">
            By choosing Bamboora, you directly support artisan families and help preserve centuries-old 
            craftsmanship traditions. Every purchase contributes to sustainable livelihoods and 
            environmental conservation in North-East India.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-4xl font-bold text-accent-gold mb-2">500+</div>
              <p className="text-sm">Artisans Supported</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-4xl font-bold text-accent-gold mb-2">7</div>
              <p className="text-sm">States Represented</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-4xl font-bold text-accent-gold mb-2">100%</div>
              <p className="text-sm">Sustainable Materials</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Artisans
