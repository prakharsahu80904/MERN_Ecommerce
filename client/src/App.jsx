
import { useState } from 'react'
import './App.css'
import products from './data/products.js'

function App() {
  const [search, setSearch] = useState('')

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <nav className="navbar">
        <h2 className="logo">ShopEase</h2>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>Search</button>
        </div>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/">Products</a>
          <a href="/">Login</a>
          <a href="/">Cart 🛒</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Discover amazing products at amazing prices.</p>
        <button>Shop Now</button>
      </section>

      <section className="categories">
        <h2>Shop By Category</h2>
        <div className="category-list">
          <div>Electronics</div>
          <div>Fashion</div>
          <div>Footwear</div>
          <div>Accessories</div>
        </div>
      </section>

      <section className="products">
        <h2>Featured Products</h2>
        <p>Our popular shopping picks</p>

        <div className="product-list">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>{product.category}</p>
                <h4>₹{product.price}</h4>
                <button>Add to Cart</button>
              </div>
            ))
          ) : (
            <p>No products found!</p>
          )}
        </div>
      </section>

      <footer>
        <h3>ShopEase</h3>
        <p>Your one-stop online shopping destination.</p>
        <p>© 2026 ShopEase. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
