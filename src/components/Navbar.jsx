
import { useState } from 'react'
import logo from '../assets/logo.png'
import { siteUrl } from '../siteUrl'

import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  Search,
  X,
  ShieldCheck,
  Globe2,
} from 'lucide-react'

const links = [
  { label: 'Home', href: siteUrl('/#home'), id: 'home' },
  { label: 'About Us', href: siteUrl('/about'), id: 'about' },
  {
    label: 'Products',
    href: siteUrl('/products'),
    id: 'products',
  },
  {
    label: 'Industries',
    href: siteUrl('/industries'),
    id: 'industries',
  },
  {
    label: 'Our Strength',
    href: siteUrl('/#strength'),
    id: 'strength',
  },
  {
    label: 'Sustainability',
    href: siteUrl('/sustainability'),
    id: 'sustainability',
  },
]

const whatsappMessage = encodeURIComponent('Hello Constrochem, I’m interested in your products and would like to discuss my requirements. Please contact me.')

function WhatsAppMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-current"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.53 0 .18 5.35.18 11.92c0 2.1.55 4.14 1.6 5.95L.08 24l6.28-1.65a11.9 11.9 0 0 0 5.73 1.46h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.5-8.41Zm-8.42 18.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.24c0-5.47 4.45-9.92 9.92-9.92a9.84 9.84 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.92 9.92Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.71.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" /></svg>
}

