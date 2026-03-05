import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'

const Products = () => {
  const [filter, setFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const { addToCart } = useCart()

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

  const products = [
    { name: 'Bamboo Chair', price: '₹4,999', category: 'Furniture', description: 'Elegant handcrafted chair', image: '/images/b1.jpg' },
    { name: 'Bamboo Lamp', price: '₹1,499', category: 'Decor', description: 'Ambient lighting solution', image: '/images/b2.jpg' },
    { name: 'Bamboo Basket', price: '₹799', category: 'Utility', description: 'Multi-purpose storage', image: '/images/b3.jpg' },
    { name: 'Bamboo Storage Box', price: '₹1,299', category: 'Utility', description: 'Organize with style', image: '/images/b4.jpg' },
    { name: 'Bamboo Tea Tray', price: '₹899', category: 'Utility', description: 'Perfect for tea time', image: '/images/b5.jpg' },
    { name: 'Bamboo Planter', price: '₹699', category: 'Decor', description: 'Natural plant holder', image: '/images/b6.jpg' },
    { name: 'Bamboo Wall Art', price: '₹2,499', category: 'Decor', description: 'Artistic wall decoration', image: '/images/b7.jpg' },
    { name: 'Bamboo Table', price: '₹6,999', category: 'Furniture', description: 'Sturdy dining table', image: '/images/b8.jpg' },
  ]

  const filteredProducts = products.filter(product => {
    const matchesFilter = filter === 'All' || product.category === filter
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="pt-20">
      <section className="bg-primary-green text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-heading font-bold mb-4">Our Products</h1>
          <p className="text-xl">Discover sustainable bamboo craftsmanship from North-East India</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <div className="flex flex-wrap gap-3">
              {['All', 'Furniture', 'Decor', 'Utility'].map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${
                    filter === category
                      ? 'bg-primary-green text-white shadow-lg'
                      : 'bg-bamboo-beige text-dark-forest hover:bg-accent-gold hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="w-full md:w-auto">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 px-4 py-2 border-2 border-primary-green rounded-full focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <div
                key={index}
                className="scroll-reveal group bg-bamboo-beige rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-primary-green mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-accent-gold">{product.price}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-primary-green text-white px-4 py-2 rounded-full hover:bg-accent-gold transition-all duration-300 hover:shadow-lg"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Products
