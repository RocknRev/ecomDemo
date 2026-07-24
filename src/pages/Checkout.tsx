import React from 'react'

const Checkout: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-lg p-8">
            <h2 className="text-xl font-semibold mb-6">Shipping Address</h2>
            {/* Address form will go here */}
            <p className="text-muted-foreground">Shipping address form</p>
          </div>
        </div>
        <div className="bg-secondary rounded-lg p-6 h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Tax</span>
              <span>$0.00</span>
            </div>
          </div>
          <div className="border-t border-border pt-4 flex justify-between font-semibold mb-4">
            <span>Total</span>
            <span>$0.00</span>
          </div>
          <button disabled className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 transition font-semibold">
            Place Order
          </button>
        </div>
      </div>
    </div>
  )
}

export default Checkout
