import './App.css'
import Cart from './components/Cart'
import ProductList from './components/ProductList'
import SearchFilter from './components/SearchFilter'

function App() {

  return (
    <>
      <div>
        <h1>🛍 E-Commerce Store</h1>
        <ProductList />
        <Cart />
        <SearchFilter />
      </div>
    </>
  )
}

export default App
