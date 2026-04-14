"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { heroData } from "@/data/hero.data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background gradient mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-accent/15 blur-[100px]" />
        <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full bg-primary/10 blur-[80px]" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                {heroData.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-foreground"
            >
              {heroData.title.split(" ").slice(0, 2).join(" ")}{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                {heroData.title.split(" ").slice(2, 4).join(" ")}
              </span>{" "}
              {heroData.title.split(" ").slice(4).join(" ")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-6 text-base lg:text-lg text-muted-foreground leading-relaxed max-w-xl"
            >
              {heroData.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-all duration-200 hover:gap-3"
              >
                {heroData.ctaPrimary}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground font-semibold text-sm hover:bg-muted transition-all duration-200"
              >
                <Play size={14} className="fill-current" />
                {heroData.ctaSecondary}
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-14 flex flex-wrap gap-x-10 gap-y-6"
            >
              {heroData.stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl font-extrabold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual card mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/20 rounded-2xl blur-2xl scale-95" />

            {/* Main card */}
            <div className="relative bg-card border border-border rounded-2xl overflow-hidden">
              {/* Card header */}
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="text-xs text-muted-foreground font-mono">flowpay_dashboard.tsx</div>
              </div>

              {/* Dashboard content */}
              <div className="p-6 space-y-5">
                {/* Revenue chart placeholder */}
                <div className="bg-muted/50 rounded-xl p-5">
                  <div className="flex items-end justify-between mb-2">
                    <div>
                      <div className="text-xs text-muted-foreground">Total Revenue</div>
                      <div className="text-2xl font-bold text-foreground">$48,295.80</div>
                    </div>
                    <div className="text-xs font-semibold text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                      ↑ 12.4%
                    </div>
                  </div>
                  {/* Mini bar chart */}
                  <div className="flex items-end gap-1 h-12 mt-3">
                    {[40, 65, 45, 80, 55, 90, 70, 95, 60, 100, 75, 88].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-sm"
                        style={{
                          height: `${h}%`,
                          background: `linear-gradient(to top, oklch(0.68 0.22 290), oklch(0.62 0.20 260))`,
                          opacity: i === 10 ? 1 : 0.4 + i * 0.04,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Recent transactions */}
                <div className="space-y-3">
                  {[
                    { name: "Acme Corp", amount: "+$2,400.00", time: "2m ago", color: "bg-violet-500" },
                    { name: "TechFlow Ltd", amount: "+$890.50", time: "15m ago", color: "bg-blue-500" },
                    { name: "Globex Inc", amount: "+$3,200.00", time: "1h ago", color: "bg-indigo-500" },
                  ].map((tx, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full ${tx.color} flex items-center justify-center`}>
                          <span className="text-white text-xs font-bold">{tx.name[0]}</span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">{tx.name}</div>
                          <div className="text-xs text-muted-foreground">{tx.time}</div>
                        </div>
                      </div>
                      <div className="text-sm font-semibold text-green-400">{tx.amount}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
