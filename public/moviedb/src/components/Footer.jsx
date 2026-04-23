export default function Footer() {
  return (
    <footer className="border-t border-outline-variant/15 mt-20 py-10 text-center">
      <p className="font-display font-bold text-gradient text-lg mb-4">MovieDB</p>
      <div className="flex justify-center gap-6 text-sm text-on-surface-variant mb-4">
        <a href="#" className="hover:text-primary-container transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-primary-container transition-colors">Terms of Service</a>
        <a href="#" className="hover:text-primary-container transition-colors">Contact</a>
      </div>
      <p className="text-xs text-on-surface-variant/50">
        © {new Date().getFullYear()} MovieDB. The Digital Curator.
      </p>
    </footer>
  )
}
