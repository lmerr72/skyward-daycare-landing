import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Cloud } from "@/components/cloud";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Wind, ArrowRight, CheckCircle2 } from "lucide-react";

function BeeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Wings */}
      <ellipse cx="10" cy="16" rx="8" ry="5" fill="#BAE6FD" fillOpacity="0.85" stroke="#7DD3FC" strokeWidth="1"/>
      <ellipse cx="30" cy="16" rx="8" ry="5" fill="#BAE6FD" fillOpacity="0.85" stroke="#7DD3FC" strokeWidth="1"/>
      {/* Body */}
      <ellipse cx="20" cy="24" rx="9" ry="11" fill="#FDE047"/>
      {/* Stripes */}
      <rect x="11.5" y="20" width="17" height="3.5" rx="1.5" fill="#1e293b" fillOpacity="0.75"/>
      <rect x="11.5" y="26" width="17" height="3.5" rx="1.5" fill="#1e293b" fillOpacity="0.75"/>
      {/* Head */}
      <ellipse cx="20" cy="13" rx="6" ry="5.5" fill="#FDE047"/>
      {/* Eyes */}
      <circle cx="17.5" cy="12.5" r="1.5" fill="#1e293b"/>
      <circle cx="22.5" cy="12.5" r="1.5" fill="#1e293b"/>
      {/* Smile */}
      <path d="M17 15.5 Q20 17.5 23 15.5" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      {/* Antennae */}
      <path d="M17 8.5 Q15 5 12 4" stroke="#1e293b" strokeWidth="1.3" strokeLinecap="round"/>
      <circle cx="12" cy="3.5" r="1.5" fill="#FDE047" stroke="#1e293b" strokeWidth="1"/>
      <path d="M23 8.5 Q25 5 28 4" stroke="#1e293b" strokeWidth="1.3" strokeLinecap="round"/>
      <circle cx="28" cy="3.5" r="1.5" fill="#FDE047" stroke="#1e293b" strokeWidth="1"/>
    </svg>
  );
}

