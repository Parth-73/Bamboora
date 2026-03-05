import { useEffect } from 'react'

const About = () => {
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

  return (
    <div className="pt-20">
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/b5.jpg"
            alt="Bamboo Forest"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-dark-forest/70"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-heading font-bold">About Bamboora</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="scroll-reveal text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-primary-green mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              North-East India produces some of the finest bamboo in the world. Bamboora connects 
              artisans, designers and modern consumers through sustainable bamboo craftsmanship.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We believe in the power of traditional craftsmanship combined with contemporary design. 
              Every product we offer represents a bridge between heritage and modernity, sustainability 
              and style.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-bamboo-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="scroll-reveal bg-white rounded-lg p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-heading font-bold text-primary-green mb-4">Mission</h3>
              <p className="text-gray-700">
                To promote sustainable bamboo craftsmanship from North-East India while empowering 
                local artisan communities and preserving traditional techniques for future generations.
              </p>
            </div>

            <div className="scroll-reveal bg-white rounded-lg p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="text-5xl mb-4">👁️</div>
              <h3 className="text-2xl font-heading font-bold text-primary-green mb-4">Vision</h3>
              <p className="text-gray-700">
                To become the leading platform for sustainable bamboo products, recognized globally 
                for quality craftsmanship, environmental responsibility, and positive social impact.
              </p>
            </div>

            <div className="scroll-reveal bg-white rounded-lg p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="text-5xl mb-4">💚</div>
              <h3 className="text-2xl font-heading font-bold text-primary-green mb-4">Impact</h3>
              <p className="text-gray-700">
                Supporting over 500 artisan families across 7 states, preserving traditional crafts, 
                promoting sustainable materials, and contributing to environmental conservation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="scroll-reveal">
            <h2 className="text-4xl font-heading font-bold text-primary-green mb-8 text-center">
              Why Bamboo?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-4">
                <div className="text-3xl">🌱</div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Fast Growing</h4>
                  <p className="text-gray-700">Bamboo grows up to 3 feet per day, making it one of the most renewable resources.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="text-3xl">💪</div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Strong & Durable</h4>
                  <p className="text-gray-700">Stronger than steel in tensile strength, bamboo products last for generations.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="text-3xl">🌍</div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Carbon Negative</h4>
                  <p className="text-gray-700">Bamboo absorbs more CO2 and releases more oxygen than most trees.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="text-3xl">♻️</div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Biodegradable</h4>
                  <p className="text-gray-700">100% natural and biodegradable, leaving no environmental footprint.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
