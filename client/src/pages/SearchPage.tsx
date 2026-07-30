import { useState, useRef, useEffect, useCallback } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import {
  Search,
  MapPin,
  Building2,
  Loader2,
  ArrowRight,
  Sparkles,
  ChevronDown,
  CheckSquare,
  Square,
  X,
  CheckCheck,
} from "lucide-react";

const INDIAN_CITIES = [
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune",
  "Ahmedabad", "Jaipur", "Surat", "Lucknow", "Kanpur", "Nagpur", "Indore",
  "Thane", "Bhopal", "Visakhapatnam", "Patna", "Vadodara", "Ghaziabad",
  "Ludhiana", "Agra", "Nashik", "Faridabad", "Meerut", "Rajkot", "Varanasi",
  "Srinagar", "Aurangabad", "Dhanbad", "Amritsar", "Navi Mumbai", "Allahabad",
  "Ranchi", "Howrah", "Coimbatore", "Jabalpur", "Gwalior", "Vijayawada",
  "Jodhpur", "Madurai", "Raipur", "Kota", "Guwahati", "Chandigarh", "Solapur",
  "Hubli-Dharwad", "Bareilly", "Moradabad", "Mysore", "Tiruchirappalli",
  "Tiruppur", "Gurgaon", "Aligarh", "Jalandhar", "Bhubaneswar", "Salem",
  "Warangal", "Thiruvananthapuram", "Noida", "Jamshedpur", "Kochi", "Dehradun",
];

const BUSINESS_TYPES = [
  "Schools", "Colleges", "Universities", "Coaching Centers", "Tuition Centers",
  "Real Estate Developers", "Builders", "Architects", "Interior Designers", "Real Estate Agents",
  "Hospitals", "Clinics", "Dental Clinics", "Pharmacies",
  "Restaurants", "Cafes", "Hotels", "Resorts",
  "Gyms & Fitness Centers", "Salons", "Spas",
  "IT & Software Companies", "Startups",
  "Manufacturing", "Logistics", "Transport",
  "Retail Stores", "E-commerce Stores",
  "Banks", "Insurance Companies", "Financial Advisors",
  "Lawyers", "Chartered Accountants", "Consulting Firms", "Marketing Agencies",
  "Wedding Planners", "Event Management",
];

const REQUIREMENTS = [
  { id: "all", label: "All Businesses", desc: "No specific requirement" },
  { id: "website", label: "Missing Website", desc: "Pitch web design or development" },
  { id: "logo", label: "Missing Logo / Branding", desc: "Pitch design & branding packages" },
  { id: "gbp", label: "Missing Google Business Profile", desc: "Pitch Local SEO services" },
  { id: "social", label: "Missing Social Media", desc: "Pitch social media management" },
  { id: "online_ordering", label: "Missing Online Ordering", desc: "Pitch booking or e-commerce systems" },
];

