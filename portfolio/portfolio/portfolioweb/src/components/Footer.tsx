export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-text-secondary sm:px-6 lg:px-8">
      <p>&copy; {new Date().getFullYear()} Manfaat Hisham</p>
      <a href="#home" className="transition-colors hover:text-text-primary focus-ring">
        Back to top ↑
      </a>
    </footer>
  )
}
