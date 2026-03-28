import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200/20 bg-background py-10 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <Link href="/" className="inline-block mb-4">
          <span className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 font-poppins">
            Zate Online Store
          </span>
        </Link>
        <p className="text-sm text-foreground/60 mb-6">
          The ultimate multi-vendor eCommerce experience.
        </p>
        <div className="flex justify-center gap-6 text-sm text-foreground/60">
          <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
          <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
          <Link href="/contact" className="hover:text-foreground transition-colors">Contact Us</Link>
        </div>
        <p className="mt-8 text-xs text-foreground/40">
          &copy; {new Date().getFullYear()} Zate. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
