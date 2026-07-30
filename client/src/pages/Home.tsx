import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { startLogin } from "@/const";
import { motion } from "framer-motion";
import {
  Search,
  Database,
  FileSpreadsheet,
  Users,
  MapPin,
  Phone,
  Mail,
  Building2,
  ArrowRight,
  Zap,
  Shield,
  Globe,
  Clock,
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
  { name: "JustDial", color: "bg-green-500" },
  { name: "IndiaMART", color: "bg-orange-500" },
  { name: "LinkedIn", color: "bg-blue-600" },
  { name: "Yellow Pages", color: "bg-yellow-500" },
  { name: "TradeIndia", color: "bg-purple-500" },
];

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated) {
    return (
      <div className="container py-8 lg:py-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-10">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome, {user?.name || "User"}
              </h1>
              <p className="text-gray-500">Find business leads across India in seconds</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {[
                { icon: Search, label: "Search Businesses", desc: "Find businesses by type and location", path: "/search", color: "from-indigo-500 to-purple-500" },
                { icon: Clock, label: "View History", desc: "See your previous searches", path: "/history", color: "from-blue-500 to-cyan-500" },
                { icon: Globe, label: "All India Coverage", desc: "Search any city across India", path: "/search", color: "from-emerald-500 to-teal-500" },
              ].map((card) => (
                <motion.a
                  key={card.label}
                  href={card.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Card className="border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-0.5">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
                        <card.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1">{card.label}</h3>
                      <p className="text-sm text-gray-500">{card.desc}</p>
                    </CardContent>
                  </Card>
                </motion.a>
              ))}
            </div>

            {/* Quick search */}
            <Card className="border border-gray-100 shadow-sm">
              <CardContent className="p-6">
                <h2 className="font-semibold text-gray-900 mb-4">Quick Start</h2>
                <div className="flex flex-wrap gap-2">
                  {["Schools", "Builders", "Restaurants", "Hospitals", "IT Companies", "Gyms", "Hotels"].map((type) => (
                    <Button
                      key={type}
                      variant="outline"
                      size="sm"
                      asChild
                      className="border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      <a href="/search">{type}</a>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh]">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100/40 via-transparent to-transparent" />

        <div className="relative container py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-6">
              <Zap className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-medium text-indigo-700">No API Key Required</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              Find Business Leads
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                Across India
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Scrape real business data from 5+ sources. Get phone numbers, emails, and contact
              details for schools, builders, restaurants, and more — all in one click.
            </p>

            {!isAuthenticated ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <Button
                  size="lg"
                  className="h-12 px-8 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-200 transition-all duration-200 active:scale-[0.97]"
                  onClick={() => startLogin()}
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <Button
                  size="lg"
                  asChild
                  className="h-12 px-8 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-200 transition-all duration-200 active:scale-[0.97]"
                >
                  <a href="/search">
                    Start Searching
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </a>
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Data Types Section */}
      <div className="container py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Data You Get</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Every search returns comprehensive business information ready for your outreach campaigns</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { icon: Phone, label: "Phone Numbers", count: "Mobile & Landline" },
            { icon: Mail, label: "Email Addresses", count: "Business & Contact" },
            { icon: MapPin, label: "Addresses", count: "Full Location Data" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Card className="border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{item.label}</h3>
                  <p className="text-sm text-gray-500">{item.count}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sources Section */}
      <div className="container py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Data Sources</h2>
          <p className="text-gray-500">We aggregate from India's top business directories</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
          {sources.map((source, i) => (
            <motion.div
              key={source.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-gray-100 shadow-sm">
                <div className={`w-3 h-3 rounded-full ${source.color}`} />
                <span className="font-medium text-gray-700">{source.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Card className="border border-gray-100 shadow-sm h-full hover:shadow-md transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center shrink-0">
                      <feature.icon className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="container py-16">
        <div className="relative rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-8 lg:p-12 text-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
          <div className="relative">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">
              Ready to Find Your Next Clients?
            </h2>
            <p className="text-indigo-100 mb-6 max-w-lg mx-auto">
              Start scraping business data across India. No API keys needed.
            </p>
            {!isAuthenticated ? (
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-indigo-700 hover:bg-gray-50 font-semibold shadow-lg"
                onClick={() => startLogin()}
              >
                Sign Up & Start Searching
              </Button>
            ) : (
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="bg-white text-indigo-700 hover:bg-gray-50 font-semibold shadow-lg"
              >
                <a href="/search">Go to Search</a>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="container py-8 text-center text-sm text-gray-400">
        <p>BizScraper — Business Data Finder for India</p>
      </div>
    </div>
  );
}
