import { Pencil } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-mist/10 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full border border-ochre/50 flex items-center justify-center">
            <Pencil size={13} className="text-ochre" />
          </div>
          <span className="font-accent text-xl text-blush">SK Arts</span>
        </div>

        <nav className="flex gap-6">
          {['Home', 'Gallery', 'Services', 'Contact'].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-body text-xs text-mist/40 hover:text-ochre transition-colors tracking-wider uppercase"
            >
              {link}
            </a>
          ))}
        </nav>

        <p className="font-body text-xs text-mist/30">
          © {new Date().getFullYear()} SK Arts. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
