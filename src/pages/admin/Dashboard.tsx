import { useQuery } from '@tanstack/react-query'
import { orderService } from '../../services/order.service'
import { Skeleton } from '../../components/ui/Skeleton'
import { BarChart3, ShoppingCart, TrendingUp, Users } from 'lucide-react'

export default function AdminDashboard() {
  const { data: ordersData, isLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => orderService.getAllOrders(),
  })

  const orders = Array.isArray(ordersData) ? ordersData : []
  const totalOrders = orders.length || 0
  const totalRevenue = orders.reduce((sum: number, order: any) => sum + (order.total || 0), 0) || 0

  return (
    <main className="flex-1 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-foreground mb-8">Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))
          ) : (
            <>
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Orders</p>
                    <p className="text-3xl font-bold text-foreground">{totalOrders}</p>
                  </div>
                  <ShoppingCart className="w-8 h-8 text-primary opacity-50" />
                </div>
              </div>

              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Revenue</p>
                    <p className="text-3xl font-bold text-foreground">
                      ${totalRevenue.toFixed(2)}
                    </p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-primary opacity-50" />
                </div>
              </div>

              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Pending Orders</p>
                    <p className="text-3xl font-bold text-foreground">
                      {orders?.filter((o: any) => o.status === 'PENDING').length || 0}
                    </p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-primary opacity-50" />
                </div>
              </div>

              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Completed Orders</p>
                    <p className="text-3xl font-bold text-foreground">
                      {orders?.filter((o: any) => o.status === 'COMPLETED').length || 0}
                    </p>
                  </div>
                  <Users className="w-8 h-8 text-primary opacity-50" />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Recent Orders */}
        <div className="bg-card rounded-lg border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-semibold text-foreground">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">
                    Order ID
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="border-b border-border">
                      <td colSpan={4} className="px-6 py-4">
                        <Skeleton className="h-4" />
                      </td>
                    </tr>
                  ))
                ) : orders && orders.length > 0 ? (
                  orders.slice(0, 10).map((order: any) => (
                    <tr key={order.id} className="border-b border-border hover:bg-muted">
                      <td className="px-6 py-4 text-sm text-foreground">
                        #{order.id}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            order.status === 'COMPLETED'
                              ? 'bg-green-100 text-green-800'
                              : order.status === 'PENDING'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        ${order.total?.toFixed(2) || '0.00'}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-muted-foreground">
                      No orders found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  )
}
