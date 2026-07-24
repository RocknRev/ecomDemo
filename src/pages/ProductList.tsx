import React from 'react'
import Layout from '../components/Layout/Layout'

const ProductList: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold mb-8">Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="bg-secondary rounded-lg p-4 hover:shadow-lg transition">
              <div className="w-full h-40 bg-muted rounded mb-4 flex items-center justify-center text-muted-foreground">
                Product Image
              </div>
              <h3 className="font-semibold mb-2">Product {i}</h3>
              <p className="text-muted-foreground text-sm mb-4">$99.99</p>
              <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition text-sm">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  )
}

export default ProductList
