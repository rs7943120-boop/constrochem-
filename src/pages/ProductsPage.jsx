import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductsHero from '../components/ProductsHero'
import Products from '../components/Products'
import ProductCTA from '../components/ProductCTA'

function ProductsPage() {
  return (
    <>
      <Navbar activeSection="products" />
      <main>
        <ProductsHero />
        <Products catalogue />
        <ProductCTA />
      </main>
      <Footer />
    </>
  )
}

export default ProductsPage

