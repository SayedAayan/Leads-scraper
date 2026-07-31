import { ReactNode } from "react";
import { useLocation } from "wouter";
import { Search, Clock, LogOut, Loader2, Menu } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { DashboardLayoutSkeleton } from './DashboardLayoutSkeleton';
import { startLogin } from "@/const";

const MENU_ITEMS = [
  { icon: Search, label: "Search", path: "/search" },
  { icon: Clock, label: "History", path: "/history" },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const { user, logout, isLogoutPending, loading } = useAuth();

  if (loading) {
    return <DashboardLayoutSkeleton />;
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-transparent">
        <div className="flex flex-col items-center gap-8 p-8 max-w-md w-full">
          <div className="flex flex-col items-center gap-6">
            <h1 className="text-2xl font-semibold tracking-tight text-center text-foreground">
              Sign in to continue
            </h1>
            <p className="text-sm text-muted-foreground text-center max-w-sm">
              Access to this dashboard requires authentication. Continue to launch the login flow.
            </p>
          </div>
          <Button
            onClick={() => startLogin()}
            size="lg"
            className="w-full shadow-lg hover:shadow-xl transition-all bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Sign in
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent flex flex-col">
      {/* Floating Island Navigation Bar */}
      <div className="sticky top-4 z-50 px-4 w-full flex justify-center">
        <header className="w-full max-w-3xl border border-white/50 bg-white/70 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-full px-4 sm:px-6 py-2 transition-all duration-300 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] hover:bg-white/80">
          <div className="flex h-12 items-center justify-between">
            <div className="flex items-center gap-8">
              {/* Logo */}
              <a href="/" className="flex items-center gap-3 cursor-pointer transition-transform hover:scale-105">
                <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center shrink-0 shadow-md">
                  <Search className="w-4 h-4 text-white" />
                </div>
                <span className="font-extrabold text-lg hidden sm:inline-block tracking-tight">
                  <span className="text-slate-900">Leads </span>
                  <span className="text-indigo-600">Scraper</span>
                </span>
              </a>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-1">
                {MENU_ITEMS.map((item) => {
                  const isActive = location === item.path || (location.startsWith("/results") && item.path === "/history");
                  return (
                    <button
                      key={item.path}
                      onClick={() => setLocation(item.path)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${isActive
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20 scale-105"
                          : "text-gray-600 hover:text-gray-900 hover:bg-black/5"
                        }`}
                    >
                      <item.icon className={`w-4 h-4 ${isActive ? "text-white" : ""}`} />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-4">
              {/* User Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 focus:outline-none rounded-full p-0.5 hover:ring-2 hover:ring-indigo-100 transition-all">
                    <Avatar className="h-9 w-9 border border-gray-200 shadow-sm bg-indigo-50">
                      <AvatarFallback className="text-xs font-semibold text-indigo-700 bg-transparent">
                        {user?.name?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 mt-2 rounded-xl" align="end">
                  <DropdownMenuLabel className="font-normal px-3 py-2">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-semibold leading-none text-gray-900">
                        {user?.name}
                      </p>
                      <p className="text-xs leading-none text-gray-500 font-medium">
                        {user?.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-gray-100" />
                  <DropdownMenuItem
                    className="text-red-600 focus:text-red-700 focus:bg-red-50 cursor-pointer font-medium py-2.5 rounded-lg"
                    onClick={() => logout()}
                    disabled={isLogoutPending}
                  >
                    {isLogoutPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <LogOut className="w-4 h-4 mr-2" />
                    )}
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <SheetHeader>
                    <SheetTitle className="text-left">Navigation</SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-2 mt-6">
                    {MENU_ITEMS.map((item) => {
                      const isActive = location === item.path || (location.startsWith("/results") && item.path === "/history");
                      return (
                        <button
                          key={item.path}
                          onClick={() => setLocation(item.path)}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive
                              ? "bg-indigo-50 text-indigo-700"
                              : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                            }`}
                        >
                          <item.icon className={`w-5 h-5 ${isActive ? "text-indigo-600" : ""}`} />
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </header>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-[1400px] mx-auto pt-6 pb-12 px-4 md:px-8">
        {children}
      </main>
    </div>
  );
}
