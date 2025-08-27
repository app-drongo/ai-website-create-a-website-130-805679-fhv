// Footer Component
// Generated: 2025-08-27T23:53:25.477Z
// Template: footer-c001
// Context: layout
// Position: layout.footer.0

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Shield,
  Truck,
  Clock
} from "lucide-react"

export default function Footer() {
  const footerSections = [
    {
      title: "Products",
      links: [
        { name: "Prescription Drugs", href: "/products/prescription" },
        { name: "Over-the-Counter", href: "/products/otc" },
        { name: "Vitamins & Supplements", href: "/products/vitamins" },
        { name: "Personal Care", href: "/products/personal-care" },
        { name: "Medical Devices", href: "/products/devices" },
        { name: "Health Monitoring", href: "/products/monitoring" }
      ]
    },
    {
      title: "Services",
      links: [
        { name: "Pharmacy Consultation", href: "/services/consultation" },
        { name: "Health Screening", href: "/services/screening" },
        { name: "Medication Review", href: "/services/review" },
        { name: "Home Delivery", href: "/services/delivery" },
        { name: "Insurance Claims", href: "/services/insurance" },
        { name: "Prescription Refills", href: "/services/refills" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Order Tracking", href: "/track-order" },
        { name: "Returns & Exchanges", href: "/returns" },
        { name: "Prescription Upload", href: "/upload-prescription" },
        { name: "Health Resources", href: "/health-resources" },
        { name: "Contact Pharmacist", href: "/contact-pharmacist" }
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "HIPAA Compliance", href: "/hipaa" },
        { name: "Pharmacy License", href: "/license" },
        { name: "Drug Safety", href: "/safety" },
        { name: "Accessibility", href: "/accessibility" }
      ]
    }
  ]

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/wellnesspharm" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/wellnesspharm" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/wellnesspharm" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/wellnesspharm" }
  ]

  return (
    <footer className="bg-background border-t border-primary/20">
      {/* Trust Indicators */}
      <div className="bg-muted/30 border-b border-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center gap-3">
              <Shield className="size-6 text-primary" />
              <div className="text-left">
                <p className="font-semibold text-sm text-foreground">Licensed Pharmacy</p>
                <p className="text-xs text-muted-foreground">FDA Approved & Regulated</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Truck className="size-6 text-primary" />
              <div className="text-left">
                <p className="font-semibold text-sm text-foreground">Free Delivery</p>
                <p className="text-xs text-muted-foreground">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Clock className="size-6 text-primary" />
              <div className="text-left">
                <p className="font-semibold text-sm text-foreground">24/7 Support</p>
                <p className="text-xs text-muted-foreground">Pharmacist consultation</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-background font-bold">W</span>
                </div>
                <span className="font-bold text-xl text-foreground">WellnessPharm</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Your trusted healthcare partner providing quality medications, health products, 
                and professional pharmaceutical services. Licensed and regulated for your safety.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">info@wellnesspharm.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">1-800-WELLNESS (935-5637)</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">456 Health Plaza, Medical District</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-foreground">Health Newsletter</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm border border-primary/20 rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button size="sm" className="px-3 bg-primary hover:bg-primary/90 text-background">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Get health tips, product updates, and exclusive offers. HIPAA compliant.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm text-foreground">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary/20 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 WellnessPharm. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">Licensed Pharmacy #PH-2024-001</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Follow us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-primary/10">
            <Link href="/sitemap" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Sitemap
            </Link>
            <Link href="/drug-interactions" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Drug Interactions
            </Link>
            <Link href="/medication-guide" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Medication Guide
            </Link>
            <Link href="/emergency-contacts" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Emergency Contacts
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}