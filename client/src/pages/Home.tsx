import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { startLogin } from "@/const";
import { motion } from "framer-motion";
import { 
  Search, Clock, Sparkles,
  Zap, Target, BrainCircuit, Download, Database, Globe, ArrowRight 
} from "lucide-react";

const features = [
  {
    title: "Fast & Accurate",
    description: "Extract data from hundreds of pages in seconds. Our engine runs parallel tasks to ensure you get leads as quickly as possible.",
    icon: Zap,
  },
  {
    title: "Location Targeting",
    description: "Laser-focused search capabilities. Target specific cities, states, or regions across India with pin-point accuracy.",
    icon: Target,
  },
  {
    title: "AI-Powered",
    description: "Not sure what to search? Upload your brochure and our AI will automatically determine your perfect target audience.",
    icon: BrainCircuit,
  },
  {
    title: "Export Ready",
    description: "Download your leads in clean, formatted CSV or Excel files immediately ready for import into your CRM.",
    icon: Download,
  }
];

const stats = [
  { label: "Business Categories", count: "1,500+", icon: Database },
  { label: "Indian Cities Covered", count: "500+", icon: Globe },
  { label: "Data Points Extracted", count: "10+", icon: Target },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 70, damping: 20 } },
};

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-[100dvh]">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-12 pb-24 lg:pt-16 lg:pb-32">
        <div className="relative container max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/40 backdrop-blur-xl border border-white/60 mb-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span className="text-sm font-semibold text-slate-800 tracking-wide uppercase letter-spacing-wider">Next-Gen Lead Scraping</span>
            </motion.div>

            <h1 className="text-6xl lg:text-[6rem] font-bold tracking-tighter text-slate-900 mb-8 leading-[1.05]">
              The Ultimate
              <br />
              <span className="block mt-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-800 via-indigo-600 to-slate-800">Business Directory</span>
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Harvest real business data from 5+ premium sources simultaneously. High-quality phone numbers, emails, and contact details in seconds.
            </p>

            <div className="flex justify-center">
              <Button
                size="lg"
                className="h-14 px-10 text-lg font-medium bg-slate-900 hover:bg-slate-800 text-white rounded-full shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_25px_50px_-15px_rgba(0,0,0,0.4)]"
                onClick={() => {
                  if (isAuthenticated) {
                    window.location.href = "/search";
                  } else {
                    startLogin();
                  }
                }}
              >
                Start Generating Leads
                <ArrowRight className="w-5 h-5 ml-2 opacity-80" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Real-time Stats */}
      <div className="container max-w-6xl mx-auto px-4 mb-40">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stats.map((item, i) => (
            <motion.div key={i} variants={itemVariants}>
              <Card className="bg-white/60 backdrop-blur-3xl border border-white/80 rounded-[2.5rem] p-10 text-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.08)] transition-all duration-500">
                <div className="w-14 h-14 mx-auto bg-slate-50 text-indigo-600 rounded-full flex items-center justify-center mb-8 shadow-sm border border-gray-100">
                  <item.icon className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="font-bold text-slate-900 mb-3 text-4xl tracking-tight">{item.count}</h3>
                <p className="text-slate-500 font-medium text-lg">{item.label}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="container max-w-6xl mx-auto px-4 mb-40">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Everything You Need</h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light">A highly refined suite of tools designed to maximize your outreach potential.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <Card className="bg-white/60 backdrop-blur-3xl p-10 h-full border border-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] rounded-[2.5rem] hover:-translate-y-1 hover:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.08)] transition-all duration-500 group">
                <div className="flex gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-full bg-slate-50 border border-gray-100 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-500">
                      <feature.icon className="w-6 h-6 text-indigo-600 stroke-[1.5]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-3 text-2xl tracking-tight">{feature.title}</h3>
                    <p className="text-slate-500 leading-relaxed text-lg font-light">{feature.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* How it Works Section */}
      <div className="container max-w-6xl mx-auto px-4 mb-40">
        <div className="text-center bg-white/40 backdrop-blur-3xl rounded-[3.5rem] p-16 lg:p-24 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-white/80 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-indigo-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10">
            <h2 className="text-4xl font-bold text-slate-900 mb-20 tracking-tight">How it works in 3 steps</h2>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-16"
            >
              <motion.div variants={itemVariants} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-900 font-bold text-xl flex items-center justify-center mb-8 border border-white shadow-sm">1</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Define Target</h3>
                <p className="text-slate-500 text-lg font-light leading-relaxed">Enter your ideal business category and city, or let our AI analyze your product to find the perfect fit.</p>
              </motion.div>
              <motion.div variants={itemVariants} className="flex flex-col items-center relative">
                <div className="hidden md:block absolute top-6 left-[-20%] w-[140%] h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent z-[-1]" />
                <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-bold text-xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-600/20">2</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Extract Leads</h3>
                <p className="text-slate-500 text-lg font-light leading-relaxed">Our engine scans multiple premium directories concurrently to gather verified contact information.</p>
              </motion.div>
              <motion.div variants={itemVariants} className="flex flex-col items-center relative">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-900 font-bold text-xl flex items-center justify-center mb-8 border border-white shadow-sm">3</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Export & Close</h3>
                <p className="text-slate-500 text-lg font-light leading-relaxed">Download a clean CSV with names, phone numbers, and emails ready for your CRM and outreach campaigns.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Dashboard Section */}
      <div className="container py-8 lg:py-24 mb-20">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Primary Action */}
            <motion.div variants={itemVariants} className="md:col-span-2">
              <Card className="h-full bg-white/70 backdrop-blur-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-white/80 hover:-translate-y-1 hover:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.08)] transition-all duration-500 group overflow-hidden relative cursor-pointer rounded-[2.5rem]" onClick={() => window.location.href = "/search"}>
                <CardContent className="p-10 lg:p-14 relative z-10 flex flex-col h-full justify-center">
                  <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center mb-8 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-500">
                    <Search className="w-6 h-6 text-white stroke-[1.5]" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors tracking-tight">Start New Search</h3>
                    <p className="text-slate-500 text-xl font-light">Find highly targeted business leads by category and location across India.</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Secondary Actions */}
            <motion.div variants={itemVariants} className="flex flex-col gap-8 h-full">
              <Card className="bg-white/70 backdrop-blur-3xl flex-1 p-8 border border-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.08)] transition-all duration-500 rounded-[2.5rem] cursor-pointer group" onClick={() => window.location.href = "/results"}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-slate-50 border border-gray-100 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-500">
                    <Clock className="w-5 h-5 text-indigo-600 stroke-[1.5]" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl mb-1 tracking-tight">Recent History</h4>
                  <p className="text-sm text-slate-500 font-light">View past scraping results</p>
                </div>
              </Card>
              
              <Card className="bg-white/70 backdrop-blur-3xl p-8 border border-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] rounded-[2.5rem]">
                <h4 className="font-semibold text-slate-900 text-sm uppercase tracking-wider mb-6">Quick Start</h4>
                <div className="flex flex-wrap gap-2">
                  {["Restaurants", "Hospitals", "Real Estate", "Others"].map(tag => (
                    <button key={tag} className="h-10 px-5 rounded-full text-sm font-medium border border-gray-200/50 bg-white/50 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all shadow-sm hover:shadow">
                      {tag}
                    </button>
                  ))}
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
