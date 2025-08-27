// Features Component
// Generated: 2025-08-27T23:53:25.478Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.1

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Shield, 
  Truck, 
  Clock, 
  Award, 
  Heart, 
  Pill,
  UserCheck,
  Phone,
  CheckCircle
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Shield,
      title: "Licensed & Regulated",
      description: "Fully licensed pharmacy operating under strict healthcare regulations and safety standards.",
      badge: "Trust"
    },
    {
      icon: Pill,
      title: "Prescription Services",
      description: "Professional prescription handling with licensed pharmacist consultations available.",
      badge: "Pharmacy"
    },
    {
      icon: Heart,
      title: "Wellness Products",
      description: "Curated selection of vitamins, supplements, and health products for your wellbeing.",
      badge: "Health"
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Secure packaging with express delivery options to get your medications quickly.",
      badge: "Delivery"
    },
    {
      icon: Clock,
      title: "24/7 Online Ordering",
      description: "Order your health products anytime with our secure online platform.",
      badge: "Convenience"
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description: "Only authentic medications and products from verified pharmaceutical suppliers.",
      badge: "Quality"
    },
    {
      icon: UserCheck,
      title: "Expert Pharmacists",
      description: "Qualified healthcare professionals ready to answer your medication questions.",
      badge: "Expertise"
    },
    {
      icon: Phone,
      title: "Health Consultations",
      description: "Free consultations with our pharmacists for medication guidance and advice.",
      badge: "Support"
    },
    {
      icon: CheckCircle,
      title: "Insurance Accepted",
      description: "We work with major insurance providers to make healthcare more affordable.",
      badge: "Coverage"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Why Choose WellnessPharm
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Your Health is Our
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Top Priority
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Experience the difference of a pharmacy that truly cares about your health and wellness journey with professional service and quality products.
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
                    <Badge variant="secondary" className="text-xs">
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
            Ready to experience trusted healthcare service?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Browse Health Products
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Consult Pharmacist
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}