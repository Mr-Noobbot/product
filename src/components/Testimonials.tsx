/*import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "CEO, TechVision",
      content: "Quark Creation transformed our brand identity completely. Their creative approach and attention to detail exceeded all expectations. The team's professionalism and innovative thinking made the entire process seamless.",
      image: "https://uc3adfdb59c021af587dfbf9ef9f.previews.dropboxusercontent.com/p/thumb/ACy8GC3b5VbVxOxDYP4eMknETwSZeq9wD0ipJuYyLpBjqHRkvxzYKXlTrSR4eQPfV6s6m9vcHsFCoPPAcola5IzGEW8IiI4dTG3k02Hx_uPLBUAnc_evbROgkBFQmR5MLt7nJT6zbFL08QmrwYmLSgOzm3M_9ZJkrps3r_Gts7LooJGIdNEV8f5SRIk2L9tjKVXxnDfb0TjOAfRq12XGEn9eJA3mtXUFOFQonWUvV1CHGLFo_XqXtvy9r0yBoqfFgldF8sKOjCl1xtt9Wy7XvifV3RX9HQoE-uSidsiDJ0iB1OVBsMcDmWk7XSvE470hziA9uWymKps04rshimZG7bYqxme-pA6TT9aGmRcsy0-ZWtVgKWdtOVpfxOf8NXbtxlxmzTDZckTwsC8E0KzaRjPHXhcN1tcU4GZ4O_FHYsoCPde2v9umSSaWMWtJQbePttApZ-dAOEKL2cKbOB3ww957Nl3S7AvHqwabzR_YTt21NLninEU_S8qc_kKgrsn7GAhPkuG2nt7GFz6MbawBtuV2d4lbKkb4DfXOa6s6aXhA3g/p.jpeg"
    },
    {
      name: "Marcus Johnson",
      role: "Founder, GreenLeaf Co",
      content: "Working with Quark was an absolute pleasure. They took our vision and elevated it to something we couldn't have imagined. The video production quality is outstanding, and it's resonating perfectly with our audience.",
      image: "MJ"
    },
    {
      name: "Emily Chen",
      role: "Marketing Director, Pulse Media",
      content: "The strategic thinking and creative execution from Quark Creation helped us stand out in a crowded market. Their ability to understand our brand and deliver exceptional work on time is remarkable.",
      image: "EC"
    }
  ];

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Client <span className="bg-gradient-primary bg-clip-text text-transparent">Testimonials</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Hear what our clients have to say about working with us.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl p-8 md:p-12 border border-primary/10 shadow-glow"
          >
            <Quote className="w-12 h-12 text-primary mb-6 opacity-50" />
            
            <p className="text-lg md:text-xl text-foreground mb-8 leading-relaxed">
              "{testimonials[currentIndex].content}"
            </p>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center text-lg font-bold">
                {testimonials[currentIndex].image}
              </div>
              <div>
                <div className="font-semibold text-lg">{testimonials[currentIndex].name}</div>
                <div className="text-muted-foreground text-sm">{testimonials[currentIndex].role}</div>
              </div>
            </div>
          </motion.div>

          {/* Navigation }
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full border-primary/30 hover:bg-primary/10"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-primary w-8" : "bg-primary/30"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full border-primary/30 hover:bg-primary/10"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
*/

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  // ✅ Testimonials Data
  const testimonials = [
    {
      name: "Shaun Holden",
      role: "founder, Elite Coaching Academy",
      content:
        "Quark Creation transformed our brand identity completely. Their creative approach and attention to detail exceeded all expectations. The team's professionalism and innovative thinking made the entire process seamless.",
      image:
        "https://uc4d6b56343d85ab4cbf1a5cc354.previews.dropboxusercontent.com/p/thumb/ACwkkPc3HKcmjBpCmoZVXuZZzKuCVSrQ265Pw3_7NuoNtxcDwaR5UdV4ltMmjQ3C6DK5gpl4jg6E7LfoifLABhkY9ZMEMy7ecXQp4VQR859t2eJZruSREgbWBTvpICpNhQeO7Ti4RU2QOaarAindOaJkaqtOfMiyTWgPAXMavvGHHRGl0zHdh8sjzxCZizyBoju5OCGYzyB27V1V34T7nIjAz7uxlKyXX5BINNG9zX0QV18sT6U--JehZsHv4UYo5n5-Gtgpad5XuqSLq2LBcoIGyEBj83n2bnRnCZqqT89EACp09LjxjA0w4ZtLuTwiX9XeRh8x4kft4R2sKLfp-JLnxtlwB7oSEPKZOVJFApMAMMCGsZ0MOdUwc1N7EFc5kIvpGoWzdS_BYjwgoXFETLzZabixo_SLt7PXCJ29f4F8EyL57C7VndSP41BW_fanD32zeu-KMrww4FSo0J-5F8kiFgsAcg1B3RgsNNzeQkXeviEbDLgV-0OuzBA2kzsvpVNzdMJWtFnC0uUiC8svIaXbfWgoHO1ag3aYlD5yfNJ-fOnuE1d0rgcGf6i5FWGxSerUGbOI0mxxqjEEhtD0rd6L/p.jpeg",
    },
    {
      name: "Trav White",
      role: "Founder, mannered manes",
      content:
        "Working with Quark was incredible. They personally guided me on improving my video quality and staying consistent, and the growth I’ve seen in my channel has been amazing. I couldn’t have done it without them.",
      image:
        "https://yt3.googleusercontent.com/ytc/AIdro_mRmlPYcVm6pPFFfc9mGh-ffr4wN_1fvy7Cad3xzD1Tcb0=s160-c-k-c0x00ffffff-no-rj",
    },
    {
      name: "George Georgiou",
      role: "Coach, ADHD coach",
      content:
        "Quark helped me create highly effective VSLs and ads that truly convert. Their expertise in messaging, storytelling, and video production made my campaigns more engaging and drove measurable results. I couldn’t have achieved this level of impact without their guidance.",
      image:
        "https://ca.slack-edge.com/T050Y3SB5DM-U08AGNPP38T-bde6ac5bfbaa-192",
    },
     {
      name: "kris warwick",
      role: "Filmmaker and Photographer",
      content:
        "Quark helped me design eye-catching thumbnails that immediately grabbed attention. Thanks to their expertise, my videos started getting more clicks and views, and my channel engagement has improved significantly.",
      image:
        "https://yt3.googleusercontent.com/KWnA3z5Tg-gGskhMjl8ySdIAsYDBboEB_PzrkYpmWQITZyktoJf2LNOynw3jbNKc3XW7pfkl=s160-c-k-c0x00ffffff-no-rj",
    },
  ];

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Client <span className="bg-gradient-primary bg-clip-text text-transparent">Testimonials</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Don’t just take our word for it — hear what our clients have to say.
          </p>
        </motion.div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl p-8 md:p-12 border border-primary/10 shadow-glow"
          >
            <Quote className="w-12 h-12 text-primary mb-6 opacity-50" />
            <p className="text-lg md:text-xl text-foreground mb-8 leading-relaxed">
              "{testimonials[currentIndex].content}"
            </p>

            {/* Image + Name */}
            <div className="flex items-center gap-4">
              <img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].name}
                className="w-14 h-14 rounded-full object-cover border-2 border-primary/30"
              />
              <div>
                <div className="font-semibold text-lg">{testimonials[currentIndex].name}</div>
                <div className="text-muted-foreground text-sm">{testimonials[currentIndex].role}</div>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full border-primary/30 hover:bg-primary/10"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-primary w-8" : "bg-primary/30"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full border-primary/30 hover:bg-primary/10"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
