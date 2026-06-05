const RESEND_API_URL = 'https://api.resend.com/emails'

export async function sendOrderEmails(order: Record<string, unknown>) {
  const apiKey = process.env.RESEND_API_KEY
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL
  const fromEmail = process.env.ORDER_FROM_EMAIL || 'onboarding@resend.dev'

  if (!apiKey || !adminEmail) {
    console.warn('[AL MEHDI STORE] Email env vars not set — skipping email notification')
    return { success: false, skipped: true }
  }

  const items = (order.items as Array<{ name?: string; product_name?: string; quantity: number }>) || []
  const itemsHtml = items
    .map((item) => `<li>${item.product_name || item.name || 'Product'} × ${item.quantity}</li>`)
    .join('')

  const adminHtml = `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #1a2744; color: white; padding: 20px; border-radius: 12px 12px 0 0; text-align: center;">
        <h2 style="margin: 0; font-size: 22px;">🛒 New COD Order — AL MEHDI STORE</h2>
        <p style="margin: 8px 0 0; opacity: 0.8;">Order #${order.orderNumber || 'N/A'}</p>
      </div>
      <div style="background: #f8f9fa; padding: 24px; border-radius: 0 0 12px 12px;">
        <h3 style="color: #1a2744; margin-top: 0;">Customer Details</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Name</td><td style="padding: 8px 0; font-weight: 600;">${order.full_name}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Phone</td><td style="padding: 8px 0; font-weight: 600;">${order.phone}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px;">City</td><td style="padding: 8px 0; font-weight: 600;">${order.city}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Address</td><td style="padding: 8px 0; font-weight: 600;">${order.address}</td></tr>
          ${order.notes ? `<tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Notes</td><td style="padding: 8px 0;">${order.notes}</td></tr>` : ''}
        </table>
        <h3 style="color: #1a2744;">Order Items</h3>
        <ul style="padding-left: 20px; color: #374151; font-size: 14px; line-height: 1.8;">${itemsHtml}</ul>
        <div style="background: #1a2744; color: white; padding: 16px; border-radius: 8px; text-align: center; margin-top: 16px;">
          <strong>Total: Rs. ${Number(order.total).toLocaleString('en-PK')}</strong> (Cash on Delivery)
        </div>
        <p style="color: #6b7280; font-size: 13px; margin-top: 16px; text-align: center;">
          AL MEHDI STORE | Connect.almehdi@gmail.com | +92 370 2231695
        </p>
      </div>
    </div>
  `

  const requests = [
    fetch(RESEND_API_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: fromEmail,
        to: adminEmail,
        subject: `🛒 New Order #${order.orderNumber} — ${order.full_name} (${order.city})`,
        html: adminHtml,
      }),
    }),
  ]

  if (order.email) {
    const customerHtml = `
      <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: #1a2744; color: white; padding: 20px; border-radius: 12px 12px 0 0; text-align: center;">
          <h2 style="margin: 0;">✅ Order Confirmed!</h2>
          <p style="margin: 8px 0 0; opacity: 0.8;">AL MEHDI STORE</p>
        </div>
        <div style="background: #f8f9fa; padding: 24px; border-radius: 0 0 12px 12px;">
          <p>Dear ${order.full_name},</p>
          <p>Thank you for your order! We've received it and will process it shortly.</p>
          <div style="background: white; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; margin: 16px 0;">
            <p style="margin: 0; font-size: 14px; color: #6b7280;">Order Number</p>
            <p style="margin: 4px 0 0; font-size: 20px; font-weight: 800; color: #1a2744;">${order.orderNumber}</p>
          </div>
          <p style="font-size: 14px; color: #374151;">Your order will be delivered in <strong>2–4 working days</strong>. You'll receive a WhatsApp confirmation from our team soon.</p>
          <p style="font-size: 14px; color: #374151;">For any queries, WhatsApp us at <a href="https://wa.me/923702231695" style="color: #2563eb;">+92 370 2231695</a></p>
          <p style="color: #6b7280; font-size: 13px; text-align: center; margin-top: 24px;">
            AL MEHDI STORE — Premium Products • Trusted Quality<br/>
            Karachi, Pakistan | Mon–Sat: 10 AM – 10 PM
          </p>
        </div>
      </div>
    `
    requests.push(
      fetch(RESEND_API_URL, {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: fromEmail,
          to: order.email,
          subject: `✅ Order Confirmed — #${order.orderNumber} | AL MEHDI STORE`,
          html: customerHtml,
        }),
      })
    )
  }

  await Promise.allSettled(requests)
  return { success: true }
}