export default function SearchPage() {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [requirementText, setRequirementText] = useState("");
  const [reqDropdownOpen, setReqDropdownOpen] = useState(false);
  const reqDropdownRef = useRef<HTMLDivElement>(null);
  
  const [typeSearch, setTypeSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [location, setLocation] = useState("All India");
  const [isSearching, setIsSearching] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentSearchLabel, setCurrentSearchLabel] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopProgressInterval = useCallback(() => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => stopProgressInterval();
  }, [stopProgressInterval]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
      if (reqDropdownRef.current && !reqDropdownRef.current.contains(event.target as Node)) {
        setReqDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredTypes = BUSINESS_TYPES.filter((t) =>
    t.toLowerCase().includes(typeSearch.toLowerCase())
  );

  const allSelected = selectedTypes.length === BUSINESS_TYPES.length;

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedTypes([]);
    } else {
      setSelectedTypes([...BUSINESS_TYPES]);
    }
  };

  const removeType = (type: string) => {
    setSelectedTypes((prev) => prev.filter((t) => t !== type));
  };

  const bulkSearchMutation = trpc.scraper.bulkSearch.useMutation();
  const utils = trpc.useUtils();

  function downloadBase64(base64: string, filename: string, mimeType: string) {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  const handleSearch = async () => {
    if (!location.trim()) {
      toast.error("Please enter a location");
      return;
    }

    if (!requirementText.trim()) {
      toast.error("Please specify a lead requirement");
      return;
    }

    // Try to match the text to a predefined ID
    const matchedReq = REQUIREMENTS.find(
      (r) => r.label.toLowerCase() === requirementText.trim().toLowerCase()
    );
    const finalRequirement = matchedReq ? matchedReq.id : requirementText.trim();
    
    // If no types selected, search all types
    const typesToSearch = selectedTypes.length === 0 ? [...BUSINESS_TYPES] : [...selectedTypes];
    
    stopProgressInterval();
    setIsSearching(true);
    setProgress(15);
    setCurrentSearchLabel(`Searching for leads${finalRequirement !== 'all' ? ' with specific requirements' : ''} across ${location}...`);

    try {
      const interval = setInterval(() => {
        setProgress((prev) => (prev < 90 ? prev + 5 : 90));
      }, 300);

      const bulkResult = await bulkSearchMutation.mutateAsync({
        businessTypes: typesToSearch,
        location: location.trim(),
        requirement: finalRequirement === "all" ? undefined : finalRequirement,
      });

      clearInterval(interval);
      setProgress(95);
      setCurrentSearchLabel("Generating your all-in-one Excel file...");

      // Instantly trigger the Excel compilation for these specific searches
      const d = await utils.scraper.exportAllExcel.fetch({ searchIds: bulkResult.searchIds });

      setProgress(100);
      setIsSearching(false);
      setCurrentSearchLabel("");

      if (d && d.base64) {
        downloadBase64(d.base64, d.filename, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        toast.success(`🎉 Completed! Automatic download triggered for "${d.filename}"`);
      } else {
        toast.success(`🎉 Completed search! Check your History page to download.`);
      }

      setTimeout(() => navigate("/history"), 1500);
    } catch (err: any) {
      setIsSearching(false);
      setProgress(0);
      setCurrentSearchLabel("");
      toast.error(err?.message || "Search failed. Please try again.");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Sign In Required</h2>
            <p className="text-gray-500 mb-6">Please sign in to access the business scraper</p>
            <Button asChild>
              <a href="/">Go to Home</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-8 lg:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary">Multi-Source Business Finder</span>
            </div>
            <h1 className="text-4xl font-extrabold text-foreground mb-3 tracking-tight">Search Businesses</h1>
            <p className="text-muted-foreground">Select one or all business types to find leads across India</p>
          </div>

          {/* Search Form */}
          <Card className="glass-card">
            <CardContent className="p-6 lg:p-8">
              <div className="space-y-6">
                
                {/* Lead Requirement Selection (NEW PRIMARY) */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-foreground">
                    Lead Requirement (What problem do you want to solve?)
                  </Label>
                  <div className="relative" ref={reqDropdownRef}>
                    <div
                      className="flex items-center w-full bg-white border border-border/60 rounded-xl px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all cursor-text"
                      onClick={() => setReqDropdownOpen(true)}
                    >
                      <Search className="w-5 h-5 text-muted-foreground mr-3" />
                      <Input
                        value={requirementText}
                        onChange={(e) => {
                          setRequirementText(e.target.value);
                          setReqDropdownOpen(true);
                        }}
                        onFocus={() => setReqDropdownOpen(true)}
                        placeholder="e.g. Missing Website, Needs Calling Bot..."
                        className="flex-1 border-0 bg-transparent p-0 shadow-none h-auto focus-visible:ring-0 text-base"
                      />
                      {requirementText && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setRequirementText("");
                          }}
                          className="ml-2 p-1 hover:bg-gray-100 rounded-full"
                        >
                          <X className="w-4 h-4 text-gray-400" />
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {reqDropdownOpen && REQUIREMENTS.some(r => 
                          r.label.toLowerCase().includes(requirementText.toLowerCase()) || 
                          r.desc.toLowerCase().includes(requirementText.toLowerCase())
                      ) && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
                        >
                          <div className="max-h-64 overflow-y-auto py-2">
                            {REQUIREMENTS.filter(r => 
                              r.label.toLowerCase().includes(requirementText.toLowerCase()) || 
                              r.desc.toLowerCase().includes(requirementText.toLowerCase())
                            ).map((req) => (
                              <button
                                key={req.id}
                                type="button"
                                onClick={() => {
                                  setRequirementText(req.label);
                                  setReqDropdownOpen(false);
                                }}
                                className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
                              >
                                <div className="font-medium text-foreground text-sm">{req.label}</div>
                                <div className="text-xs text-muted-foreground mt-0.5">{req.desc}</div>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Location Input (Moved up for better flow) */}
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-sm font-medium text-foreground">
                    Target Location
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Mumbai, Delhi, All India"
                      disabled={isSearching}
                      className="pl-10 h-12 text-base border-border/60 bg-white focus-visible:ring-primary focus-visible:border-primary hover:border-primary/50 transition-all text-foreground shadow-sm"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {["All India", "Mumbai", "Delhi", "Bangalore"].map(city => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setLocation(city)}
                        disabled={isSearching}
                        className="text-xs font-medium px-3 py-1.5 rounded-full border border-border/60 bg-gray-50 text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors disabled:opacity-50"
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Business Type Multi-Select (Now secondary) */}
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium text-foreground">
                      Business Types (Optional Filter)
                    </Label>
                    {selectedTypes.length > 0 && (
                      <span className="text-xs text-primary font-medium">
                        {selectedTypes.length} selected
                      </span>
                    )}
                  </div>

                  {/* Dropdown trigger */}
                  <div className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((v) => !v)}
                      disabled={isSearching}
                      className="w-full h-12 px-4 flex items-center justify-between border border-border/60 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary disabled:opacity-60 hover:border-primary/50 transition-all shadow-sm"
                    >
                      <span className="text-muted-foreground truncate">
                        {selectedTypes.length === 0
                          ? "Select business types..."
                          : selectedTypes.length === BUSINESS_TYPES.length
                            ? "All Business Types Selected"
                            : selectedTypes.slice(0, 3).join(", ") +
                            (selectedTypes.length > 3 ? ` +${selectedTypes.length - 3} more` : "")}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    {/* Dropdown Panel */}
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.97 }}
                          transition={{ duration: 0.15 }}
                          className="absolute z-50 mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden"
                        >
                          {/* Search inside dropdown */}
                          <div className="p-2 border-b border-border/50">
                            <div className="relative">
                              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                              <input
                                autoFocus
                                type="text"
                                placeholder="Search types..."
                                value={typeSearch}
                                onChange={(e) => setTypeSearch(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 text-sm bg-background/50 border border-border/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                              />
                            </div>
                          </div>

                          {/* Select All */}
                          <button
                            type="button"
                            onClick={toggleSelectAll}
                            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-primary bg-primary/5 hover:bg-primary/10 transition-colors border-b border-gray-100"
                          >
                            <CheckCheck className="w-4 h-4" />
                            {allSelected ? "Deselect All" : "✦ Select All Business Types"}
                          </button>

                          {/* Options list */}
                          <div className="max-h-56 overflow-y-auto py-1">
                            {filteredTypes.length === 0 ? (
                              <p className="px-4 py-3 text-sm text-muted-foreground">No matches found</p>
                            ) : (
                              filteredTypes.map((type) => {
                                const checked = selectedTypes.includes(type);
                                return (
                                  <button
                                    key={type}
                                    type="button"
                                    onClick={() => toggleType(type)}
                                    className="w-full flex items-center justify-between px-4 py-2.5 text-sm hover:bg-white/5 transition-colors"
                                  >
                                    <span className={checked ? "font-semibold text-foreground" : "text-muted-foreground"}>
                                      {type}
                                    </span>
                                    {checked ? (
                                      <CheckSquare className="w-4 h-4 text-primary" />
                                    ) : (
                                      <Square className="w-4 h-4 text-muted-foreground/50" />
                                    )}
                                  </button>
                                );
                              })
                            )}
                          </div>

                          {/* Done button */}
                          {selectedTypes.length > 0 && (
                            <div className="p-2 border-t border-gray-100">
                              <Button
                                size="sm"
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs"
                                onClick={() => setDropdownOpen(false)}
                              >
                                Done — {selectedTypes.length} selected
                              </Button>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Selected tags */}
                  {selectedTypes.length > 0 && selectedTypes.length < BUSINESS_TYPES.length && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {selectedTypes.slice(0, 8).map((type) => (
                        <span
                          key={type}
                          className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100"
                        >
                          {type}
                          <button
                            onClick={() => removeType(type)}
                            className="hover:text-red-500 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                      {selectedTypes.length > 8 && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                          +{selectedTypes.length - 8} more
                        </span>
                      )}
                    </div>
                  )}

                  {selectedTypes.length === BUSINESS_TYPES.length && (
                    <div className="flex items-center gap-2 mt-2 px-3 py-2 rounded-lg bg-green-50 border border-green-100">
                      <CheckCheck className="w-4 h-4 text-green-600" />
                      <span className="text-xs text-green-700 font-medium">
                        All {BUSINESS_TYPES.length} business types will be searched
                      </span>
                    </div>
                  )}

                  {/* Quick suggestions when nothing selected */}
                  {selectedTypes.length === 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {["Schools", "Builders", "Restaurants", "Hospitals", "IT Companies"].map((s) => (
                        <button
                          key={s}
                          onClick={() => toggleType(s)}
                          className="text-xs px-2.5 py-1 rounded-md bg-gray-50 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Search Button */}
                <Button
                  onClick={handleSearch}
                  disabled={isSearching}
                  size="lg"
                  className="w-full h-12 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20 transition-all duration-300 active:scale-[0.98] disabled:opacity-60"
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      {currentSearchLabel || "Searching..."}
                    </>
                  ) : (
                    <>
                      {selectedTypes.length === 0 
                        ? "Search All Business Types"
                        : selectedTypes.length > 1
                        ? `Search ${selectedTypes.length} Business Types`
                        : "Search Businesses"}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>

                {/* Progress Indicator */}
                <AnimatePresence>
                  {isSearching && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{currentSearchLabel || "Searching..."}</span>
                        <span className="font-semibold text-primary">{Math.round(progress)}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden shadow-inner">
                        <motion.div
                          className="h-full bg-primary rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground text-center">
                        Querying high-fidelity authentic data sources...
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </CardContent>
          </Card>

          {/* Sources info */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400">
              Powered by Google Maps Places API &amp; Indian business directories
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
