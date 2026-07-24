import React from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout/Layout'
import { ArrowRight } from 'lucide-react'

const Landing: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Shop Premium Products at Great Prices
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Discover our curated collection of high-quality products. Fast shipping, easy returns, and excellent customer support.
            </p>
            <div className="flex gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition font-semibold"
              >
                Shop Now
                <ArrowRight size={20} />
              </Link>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border hover:bg-secondary rounded-lg transition font-semibold"
              >
                Learn More
              </a>
            </div>
          </div>
          <div className="bg-secondary rounded-lg h-96 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <p className="text-5xl mb-2">🛍️</p>
              <p>Featured Image</p>
            </div>
          </div>
        </div>

        {/* Featured Categories */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Link
                key={i}
                to="/products"
                className="bg-secondary rounded-lg p-8 hover:shadow-lg transition cursor-pointer group"
              >
                <div className="text-center">
                  <p className="text-4xl mb-4">📦</p>
                  <h3 className="text-xl font-semibold mb-2 group-hover:underline">Category {i}</h3>
                  <p className="text-muted-foreground">Explore our selection</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Why Shop With Us */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8">Why Shop With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-border rounded-lg">
              <p className="text-3xl mb-4">✨</p>
              <h3 className="text-xl font-semibold mb-2">Quality Products</h3>
              <p className="text-muted-foreground">Carefully selected items to ensure satisfaction</p>
            </div>
            <div className="p-6 border border-border rounded-lg">
              <p className="text-3xl mb-4">🚚</p>
              <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
              <p className="text-muted-foreground">Quick and reliable delivery to your door</p>
            </div>
            <div className="p-6 border border-border rounded-lg">
              <p className="text-3xl mb-4">💯</p>
              <h3 className="text-xl font-semibold mb-2">Satisfaction Guaranteed</h3>
              <p className="text-muted-foreground">Easy returns and full refunds if needed</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-primary text-primary-foreground rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="mb-6 text-primary-foreground/80">Browse our latest collection and find your favorite items</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary-foreground text-primary rounded-lg hover:opacity-90 transition font-semibold"
          >
            Explore Products
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </Layout>
  )
}

export default Landing
