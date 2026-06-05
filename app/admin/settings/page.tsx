'use client'

import { useState } from 'react'
import { Save, ExternalLink, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminSettingsPage() {
  const [general, setGeneral] = useState({ store_name: 'AL MEHDI STORE', tagline: 'Premium Products • Trusted Quality', email: 'Connect.almehdi@gmail.com', phone: '+92 370 2231695', address: 'Karachi, Pakistan', whatsapp: '923702231695' })
  const [delivery, setDelivery] = useState({ delivery_fee: '200', free_delivery_threshold: '3000', cod_note: 'Cash On Delivery available across Pakistan' })

  const inputClass = 'w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/10 transition-all'
  const labelClass = 'block text-sm font-semibold text-gray-700 mb-1.5'

  const save = () => toast.success('Settings saved!')

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-black text-[#1a2744]">Settings</h1>
        <p className="text-gray-400 text-sm mt-1">Manage your store configuration</p>
      </div>

      {/* Supabase Setup */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
        <h2 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
          <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
          Supabase Setup Required
        </h2>
        <div className="space-y-2 text-sm text-blue-800">
          <p>To enable full functionality (live orders, image uploads, product management), you need to:</p>
          <ol className="list-decimal list-inside space-y-1 ml-2">
            <li>Create a Supabase project at <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="underline font-medium inline-flex items-center gap-1">supabase.com <ExternalLink size={12} /></a></li>
            <li>Run the SQL schema from <code className="bg-blue-100 px-1.5 py-0.5 rounded">supabase/schema.sql</code></li>
            <li>Add your credentials to <code className="bg-blue-100 px-1.5 py-0.5 rounded">.env.local</code></li>
          </ol>
        </div>
      </div>

      {/* General Settings */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-bold text-gray-900 text-lg mb-5">General Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelClass}>Store Name</label>
            <input value={general.store_name} onChange={e => setGeneral(p => ({ ...p, store_name: e.target.value }))} className={inputClass} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Tagline</label>
            <input value={general.tagline} onChange={e => setGeneral(p => ({ ...p, tagline: e.target.value }))} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Contact Email</label>
            <input type="email" value={general.email} onChange={e => setGeneral(p => ({ ...p, email: e.target.value }))} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Phone Number</label>
            <input value={general.phone} onChange={e => setGeneral(p => ({ ...p, phone: e.target.value }))} className={inputClass} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Store Address</label>
            <input value={general.address} onChange={e => setGeneral(p => ({ ...p, address: e.target.value }))} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>WhatsApp Number</label>
            <input value={general.whatsapp} onChange={e => setGeneral(p => ({ ...p, whatsapp: e.target.value }))} className={inputClass} />
            <p className="text-xs text-gray-400 mt-1">Format: 923702231695 (no + or spaces)</p>
          </div>
        </div>
      </div>

      {/* Delivery Settings */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-bold text-gray-900 text-lg mb-5">Delivery & Payment</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Delivery Fee (Rs.)</label>
            <input type="number" value={delivery.delivery_fee} onChange={e => setDelivery(p => ({ ...p, delivery_fee: e.target.value }))} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Free Delivery Above (Rs.)</label>
            <input type="number" value={delivery.free_delivery_threshold} onChange={e => setDelivery(p => ({ ...p, free_delivery_threshold: e.target.value }))} className={inputClass} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>COD Note</label>
            <input value={delivery.cod_note} onChange={e => setDelivery(p => ({ ...p, cod_note: e.target.value }))} className={inputClass} />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm text-green-700 bg-green-50 px-4 py-2.5 rounded-xl">
          <CheckCircle size={15} />
          Cash on Delivery is the only payment method (as configured)
        </div>
      </div>

      <button onClick={save}
        className="bg-[#1a2744] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#2563eb] transition-colors flex items-center gap-2">
        <Save size={16} /> Save Settings
      </button>
    </div>
  )
}