function BeeAnimation() {
  const controls = useAnimation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    controls.start({
      x: [
        -80,
        vw * 0.15,
        vw * 0.35,
        vw * 0.25,
        vw * 0.55,
        vw * 0.7,
        vw * 0.5,
        vw * 0.8,
        vw + 80,
      ],
      y: [
        vh * 0.75,
        vh * 0.55,
        vh * 0.3,
        vh * 0.15,
        vh * 0.28,
        vh * 0.1,
        vh * 0.35,
        vh * 0.05,
        -80,
      ],
      rotate: [0, 15, -10, 20, -15, 10, -20, 15, 0],
      transition: {
        duration: 4.2,
        ease: "easeInOut",
        times: [0, 0.12, 0.28, 0.42, 0.55, 0.68, 0.8, 0.92, 1],
      },
    }).then(() => setVisible(false));
  }, [controls]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      <motion.div animate={controls} initial={{ x: -80, y: "75vh" }} style={{ position: "absolute" }}>
        {/* Wiggling wings */}
        <motion.div
          animate={{ scaleX: [1, 0.6, 1, 0.6, 1] }}
          transition={{ repeat: Infinity, duration: 0.18, ease: "linear" }}
        >
          <svg width="64" height="64" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="10" cy="16" rx="8" ry="5" fill="#BAE6FD" fillOpacity="0.9" stroke="#7DD3FC" strokeWidth="1"/>
            <ellipse cx="30" cy="16" rx="8" ry="5" fill="#BAE6FD" fillOpacity="0.9" stroke="#7DD3FC" strokeWidth="1"/>
            <ellipse cx="20" cy="24" rx="9" ry="11" fill="#FDE047"/>
            <rect x="11.5" y="20" width="17" height="3.5" rx="1.5" fill="#1e293b" fillOpacity="0.75"/>
            <rect x="11.5" y="26" width="17" height="3.5" rx="1.5" fill="#1e293b" fillOpacity="0.75"/>
            <ellipse cx="20" cy="13" rx="6" ry="5.5" fill="#FDE047"/>
            <circle cx="17.5" cy="12.5" r="1.5" fill="#1e293b"/>
            <circle cx="22.5" cy="12.5" r="1.5" fill="#1e293b"/>
            <path d="M17 15.5 Q20 17.5 23 15.5" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
            <path d="M17 8.5 Q15 5 12 4" stroke="#1e293b" strokeWidth="1.3" strokeLinecap="round"/>
            <circle cx="12" cy="3.5" r="1.5" fill="#FDE047" stroke="#1e293b" strokeWidth="1"/>
            <path d="M23 8.5 Q25 5 28 4" stroke="#1e293b" strokeWidth="1.3" strokeLinecap="round"/>
            <circle cx="28" cy="3.5" r="1.5" fill="#FDE047" stroke="#1e293b" strokeWidth="1"/>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-hidden relative selection:bg-primary/20">
      <BeeAnimation />
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/40 border-b border-white/20">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
            <BeeIcon className="w-9 h-9" />
            <span className="font-bold text-xl tracking-tight text-primary">Skyward</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 font-medium text-foreground/80">
            {["Home", "About", "Features", "Pricing", "Contact"].map((item) => (
              <Link 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="relative py-2 group hover:text-primary transition-colors"
                data-testid={`link-nav-${item.toLowerCase()}`}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full rounded-full"></span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex text-primary hover:text-primary/80 hover:bg-primary/10" data-testid="button-login">
              Log in
            </Button>
            <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full font-bold px-6 shadow-md shadow-secondary/20" data-testid="button-signup">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 md:pt-32 md:pb-48 px-4 overflow-hidden" id="home">
        {/* Background Clouds */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent"></div>
          <Cloud className="top-10" delay={0} duration={35} scale={1.2} opacity={0.6} />
          <Cloud className="top-40" delay={-15} duration={45} scale={0.8} opacity={0.4} />
          <Cloud className="top-20" delay={-25} duration={50} scale={1.5} opacity={0.5} />
          <Cloud className="top-60" delay={-5} duration={30} scale={0.6} opacity={0.7} />
          <Cloud className="top-80" delay={-40} duration={60} scale={1.1} opacity={0.3} />
        </div>

        <div className="container mx-auto relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/40 text-primary font-medium text-sm mb-8 shadow-sm" data-testid="badge-hero">
              <Star className="w-4 h-4 fill-secondary text-secondary" />
              <span>A breath of fresh air for your workflow</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight mb-6 leading-tight">
              Work feels lighter when you're in the <span className="text-primary relative inline-block">clouds
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-secondary" viewBox="0 0 100 12" preserveAspectRatio="none">
                  <path d="M0,10 Q50,0 100,10" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              Drift through your daily tasks with an interface so breezy, you'll forget you're even working. The sky's the limit.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full font-bold px-8 h-14 text-lg shadow-lg shadow-secondary/30 w-full sm:w-auto" data-testid="button-hero-cta">
                Start Floating Free
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg bg-white/50 backdrop-blur-sm border-white hover:bg-white/80 w-full sm:w-auto" data-testid="button-hero-demo">
                Watch Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white/40 backdrop-blur-sm relative z-10" id="features">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Clear skies ahead</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">Everything you need to soar above the competition, packed into one delightful experience.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Wind,
                title: "Breezy Setup",
                desc: "Get off the ground in minutes. No heavy lifting required, just gentle updrafts."
              },
              {
                icon: Wind,
                title: "Sunny Analytics",
                desc: "Bright, clear insights that illuminate your path forward without the fog."
              },
              {
                icon: Star,
                title: "Stellar Support",
                desc: "Our team is always there to guide you through any turbulence."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-white/80 backdrop-blur border-white/40 shadow-xl shadow-primary/5 hover:-translate-y-2 transition-transform duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <feature.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-foreground/70">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote/Social Proof */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden" id="about">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="cloudPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="20" fill="currentColor" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#cloudPattern)" />
          </svg>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex justify-center mb-8 gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 fill-secondary text-secondary" />
              ))}
            </div>
            <h2 className="text-3xl md:text-5xl font-medium leading-tight mb-8">
              "Switching to Skyward felt like finally seeing the sun after weeks of rain. It's transformed how our entire team works."
            </h2>
            <div className="font-bold text-xl">Sarah Jenkins</div>
            <div className="text-primary-foreground/80">Director of Operations, CloudCo</div>
          </motion.div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="py-32 relative" id="pricing">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto bg-white rounded-3xl p-8 md:p-16 shadow-2xl border border-primary/10 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="flex-1">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to take flight?</h2>
                <p className="text-lg text-foreground/70 mb-8">Join thousands of teams already enjoying the view from up here. No credit card required for liftoff.</p>
                <ul className="space-y-4 mb-8">
                  {["14-day free trial", "Unlimited projects", "Priority support"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                      <span className="font-medium text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-full md:w-auto">
                <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full font-bold px-10 h-16 text-xl shadow-xl shadow-primary/30 group" data-testid="button-final-cta">
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16 border-t border-primary/20" id="contact">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-6" data-testid="link-footer-logo">
                <BeeIcon className="w-9 h-9" />
                <span className="font-bold text-2xl tracking-tight text-white">Skyward</span>
              </Link>
              <p className="text-background/60 max-w-sm">
                Building brighter, breezier software for modern teams. Keep your head in the clouds.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Product</h4>
              <ul className="space-y-3 text-background/60">
                <li><Link href="#" className="hover:text-secondary transition-colors" data-testid="link-footer-features">Features</Link></li>
                <li><Link href="#" className="hover:text-secondary transition-colors" data-testid="link-footer-pricing">Pricing</Link></li>
                <li><Link href="#" className="hover:text-secondary transition-colors" data-testid="link-footer-changelog">Changelog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Company</h4>
              <ul className="space-y-3 text-background/60">
                <li><Link href="#" className="hover:text-secondary transition-colors" data-testid="link-footer-about">About Us</Link></li>
                <li><Link href="#" className="hover:text-secondary transition-colors" data-testid="link-footer-careers">Careers</Link></li>
                <li><Link href="#" className="hover:text-secondary transition-colors" data-testid="link-footer-contact">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-background/40 text-sm">
            <p>© {new Date().getFullYear()} Skyward Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="#" className="hover:text-white transition-colors" data-testid="link-footer-privacy">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors" data-testid="link-footer-terms">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
