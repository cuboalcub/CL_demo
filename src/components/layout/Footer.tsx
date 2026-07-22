export function Footer() {
  return (
    <footer className="border-t border-soft-border">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <p className="text-center text-xs font-sans font-light text-soft-muted">
          &copy; {new Date().getFullYear()} La Mesa
        </p>
      </div>
    </footer>
  )
}
