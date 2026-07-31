import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { startLogin } from "@/const";
import { motion } from "framer-motion";
import {
  Search,
  Database,
  FileSpreadsheet,
  Globe,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Zap,
  Clock,
  Sparkles,
  BarChart,
  Target
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Multi-Source Search",
    description: "Search across JustDial, IndiaMART, LinkedIn, Yellow Pages & TradeIndia simultaneously",
  },
  {
    icon: Database,
    title: "Rich Business Data",
    description: "Get business names, phone numbers, emails, addresses, and websites in one place",
  },
  {
    icon: FileSpreadsheet,
    title: "Excel Export",
    description: "Export to Excel with separate sheets for phone numbers and emails",
  },
  {
    icon: Globe,
    title: "All India Coverage",
    description: "Search businesses across every city and state in India",
  },
];

const sources = [
  { name: "JustDial", color: "bg-green-500 shadow-green-500/50" },
  { name: "IndiaMART", color: "bg-orange-500 shadow-orange-500/50" },
  { name: "LinkedIn", color: "bg-blue-600 shadow-blue-600/50" },
  { name: "Yellow Pages", color: "bg-yellow-500 shadow-yellow-500/50" },
  { name: "TradeIndia", color: "bg-purple-500 shadow-purple-500/50" },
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

  if (isAuthenticated) {
    return (
      <div className="container py-8 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-12 text-center"
          >
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-3 tracking-tight">
              <span className="text-slate-900">Welcome </span>
              <span className="text-indigo-600">back, {user?.name || "User"}</span>
            </h1>
            <p className="text-lg text-slate-800">Your AI-powered lead generation command center</p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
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
    );
  }

  return (
    <div className="min-h-[100dvh]">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-12 pb-24 lg:pt-28 lg:pb-40">
        <div className="relative container">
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full macos-glass border border-white/80 mb-10 shadow-lg shadow-indigo-500/10"
            >
              <Zap className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-bold text-gray-800 tracking-wide">Next-Gen Lead Scraping</span>
            </motion.div>

            <h1 className="text-6xl lg:text-8xl font-extrabold tracking-tighter text-gray-900 mb-8 leading-[1.1]">
              The Ultimate
              <br />
              <span className="block mt-2">
                <span className="text-slate-900">Business </span>
                <span className="text-indigo-600">Directory</span>
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-slate-900 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
              Harvest real business data from 5+ premium sources simultaneously. High-quality phone numbers, emails, and contact details in seconds.
            </p>

            <div className="flex justify-center">
              <Button
                size="lg"
                className="h-16 px-10 text-lg font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-3xl"
                onClick={() => startLogin()}
              >
                Start Generating Leads
                <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bento Grid Features Section */}
      <div className="container py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Everything You Need</h2>
          <p className="text-xl text-slate-800 max-w-2xl mx-auto">A powerful suite of tools designed to maximize your outreach potential.</p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6, type: "spring" }}
            >
              <Card className="glass-card h-full p-8 border-white/60 group">
                <div className="flex flex-col gap-6 h-full">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 group-hover:shadow-lg transition-all duration-500">
                    <feature.icon className="w-8 h-8 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-gray-900 mb-3 text-2xl tracking-tight">{feature.title}</h3>
                    <p className="text-slate-900 leading-relaxed text-lg">{feature.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Data Types Section - Apple Style */}
      <div className="container py-24">
        <div className="max-w-6xl mx-auto bg-gray-900 rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-transparent to-transparent mix-blend-overlay" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-extrabold text-white mb-16 tracking-tight relative z-10"
          >
            Pristine Data Quality
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {[
              { icon: Phone, label: "Direct Phones", count: "Mobile & Landlines verified" },
              { icon: Mail, label: "Business Emails", count: "Decision maker inboxes" },
              { icon: Target, label: "Exact Locations", count: "Full structured addresses" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center group"
              >
                <div className="w-20 h-20 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 group-hover:bg-white/20 transition-all duration-500">
                  <item.icon className="w-10 h-10 text-indigo-300" />
                </div>
                <h3 className="font-bold text-white mb-2 text-2xl">{item.label}</h3>
                <p className="text-slate-700 font-medium text-lg">{item.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Sources Section */}
      <div className="container py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">Aggregated Sources</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {sources.map((source, i) => (
            <motion.div
              key={source.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
            >
              <div className="flex items-center gap-3 px-6 py-4 rounded-2xl macos-glass hover:scale-105 transition-transform duration-300 cursor-default">
                <div className={`w-4 h-4 rounded-full shadow-lg ${source.color}`} />
                <span className="font-bold text-gray-800 text-lg">{source.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
