// Features1 Component
// Generated: 2025-08-27T23:53:25.478Z
// Template: features-c001
// Context: Product Details
// Position: pages.2.sections.1

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Shield, 
  Truck, 
  Clock, 
  Award, 
  Heart, 
  Pill,
  Stethoscope,
  CheckCircle,
  Users
} from "lucide-react"

export default function Features1() {
  const features = [
    {
      icon: Shield,
      title: "FDA Approved Products",
      description: "All medications and health products are sourced from licensed manufacturers and FDA-approved facilities.",
      badge: "Quality"
    },
    {
      icon: Truck,
      title: "Fast & Secure Delivery",
      description: "Temperature-controlled shipping with discreet packaging. Free delivery on orders over $75.",
      badge: "Shipping"
    },
    {
      icon: Clock,
      title: "24/7 Pharmacy Support",
      description: "Licensed pharmacists available around the clock for medication consultations and health advice.",
      badge: "Support"
    },
    {
      icon: Award,
      title: "Licensed & Certified",
      description: "Fully licensed online pharmacy with NABP certification and state board approvals.",
      badge: "Credentials"
    },
    {
      icon: Heart,
      title: "Wellness Programs",
      description: "Personalized health tracking, medication reminders, and wellness coaching services.",
      badge: "Wellness"
    },
    {
      icon: Pill,
      title: "Prescription Management",
      description: "Easy prescription transfers, automatic refills, and medication synchronization services.",
      badge: "Prescriptions"
    },
    {
      icon: Stethoscope,
      title: "Health Consultations",
      description: "Virtual consultations with healthcare professionals for minor ailments and health concerns.",
      badge: "Telehealth"
    },
    {
      icon: CheckCircle,
      title: "Insurance Accepted",
      description: "We accept most major insurance plans and offer competitive cash pricing options.",
      badge: "Insurance"
    },
    {
      icon: Users,
      title: "Family Care Plans",
      description: "Manage medications and health needs for your entire family with our comprehensive care plans.",
      badge: "Family"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/20 text-primary">
            Why Choose WellnessPharm
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Your Trusted Partner in
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Health & Wellness
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Experience the convenience of a modern online pharmacy with the trust and care 
            of your neighborhood pharmacist. Quality healthcare products delivered to your door.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs bg-secondary/10 text-secondary">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to experience trusted healthcare at your fingertips?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Browse Health Products
            </button>
            <button className="px-6 py-3 border border-primary/20 rounded-lg font-medium hover:bg-primary/5 text-primary transition-colors">
              Consult Pharmacist
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}