import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const packages = [
    {
      name: "Basic",
      price: "$299",
      description: "Perfect for Instagram creators and influencers looking to grow their presence with engaging, high-quality short videos.",
      features: [
        "12 short-form videos (Reels/TikToks)",
        "2 custom-designed carousel posts",
        "Optimized for social media engagement",
        "Unlimited revisions",
        "Fast turnaround time"
      ],
      highlighted: false
    },
    {
      name: "Standard",
      price: "$499",
      description: "Designed for ambitious YouTube creators who want steady, impactful content to keep their channel thriving.",
      features: [
        "5 long-form YouTube videos (up to 10 minutes each)",
        "2 short-form videos (Reels/Shorts) created from each long video (10 shorts total)",
        "Custom thumbnails for all videos — included for free",
        "Optimized edits for retention and audience engagement",
        "Unlimited revisions",
        "Fast and reliable delivery"
      ],
      highlighted: true
    },
    {
      name: "Premium",
      price: "$999",
      description: "Perfect for entrepreneurs and creators ready to elevate their personal brand and accelerate growth through YouTube and social media.",
      features: [
        "8 long-form YouTube videos (any length)",
        "3 shorts per long video (24 total)",
        "Custom thumbnails for all videos",
        "Motion graphics, captions, and branded animations",
        "Instagram & TikTok content tailored for growth",
        "Promotional posters or carousel designs for your brand or campaign",
        "Priority delivery with dedicated support and unlimited revisions"
      ],
      highlighted: false
    }
  ];

  return (
    <section ref={ref} id="services" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="bg-gradient-primary bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect package for your needs. All packages include our signature attention to detail and creative excellence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative bg-card rounded-2xl p-8 border ${
                pkg.highlighted 
                  ? "border-primary shadow-glow scale-105" 
                  : "border-primary/10"
              } hover:border-primary/30 transition-all duration-300`}
            >
              {pkg.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-primary px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-3">
                  {pkg.price}
                </div>
                <p className="text-muted-foreground text-sm">{pkg.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  pkg.highlighted 
                    ? "bg-primary hover:bg-primary/90 shadow-glow" 
                    : "bg-primary/10 hover:bg-primary/20"
                }`}
                onClick={() => window.open('https://calendly.com/sherpabishal147/30min', '_blank')}
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
