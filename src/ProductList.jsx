import { useDispatch, useSelector } from 'react-redux'
import { addItem } from './CartSlice.jsx'
import Navbar from './Navbar.jsx'

const plants = [
  { id: 1, name: 'Snake Plant', category: 'Easy Care', price: 18, thumbnail: 'https://images.unsplash.com/photo-1593482892290-f54927ae2b7a?auto=format&fit=crop&w=500&q=80' },
  { id: 2, name: 'Spider Plant', category: 'Easy Care', price: 16, thumbnail: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=500&q=80' },
  { id: 3, name: 'ZZ Plant', category: 'Easy Care', price: 22, thumbnail: 'https://images.unsplash.com/photo-1637967886160-fd78c9c3cbb9?auto=format&fit=crop&w=500&q=80' },
  { id: 4, name: 'Monstera', category: 'Tropical', price: 28, thumbnail: 'https://images.unsplash.com/photo-1614594575810-ebe2eaf56324?auto=format&fit=crop&w=500&q=80' },
  { id: 5, name: 'Majesty Palm', category: 'Tropical', price: 30, thumbnail: 'https://images.unsplash.com/photo-1600411832986-5a4477b64a1c?auto=format&fit=crop&w=500&q=80' },
  { id: 6, name: 'Bird of Paradise', category: 'Tropical', price: 34, thumbnail: 'https://images.unsplash.com/photo-1542629460-9d2b7c1840f3?auto=format&fit=crop&w=500&q=80' },
  { id: 7, name: 'Aloe Vera', category: 'Succulents', price: 14, thumbnail: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=500&q=80' },
  { id: 8, name: 'Echeveria', category: 'Succulents', price: 12, thumbnail: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=500&q=80' },
  { id: 9, name: 'String of Pearls', category: 'Succulents', price: 20, thumbnail: 'https://images.unsplash.com/photo-1597305877032-1d8d03e0f5f9?auto=format&fit=crop&w=500&q=80' },
]

function ProductList() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)

  const categories = ['Easy Care', 'Tropical', 'Succulents']

  return (
    <>
      <Navbar />
      <main className="products-page">
        <h1>Our Houseplants</h1>
        {categories.map((category) => (
          <section className="category-section" key={category}>
            <h2>{category}</h2>
            <div className="product-grid">
              {plants.filter((plant) => plant.category === category).map((plant) => {
                const inCart = cartItems.some((item) => item.id === plant.id)
                return (
                  <article className="product-card" key={plant.id}>
                    <img src={plant.thumbnail} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p className="price">${plant.price}</p>
                    <button
                      type="button"
                      disabled={inCart}
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {inCart ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </article>
                )
              })}
            </div>
          </section>
        ))}
      </main>
    </>
  )
}

export default ProductList
