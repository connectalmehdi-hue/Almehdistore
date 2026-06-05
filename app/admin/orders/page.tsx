'use client'

import { motion } from 'framer-motion'
import { ShoppingBag, Clock, CheckCircle, Truck, XCircle, RefreshCw } from 'lucide-react'

const statusConfig = {
  pending: { label: 'Pending', icon: Clock, color: 'bg-amber-100 text-amber-700' },
  confirmed: { label: 'Confirmed', icon: CheckCircle, color: 'bg-blue-100 text-blue-700' },
  shipped: { label: 'Shipped', icon: Truck, color: 'bg-purple-100 text-purple-700' },
  delivered: { label: 'Delivered', icon: CheckCircle, color: 'bg-green-100 text-green-700' },
  cancelled: { label: 'Cancelled', icon: XCircle, color: 'bg-red-100 text-red-700' },
}

// Demo orders for UI preview
const DEMO_ORDERS = [
  { id: 'ord-1', order_number: 'AM-LX3K-F2A1', customer_name: 'Ahmed Khan', customer_phone: '+92 370 2231695', city: 'Karachi', total: 4498, status: 'pending', created_at: new Date().toISOString(), items: [{ product_name: 'Arctic Air Cooler Pro', quantity: 2, price: 2299 }] },
  { id: 'ord-2', order_number: 'AM-MZ7P-Q9B3', customer_name: 'Sara Malik', customer_phone: '+92 321 9876543', city: 'Karachi', total: 2099, status: 'confirmed', created_at: new Date(Date.now() - 3600000).toISOString(), items: [{ product_name: 'Aroma Humidifier', quantity: 1, price: 2099 }] },
  { id: 'ord-3', order_number: 'AM-RN2X-H7C8', customer_name: 'Usman Arif', customer_phone: '+92 333 5551234', city: 'Islamabad', total: 6997, status: 'shipped', created_at: new Date(Date.now() - 86400000).toISOString(), items: [{ product_name: 'Deep Tissue Massage Gun', quantity: 1, price: 3999 }, { product_name: 'LED Desk Lamp', quantity: 1, price: 1899 }] },
]

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#1a2744]">Orders</h1>
        <p className="text-gray-400 text-sm mt-1">Manage customer orders</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Orders', value: DEMO_ORDERS.length, color: 'text-gray-900' },
          { label: 'Pending', value: DEMO_ORDERS.filter(o => o.status === 'pending').length, color: 'text-amber-600' },
          { label: 'Shipped', value: DEMO_ORDERS.filter(o => o.status === 'shipped').length, color: 'text-purple-600' },
          { label: 'Delivered', value: DEMO_ORDERS.filter(o => o.status === 'delivered').length, color: 'text-green-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5">
            <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Orders list */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-gray-50">
          <h2 className="font-bold text-gray-900">Recent Orders</h2>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <RefreshCw size={14} />
            <span>Connect Supabase for live orders</span>
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {DEMO_ORDERS.map((order, i) => {
            const status = statusConfig[order.status as keyof typeof statusConfig]
            const StatusIcon = status.icon
            return (
              <motion.div key={order.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.08 }}
                className="p-5 hover:bg-gray-50 transition-colors">
                <div className="flex flex-wrap items-start gap-4 justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500 shrink-0">
                      <ShoppingBag size={18} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-bold text-gray-900 text-sm">{order.order_number}</p>
                        <span className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${status.color}`}>
                          <StatusIcon size={11} /> {status.label}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 font-medium">{order.customer_name}</p>
                      <p className="text-xs text-gray-400">{order.customer_phone} · {order.city}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {order.items.map((item, j) => (
                          <span key={j} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                            {item.product_name} ×{item.quantity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-gray-900">Rs. {order.total.toLocaleString()}</p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(order.created_at).toLocaleDateString('en-PK')}</p>

                    <select defaultValue={order.status} onChange={() => {}}
                      className="mt-2 text-xs border border-gray-200 rounded-lg px-2 py-1.5 outline-none focus:border-[#2563eb] bg-white">
                      {Object.entries(statusConfig).map(([key, val]) => (
                        <option key={key} value={key}>{val.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-amber-700">
        <strong>💡 Live Orders:</strong> Connect your Supabase database to see real customer orders, update statuses, and manage your store in real time. See the <code className="bg-amber-100 px-1 py-0.5 rounded">README.md</code> for setup instructions.
      </div>
    </div>
  )
}
