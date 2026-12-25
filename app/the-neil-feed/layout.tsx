export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <article className="mx-auto prose px-6 py-8 prose-zinc dark:prose-invert">
      {children}
    </article>
  )
}
