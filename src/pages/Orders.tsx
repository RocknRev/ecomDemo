import React from 'react'

const Orders: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      <div className="bg-card border border-border rounded-lg p-8 text-center">
        <p className="text-muted-foreground mb-4">You haven&apos;t placed any orders yet</p>
        <a href="/products" className="text-primary hover:underline">
          Start Shopping
        </a>
      </div>
    </div>
  )
}

export default Orders
