import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { orderService } from '../../services/order.service'
import { OrderStatus } from '../../types/api.types'
import Button from '../../components/ui/Button'
import Skeleton from '../../components/ui/Skeleton'
import { ChevronRight } from 'lucide-react'

export default function AdminOrders() {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | 'ALL'>('ALL')
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null)

  const queryClient = useQueryClient()

  const { data: ordersData, isLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => orderService.getAllOrders(),
  })

  const allOrders = Array.isArray(ordersData) ? ordersData : []

  const updateStatusMutation = useMutation({
    mutationFn: ({ orderId, status }: { orderId: number; status: OrderStatus }) =>
      orderService.updateOrderStatus(orderId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] })
    },
  })

  const orders =
    selectedStatus === 'ALL'
      ? allOrders
      : allOrders.filter((o: any) => o.status === selectedStatus)

  const statuses: OrderStatus[] = [
    OrderStatus.PENDING,
    OrderStatus.PROCESSING,
    OrderStatus.SHIPPED,
    OrderStatus.DELIVERED,
  ]

  return (
    <main className="flex-1 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-foreground mb-8">Manage Orders</h1>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          <Button
            variant={selectedStatus === 'ALL' ? 'primary' : 'outline'}
            onClick={() => setSelectedStatus('ALL')}
          >
            All Orders
          </Button>
          {statuses.map((status) => (
            <Button
              key={status}
              variant={selectedStatus === status ? 'primary' : 'outline'}
              onClick={() => setSelectedStatus(status)}
            >
              {status}
            </Button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-2">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-24" />
            ))
          ) : orders && orders.length > 0 ? (
            orders.map((order: any) => (
              <div
                key={order.id}
                className="bg-card rounded-lg border border-border overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedOrder(expandedOrder === order.id ? null : order.id)
                  }
                  className="w-full p-4 flex items-center justify-between hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-left">
                      <p className="font-semibold text-foreground">Order #{order.id}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="hidden md:block">
                      <p className="text-sm text-muted-foreground">Customer</p>
                      <p className="font-medium text-foreground">
                        {order.customerName || 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total</p>
                      <p className="font-semibold text-foreground">
                        ${order.total?.toFixed(2) || '0.00'}
                      </p>
                    </div>
                    <div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'COMPLETED'
                            ? 'bg-green-100 text-green-800'
                            : order.status === 'SHIPPED'
                              ? 'bg-blue-100 text-blue-800'
                              : order.status === 'PROCESSING'
                                ? 'bg-purple-100 text-purple-800'
                                : order.status === 'PENDING'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-muted-foreground transition-transform ${
                      expandedOrder === order.id ? 'rotate-90' : ''
                    }`}
                  />
                </button>

                {expandedOrder === order.id && (
                  <div className="border-t border-border p-4 bg-muted/50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="font-semibold text-foreground mb-4">
                          Order Details
                        </h3>
                        <div className="space-y-2 text-sm">
                          <p>
                            <span className="text-muted-foreground">Order ID:</span>{' '}
                            <span className="font-medium">#{order.id}</span>
                          </p>
                          <p>
                            <span className="text-muted-foreground">Status:</span>{' '}
                            <span className="font-medium">{order.status}</span>
                          </p>
                          <p>
                            <span className="text-muted-foreground">Total:</span>{' '}
                            <span className="font-medium">
                              ${order.total?.toFixed(2) || '0.00'}
                            </span>
                          </p>
                          <p>
                            <span className="text-muted-foreground">Created:</span>{' '}
                            <span className="font-medium">
                              {new Date(order.createdAt).toLocaleString()}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold text-foreground mb-4">
                          Shipping Address
                        </h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p>{order.shippingAddress?.street}</p>
                          <p>
                            {order.shippingAddress?.city},{' '}
                            {order.shippingAddress?.state}{' '}
                            {order.shippingAddress?.zipCode}
                          </p>
                          <p>{order.shippingAddress?.country}</p>
                        </div>
                      </div>
                    </div>

                    {/* Items */}
                    {order.items && order.items.length > 0 && (
                      <div className="mb-6">
                        <h3 className="font-semibold text-foreground mb-4">
                          Order Items
                        </h3>
                        <div className="space-y-2">
                          {order.items.map((item: any, idx: number) => (
                            <div
                              key={idx}
                              className="flex justify-between text-sm pb-2 border-b border-border"
                            >
                              <div>
                                <p className="font-medium text-foreground">
                                  {item.productName}
                                </p>
                                <p className="text-muted-foreground">
                                  Qty: {item.quantity}
                                </p>
                              </div>
                              <p className="font-medium">
                                ${(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Update Status */}
                    <div>
                      <h3 className="font-semibold text-foreground mb-4">
                        Update Status
                      </h3>
                      <div className="flex gap-2 flex-wrap">
                        {statuses.map((status) => (
                          <Button
                            key={status}
                            variant={
                              order.status === status ? 'primary' : 'outline'
                            }
                            size="sm"
                            onClick={() =>
                              updateStatusMutation.mutate({
                                orderId: order.id,
                                status,
                              })
                            }
                            disabled={updateStatusMutation.isPending}
                          >
                            {status}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No orders found
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
