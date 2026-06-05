export default function PoliciesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <article className="prose-policy">
        {children}
      </article>
    </div>
  )
}
