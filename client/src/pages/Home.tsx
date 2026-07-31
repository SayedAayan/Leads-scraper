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
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 20 } },
};

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  // The Dashboard is now the only view for Home.tsx
  // Since App.tsx routes here only when isAuthenticated is true, we don't need the check.
  return (
    <div className="min-h-[100dvh]">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-8 pb-16 lg:pt-10 lg:pb-20">
        <div className="relative container max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 80, damping: 20 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/50 backdrop-blur-sm border border-gray-200 mb-6 shadow-sm"
            >
              <Zap className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-bold text-slate-900 tracking-wide">Next-Gen Lead Scraping</span>
            </motion.div>

            <h1 className="text-6xl lg:text-[5.5rem] font-extrabold tracking-tighter text-slate-950 mb-6 leading-[1.05]">
              The Ultimate
              <br />
              <span className="block mt-2">
                <span className="text-slate-900">Business </span>
                <span className="text-indigo-600">Directory</span>
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-slate-800 mb-8 max-w-3xl mx-auto leading-relaxed font-medium">
              Harvest real business data from 5+ premium sources simultaneously. High-quality phone numbers, emails, and contact details in seconds.
            </p>

            <div className="flex justify-center">
              <Button
                size="lg"
                className="h-16 px-10 text-lg font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-3xl shadow-xl shadow-indigo-600/20 transition-all hover:scale-105"
                onClick={() => {
                  if (isAuthenticated) {
                    window.location.href = "/search";
                  } else {
                    startLogin();
                  }
                }}
              >
                Start Generating Leads
                <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Real-time Stats */}
      <div className="container max-w-6xl mx-auto px-4 mb-32">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {stats.map((item, i) => (
            <motion.div key={i} variants={itemVariants}>
              <Card className="bg-white shadow-sm border border-gray-200 rounded-[2rem] p-8 text-center hover:shadow-md transition-shadow">
                <div className="w-16 h-16 mx-auto bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="font-extrabold text-slate-900 mb-2 text-4xl">{item.count}</h3>
                <p className="text-slate-700 font-bold text-lg">{item.label}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="container max-w-6xl mx-auto px-4 mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-950 mb-6 tracking-tight">Everything You Need</h2>
          <p className="text-xl text-slate-800 max-w-2xl mx-auto font-medium">A powerful suite of tools designed to maximize your outreach potential.</p>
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
              <Card className="bg-white p-8 h-full border border-gray-200 shadow-sm rounded-[2rem] hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <feature.icon className="w-7 h-7 text-indigo-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-950 mb-3 text-2xl tracking-tight">{feature.title}</h3>
                    <p className="text-slate-800 leading-relaxed text-lg">{feature.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* How it Works Section */}
      <div className="container max-w-6xl mx-auto px-4 mb-32">
        <div className="text-center bg-white rounded-[3rem] p-12 lg:p-20 shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-indigo-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10">
            <h2 className="text-4xl font-extrabold text-slate-950 mb-16 tracking-tight">How it works in 3 steps</h2>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-12"
            >
              <motion.div variants={itemVariants} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-slate-900 text-white font-black text-2xl flex items-center justify-center mb-6 shadow-lg">1</div>
                <h3 className="text-2xl font-bold text-slate-950 mb-3">Define Target</h3>
                <p className="text-slate-800 text-lg">Enter your ideal business category and city, or let our AI analyze your product to find the perfect fit.</p>
              </motion.div>
              <motion.div variants={itemVariants} className="flex flex-col items-center relative">
                <div className="hidden md:block absolute top-8 left-[-20%] w-[140%] h-[2px] bg-gray-200 border-dashed border-t-2 z-[-1]" />
                <div className="w-16 h-16 rounded-full bg-indigo-600 text-white font-black text-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30">2</div>
                <h3 className="text-2xl font-bold text-slate-950 mb-3">Extract Leads</h3>
                <p className="text-slate-800 text-lg">Our engine scans multiple premium directories concurrently to gather verified contact information.</p>
              </motion.div>
              <motion.div variants={itemVariants} className="flex flex-col items-center relative">
                <div className="w-16 h-16 rounded-full bg-slate-900 text-white font-black text-2xl flex items-center justify-center mb-6 shadow-lg">3</div>
                <h3 className="text-2xl font-bold text-slate-950 mb-3">Export & Close</h3>
                <p className="text-slate-800 text-lg">Download a clean CSV with names, phone numbers, and emails ready for your CRM and outreach campaigns.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Dashboard Section */}
      <div className="container py-8 lg:py-16">
        <div className="max-w-6xl mx-auto">


          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Primary Action */}
            <motion.div variants={itemVariants} className="md:col-span-2">
              <Card className="h-full bg-white shadow-sm border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all group overflow-hidden relative cursor-pointer rounded-[2rem]" onClick={() => window.location.href = "/search"}>
                <CardContent className="p-8 lg:p-10 relative z-10 flex flex-col h-full justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-500">
                    <Search className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">Start New Search</h3>
                    <p className="text-slate-900 text-lg">Find highly targeted business leads by category and location across India.</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* History Action */}
            <motion.div variants={itemVariants} className="md:col-span-1">
              <a href="/history" className="block h-full group">
                <Card className="bg-white h-full p-8 border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all rounded-[2rem]">
                  <div className="flex flex-col h-full justify-between">
                    <div className="w-14 h-14 rounded-full bg-white border border-gray-100 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500">
                      <Clock className="w-6 h-6 text-slate-800" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Recent History</h3>
                      <p className="text-slate-800">Revisit and export your previous searches.</p>
                    </div>
                  </div>
                </Card>
              </a>
            </motion.div>

            {/* Quick Start Categories */}
            <motion.div variants={itemVariants} className="md:col-span-3">
              <Card className="bg-white p-8 border border-gray-200 shadow-sm rounded-[2rem]">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-500" />
                  Quick Start Categories
                </h2>
                <div className="flex flex-wrap gap-3">
                  {["Schools", "Builders", "Restaurants", "Hospitals", "IT Companies", "Gyms", "Hotels", "Plumbers"].map((type) => (
                    <Button
                      key={type}
                      variant="outline"
                      asChild
                      className="h-11 px-6 rounded-3xl text-sm font-semibold border-gray-200 text-slate-950 hover:bg-gray-50 transition-colors"
                    >
                      <a href="/search">{type}</a>
                    </Button>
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
