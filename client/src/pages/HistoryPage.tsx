import { useState, useMemo } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { format } from "date-fns";
import { SearchHistory } from "@shared/schema";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Search,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  ArrowRight,
  MapPin,
  Building2,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  Download,
} from "lucide-react";

const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
  completed: { icon: CheckCircle2, color: "text-green-500", label: "Completed" },
  running: { icon: Loader2, color: "text-blue-500", label: "Running" },
  pending: { icon: Clock, color: "text-gray-400", label: "Pending" },
  failed: { icon: XCircle, color: "text-red-500", label: "Failed" },
};

const requirementLabels: Record<string, string> = {
  "no_website": "Missing Website",
  "no_phone": "Missing Phone Number",
  "low_rating": "Low Rating",
};

export default function HistoryPage() {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [page, setPage] = useState(1);

  const { data: history, isLoading } = trpc.scraper.getHistory.useQuery({ page, pageSize: 20 });

  const exportAllQuery = trpc.scraper.exportAllExcel.useQuery(
    undefined,
    { enabled: false, retry: false }
  );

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

  const handleExportAll = () => {
    toast.info("Preparing your full export... This may take a moment.");
    exportAllQuery.refetch().then((result) => {
      const d = result.data;
      if (d && d.base64) {
        downloadBase64(d.base64, d.filename, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        toast.success(`✅ Exported ${d.totalSearches} searches with sheets for: ${d.businessTypes.join(", ")}`);
      } else {
        toast.error("Export failed. Please try again.");
      }
    }).catch(() => toast.error("No completed searches found to export."));
  };

  const handleViewResults = (searchId: number) => {
    navigate(`/results/${searchId}`);
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Sign In Required</h2>
            <p className="text-gray-500 mb-6">Please sign in to view your search history</p>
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
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-foreground mb-2 tracking-tight">Search History</h1>
              <p className="text-muted-foreground">View and revisit your previous business searches</p>
            </div>
            <Button
              onClick={handleExportAll}
              disabled={exportAllQuery.isLoading}
              className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all duration-300"
            >
              {exportAllQuery.isLoading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <FileSpreadsheet className="w-4 h-4 mr-2" />
              )}
              Export All (One Click)
            </Button>
          </div>

          {/* History List */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-6 h-6 animate-spin text-indigo-500" />
            </div>
          ) : !history || history.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 border border-gray-100 rounded-2xl shadow-sm">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No searches yet</h3>
              <p className="text-muted-foreground mb-6">Start searching for businesses to see your history here</p>
              <Button asChild className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 shadow-sm hover:shadow">
                <a href="/search">Start a Search</a>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((item, i) => {
                const status = statusConfig[item.status] || statusConfig.pending;
                const StatusIcon = status.icon;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <Card className="glass-card cursor-pointer"
                      onClick={() => handleViewResults(item.id)}>
                      <CardContent className="p-5">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4 flex-1 min-w-0">
                            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                              <Building2 className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold text-foreground truncate">{item.businessType}</h3>
                                <span className={`inline-flex items-center gap-1 text-xs font-medium ${status.color}`}>
                                  <StatusIcon className="w-3 h-3" />
                                  {status.label}
                                </span>
                              </div>
                              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                {item.requirement && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-700 border border-red-100">
                                    {requirementLabels[item.requirement] || item.requirement}
                                  </span>
                                )}
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5" />
                                  {item.location}
                                </span>
                                <span className="flex items-center gap-1">
                                  <BarChart3 className="w-3.5 h-3.5" />
                                  {item.resultsCount} results
                                </span>
                                <span className="text-xs text-muted-foreground/70">
                                  {new Date(item.createdAt).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </span>
                              </div>
                            </div>
                          </div>
                          {item.status === "completed" && (item.resultsCount ?? 0) > 0 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="shrink-0 text-primary hover:text-primary-foreground hover:bg-primary/20"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewResults(item.id);
                              }}
                            >
                              View
                              <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {history && history.length >= 20 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage(p => p - 1)}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-sm text-gray-500 px-3">Page {page}</span>
              <Button
                variant="outline"
                size="sm"
                disabled={history.length < 20}
                onClick={() => setPage(p => p + 1)}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
