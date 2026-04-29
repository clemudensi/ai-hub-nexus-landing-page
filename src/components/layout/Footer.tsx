import { Sparkles, Mail, Phone, MapPin, LinkIcon } from 'lucide-react'
import { navigationLinks, services } from '@/data/content'

export function Footer() {
  return (
    <footer className="bg-surface border-t border-surface-light">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-lg text-text-primary">AI Consult</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              Transforming businesses through intelligent AI solutions. We help you harness the power of artificial intelligence to drive growth and efficiency.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkIcon className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label="Twitter"
              >
                <LinkIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Services</h4>
            <ul className="space-y-3">
              {services.slice(0, 4).map((service) => (
                <li key={service.title}>
                  <a
                    href="#services"
                    className="text-text-secondary hover:text-primary transition-colors text-sm"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <a
                  href="mailto:hello@aiconsult.com"
                  className="text-text-secondary hover:text-primary transition-colors text-sm"
                >
                  hello@aiconsult.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="text-text-secondary hover:text-primary transition-colors text-sm"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-text-secondary text-sm">
                  123 Innovation Street<br />
                  San Francisco, CA 94102
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-surface-light flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-secondary text-sm">
            © {new Date().getFullYear()} AI Consult. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-text-secondary hover:text-primary transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-text-secondary hover:text-primary transition-colors text-sm">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
