import React from 'react'
import { useParams } from 'react-router-dom'
import Layout from '../components/Layout/Layout'

const ProductDetail: React.FC = () => {
  const { slug } = useParams()

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-secondary rounded-lg h-96 flex items-center justify-center text-muted-foreground">
            Product Image
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-4">Product: {slug}</h1>
            <p className="text-xl font-semibold mb-4">$99.99</p>
            <p className="text-muted-foreground mb-6">Product description goes here</p>
            <div className="space-y-4">
              <div className="flex gap-4 items-center">
                <label className="text-sm font-medium">Quantity:</label>
                <input type="number" defaultValue="1" min="1" className="w-20 px-3 py-2 border border-border rounded-lg" />
              </div>
              <button className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition font-semibold">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default ProductDetail
