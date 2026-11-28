
import { useState } from 'react'
import {
  Globe2,
  FlaskConical,
  Send,
  CheckCircle2,
  User,
  Building2,
  Mail,
  Phone,
  MessageSquare,
} from 'lucide-react'

const initialForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  product: '',
  message: '',
}

function Expertise() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const subject = encodeURIComponent(
      `Chemical Enquiry - ${form.company || form.name}`
    )

    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
        `Company: ${form.company}\n` +
        `Email: ${form.email}\n` +
        `Phone: ${form.phone}\n` +
        `Product Interest: ${form.product}\n\n` +
        `Requirement:\n${form.message}`
    )

    // Opens the visitor's default email application.
    // Replace this with your backend/API when available.
    window.location.href =
      `mailto:sales@constrochemrpl.com?subject=${subject}&body=${body}`

    setSubmitted(true)
  }

  const inputClass =
    'w-full rounded-lg border border-gray-200 bg-[#F8FAF8] px-4 py-3 text-sm text-[#102B3A] outline-none transition placeholder:text-gray-400 focus:border-[#348921] focus:bg-white focus:ring-2 focus:ring-[#348921]/10'

  return (
    <section
      id="expertise"
      className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
       

        {/* Expertise cards */}
      

        {/* Contact and enquiry area */}
        <div
          id="contact"
          className="mt-16 grid scroll-mt-24 grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_20px_60px_rgba(16,43,58,0.07)] lg:mt-20 lg:grid-cols-[0.85fr_1.15fr]"
        >
          {/* Left information panel */}
          <div className="relative isolate overflow-hidden bg-[#102B3A] p-7 text-white sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-[#348921]/25 blur-3xl"
            />

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8D991]">
              Let's Connect
            </p>

            <h3 className="mt-4 max-w-md text-3xl font-semibold leading-tight sm:text-4xl">
              Let's Discuss Your Chemical Requirements
            </h3>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
              Looking for specialty chemicals or a dependable
              sourcing partner? Share your requirements with
              our team to start a business enquiry.
            </p>

            <div className="mt-9 space-y-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#A8D991]">
                  <FlaskConical size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Product Enquiries
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/60">
                    Specialty and semi-specialty chemicals
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#A8D991]">
                  <Globe2 size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Sourcing & Distribution
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/60">
                    Discuss your industrial supply requirements
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#A8D991]">
                  <MessageSquare size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Business Partnerships
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/60">
                    Connect with us for your business needs
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-white/15 pt-6">
              <p className="text-xs leading-6 text-white/55">
                Constrochem Resource Pvt. Ltd.
                <br />
                Your partner for chemical sourcing and distribution.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="p-6 sm:p-9 lg:p-12">
            <div className="mb-7">
              <h3 className="text-2xl font-bold text-[#102B3A]">
                Send an Enquiry
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Fill in your details and tell us what you need.
              </p>
            </div>

            {submitted && (
              <div
                role="status"
                className="mb-5 flex items-start gap-3 rounded-lg border border-[#348921]/20 bg-[#F0F8ED] p-4 text-sm text-[#286E1B]"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0"
                />

                <p>
                  Your email application should open with your
                  enquiry details. Please send the email to
                  complete your enquiry.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="mb-2 block text-xs font-semibold text-[#102B3A]"
                  >
                    Full Name *
                  </label>

                  <div className="relative">
                    <User
                      size={17}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="enquiry-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className={`${inputClass} pl-10`}
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-company"
                    className="mb-2 block text-xs font-semibold text-[#102B3A]"
                  >
                    Company Name *
                  </label>

                  <div className="relative">
                    <Building2
                      size={17}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="enquiry-company"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      className={`${inputClass} pl-10`}
                      placeholder="Your company"
                      autoComplete="organization"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="mb-2 block text-xs font-semibold text-[#102B3A]"
                  >
                    Business Email *
                  </label>

                  <div className="relative">
                    <Mail
                      size={17}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className={`${inputClass} pl-10`}
                      placeholder="name@company.com"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="mb-2 block text-xs font-semibold text-[#102B3A]"
                  >
                    Phone Number *
                  </label>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      className={`${inputClass} pl-10`}
                      placeholder="Your contact number"
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-product"
                  className="mb-2 block text-xs font-semibold text-[#102B3A]"
                >
                  Product / Industry of Interest *
                </label>

                <select
                  id="enquiry-product"
                  name="product"
                  value={form.product}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select an option</option>
                  <option value="Specialty Chemicals">
                    Specialty Chemicals
                  </option>
                  <option value="Waxes">
                    Waxes
                  </option>
                  <option value="Paints & Coatings">
                    Paints & Coatings
                  </option>
                  <option value="Printing Inks">
                    Printing Inks
                  </option>
                  <option value="Adhesives & Sealants">
                    Adhesives & Sealants
                  </option>
                  <option value="Resins & Hardener">
                    Resins & Hardener
                  </option>
                  <option value="Plastics & Polymers">
                    Plastics & Polymers
                  </option>
                  <option value="Lubricants">
                    Lubricants
                  </option>
                  <option value="Construction Chemicals">
                    Construction Chemicals
                  </option>
                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="mb-2 block text-xs font-semibold text-[#102B3A]"
                >
                  Your Requirement *
                </label>

                <textarea
                  id="enquiry-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} min-h-[125px] resize-y`}
                  placeholder="Tell us about the product, application, quantity or other requirements..."
                  rows={4}
                  required
                />
              </div>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#348921] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#286E1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#348921] sm:w-auto"
              >
                Submit Enquiry

                <Send
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <p className="text-xs leading-5 text-gray-400">
                Your information will be used to respond to your
                business enquiry.
              </p>
            </form>
          </div>
        </div>

        {/* Products link */}
        <div className="mt-8">
      
        </div>
      </div>
    </section>
  )
}

export default Expertise