export default function Navbar({
  activeSection = 'home',
  onSectionChange = () => {},
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const closeMenus = () => {
    setMenuOpen(false)
    setSearchOpen(false)
  }

  const selectLink = (id) => {
    onSectionChange(id)
    closeMenus()
  }

  const handleNavLinkClick = (event, link) => {
    if (link.id === 'strength') {
      const homePath = new URL(siteUrl('/'), window.location.origin).pathname.replace(/\/$/, '')
      const currentPath = window.location.pathname.replace(/\/$/, '')
      const target = document.getElementById('strength')

      event.preventDefault()

      if (homePath === currentPath && target) {
        window.history.replaceState(null, '', `${window.location.pathname}#strength`)
        window.requestAnimationFrame(() => {
          document.getElementById('strength')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          })
        })
      } else {
        window.location.assign(siteUrl('/#strength'))
      }
    }

    selectLink(link.id)
  }

  const handleSearch = (event) => {
    event.preventDefault()

    const query = searchQuery.trim()
    if (!query) return

    window.location.href = `${siteUrl('/products')}?search=${encodeURIComponent(query)}#products`
    closeMenus()
  }

  const navLinkClass = (id) =>
    `group relative inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-2.5 text-[12px] font-semibold tracking-[-0.015em] transition-all duration-200 xl:px-3 xl:text-[13px] ${
      activeSection === id
        ? 'bg-emerald-50 text-[#348921]'
        : 'text-[#263746] hover:bg-slate-50 hover:text-[#348921]'
    }`

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-[0_3px_18px_rgba(16,43,58,0.035)] backdrop-blur-xl"
      onKeyDown={(event) => {
        if (event.key === 'Escape') closeMenus()
      }}
    >
      {/* Brand accent */}
      <div className="h-[3px] bg-gradient-to-r from-[#348921] via-[#72B85C] to-[#348921]" />

      {/* Main navbar */}
      <div className="mx-auto flex min-h-[76px] max-w-[1720px] items-center justify-between gap-2 px-3 min-[400px]:px-4 sm:min-h-[88px] sm:px-6 lg:px-8 xl:min-h-[94px] xl:px-10 2xl:px-14">

        {/* Logo */}
        <a
          href={siteUrl('/')}
          onClick={() => selectLink('home')}
          aria-label="Constrochem home"
          className="group flex min-w-0 shrink items-center"
        >
          <img
            src={logo}
            alt="Constrochem Resource Pvt Ltd"
            className="block h-[49px] w-auto max-w-[172px] object-contain object-left transition-transform duration-300 group-hover:scale-[1.02] min-[400px]:h-[54px] min-[400px]:max-w-[190px] sm:h-[65px] sm:max-w-[230px] lg:h-[72px] lg:max-w-[260px] xl:h-[76px] xl:max-w-[275px]"
          />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(event) => handleNavLinkClick(event, link)}
              className={navLinkClass(link.id)}
            >
              {link.label}
              <span
                className={[
                  'absolute bottom-1 left-3 right-3 h-[2px] origin-left rounded-full bg-[#348921] transition-transform duration-200',
                  activeSection === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                ].join(' ')}
              />
            </a>
          ))}

          <a
            href={siteUrl('/contact')}
            onClick={() => selectLink('contact')}
            className={navLinkClass('contact')}
          >
            Contact Us
            <ArrowUpRight size={13} />
          </a>
        </nav>

        {/* Desktop search and contact */}
        <div className="hidden shrink-0 items-center gap-2 2xl:flex">
          <button
            type="button"
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((current) => !current)}
            className="flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-[#348921]"
          >
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>

          <a
            href={siteUrl('/contact')}
            onClick={() => selectLink('contact')}
            className="group inline-flex items-center gap-2 rounded-full bg-[#348921] py-1.5 pl-4 pr-1.5 text-[12px] font-bold text-white shadow-[0_6px_18px_rgba(52,137,33,0.18)] transition hover:-translate-y-0.5 hover:bg-[#286E1B] hover:shadow-lg"
          >
            Get In Touch
            <span className="flex size-8 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </div>

        {/* Mobile and tablet actions */}
        <div className="flex shrink-0 items-center gap-1 xl:hidden">
          <button
            type="button"
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen((current) => !current)
              setMenuOpen(false)
            }}
            className="flex size-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-emerald-50 hover:text-[#348921] sm:size-11"
          >
            {searchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMenuOpen((current) => !current)
              setSearchOpen(false)
            }}
            className="flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#102B3A] transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-[#348921] sm:size-11"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Search panel */}
      {searchOpen && (
        <form
          role="search"
          onSubmit={handleSearch}
          className="border-t border-slate-100 bg-slate-50 px-3 py-4 sm:px-6 sm:py-5"
        >
          <div className="mx-auto flex max-w-2xl items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 shadow-sm transition focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-500/10 sm:gap-3 sm:px-4">
            <Search size={18} className="shrink-0 text-[#348921]" />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products and solutions..."
              aria-label="Search products"
              className="min-w-0 flex-1 bg-transparent py-3.5 text-sm text-[#102B3A] outline-none placeholder:text-slate-400"
            />

            <button
              type="submit"
              className="shrink-0 rounded-lg bg-[#348921] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#286E1B] sm:px-4"
            >
              Search
            </button>
          </div>
        </form>
      )}

      {/* Responsive mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-82px)] overflow-y-auto overscroll-contain border-t border-slate-100 bg-white px-4 pb-5 pt-2 shadow-[0_20px_35px_rgba(16,43,58,0.10)] sm:px-7 xl:hidden"
        >
          <div className="mx-auto max-w-2xl">

            {links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(event) => handleNavLinkClick(event, link)}
                className={[
                  'flex min-h-12 items-center border-b border-slate-100 py-3 text-sm font-semibold transition',
                  activeSection === link.id ? 'text-[#348921]' : 'text-[#263746] hover:text-[#348921]',
                ].join(' ')}
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteUrl('/contact')}
              onClick={() => selectLink('contact')}
              className="group mt-4 flex min-h-[52px] items-center justify-between gap-3 rounded-2xl bg-[#348921] px-4 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(52,137,33,0.18)] transition hover:bg-[#286E1B]"
            >
              <span>Get In Touch</span>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 transition group-hover:translate-x-1">
                <ArrowRight size={17} />
              </span>
            </a>

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-[#348921]">
                <ShieldCheck size={20} />
              </span>

              <div className="min-w-0">
                <p className="text-xs font-bold text-[#102B3A]">
                  Industrial expertise
                </p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500">
                  Engineered solutions for modern industries.
                </p>
              </div>

              <Globe2 size={19} className="ml-auto shrink-0 text-[#348921]" />
            </div>
          </div>
        </nav>
      )}

      <a
        href={`https://wa.me/918291005588?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Constrochem on WhatsApp"
        title="Chat with us on WhatsApp"
        className="group fixed bottom-5 left-5 z-[60] inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(16,43,58,.24)] ring-1 ring-white/70 transition duration-200 hover:-translate-y-1 hover:bg-[#1FBD5B] hover:shadow-[0_12px_30px_rgba(16,43,58,.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#348921] sm:bottom-7 sm:left-7 sm:size-16"
      >
        <WhatsAppMark />
        <span className="pointer-events-none absolute right-[calc(100%+10px)] whitespace-nowrap rounded-full bg-[#102B3A] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">Chat with us</span>
      </a>
    </header>
  )
}
