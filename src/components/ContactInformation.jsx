import { AtSign, Building2, Link, MapPin, Phone } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

function WhatsAppIcon({ size = 19, ...props }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.53 0 .18 5.35.18 11.92c0 2.1.55 4.14 1.6 5.95L.08 24l6.28-1.65a11.9 11.9 0 0 0 5.73 1.46h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.5-8.41Zm-8.42 18.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.24c0-5.47 4.45-9.92 9.92-9.92a9.84 9.84 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.92 9.92Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.71.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" /></svg>
}

const contactItems = [
  { title: 'Email Us', text: 'sales@constrochemrpl.com', href: 'mailto:sales@constrochemrpl.com', Icon: AtSign },
  { title: 'Call Us', text: '+91 82910 05588', href: 'tel:+918291005588', Icon: Phone },
  { title: 'WhatsApp', text: '+91 82910 05588', href: 'https://wa.me/918291005588', Icon: WhatsAppIcon },
  { title: 'Our Office', text: 'Plot No. 96, D’Souza Cottage, Prabhat Colony, Road No. 7, Behind Vijaya Bhavan CHS, Santacruz East, Mumbai, Mumbai Suburban, Maharashtra 400055', Icon: MapPin },
]

function ContactInformation() {
  const reduceMotion = useReducedMotion()
  return (
    <section aria-labelledby="get-in-touch-heading" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <motion.div initial={reduceMotion ? false : { opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#348921]">We’re here to help</p>
          <h2 id="get-in-touch-heading" className="text-3xl font-semibold tracking-[-0.04em] text-[#348921] sm:text-4xl">Get In <span className="text-[#348921]">Touch</span></h2>
          <p className="mt-5 max-w-[520px] text-sm leading-7 text-[#348921] sm:text-base">We are always happy to assist you. Reach out to our team for product inquiries, technical support, quotations or any other information. Our experts will get back to you promptly.</p>
          <div className="mt-7 flex items-center gap-3 border-t border-[#348921]/20 pt-5">
            <span className="flex size-11 items-center justify-center rounded-full bg-white text-[#348921]"><Link size={19} aria-hidden="true" /></span>
            <div><p className="text-xs font-semibold text-[#348921]">Follow Us</p><p className="mt-1 text-xs text-[#348921]">Company LinkedIn URL not configured</p></div>
          </div>
        </motion.div>
        <div className="grid gap-3 sm:grid-cols-2">
          {contactItems.map(({ title, text, href, Icon }, index) => {
            const content = <><span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#348921]"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span><span className="min-w-0"><span className="block text-xs font-semibold text-[#348921]">{title}</span><span className="mt-1.5 block text-xs leading-5 text-[#348921]">{text}</span></span></>
            return <motion.div key={title} initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.06 }} className="flex min-h-[112px] items-start gap-3 rounded-2xl border border-[#348921]/20 bg-[#FFFFFF] p-4 sm:p-5">{href ? <a href={href} className="flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-[#348921]">{content}</a> : content}</motion.div>
          })}
        </div>
      </div>
    </section>
  )
}

export default ContactInformation

