import { Link, useLocation } from "wouter";
import { Book, Star, Heart, Sparkles, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Dashboard", icon: LayoutGrid, color: "text-purple-500" },
  { href: "/daily", label: "Daily Log", icon: Book, color: "text-blue-400" },
  { href: "/dotted", label: "Dotted Journal", icon: Star, color: "text-amber-400" },
  { href: "/manifestation", label: "Manifestation", icon: Sparkles, color: "text-pink-400" },
  { href: "/gratitude", label: "Gratitude", icon: Heart, color: "text-rose-400" },
];

export function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="hidden md:flex flex-col w-64 bg-white/50 backdrop-blur-sm border-r border-border h-screen sticky top-0 p-6 shadow-sm z-50">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-400 to-pink-300 flex items-center justify-center shadow-md">
          <span className="text-white text-xl font-display">J</span>
        </div>
        <span className="text-2xl font-display font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
          Pastel Journal
        </span>
      </div>

      <div className="space-y-2">
        {items.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <button
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 font-medium text-base group",
                  isActive
                    ? "bg-white shadow-md text-foreground scale-105"
                    : "text-muted-foreground hover:bg-white/60 hover:text-foreground hover:shadow-sm hover:scale-102"
                )}
              >
                <item.icon
                  className={cn(
                    "w-5 h-5 transition-transform duration-300 group-hover:rotate-12",
                    isActive ? item.color : "text-gray-400 group-hover:text-gray-500"
                  )}
                />
                {item.label}
              </button>
            </Link>
          );
        })}
      </div>
      
      <div className="mt-auto">
        <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-4 shadow-inner">
          <p className="font-display text-lg text-purple-800 mb-1">Quote of the day</p>
          <p className="text-sm text-purple-600 italic">"Believe you can and you're halfway there."</p>
        </div>
      </div>
    </nav>
  );
}

export function MobileNav() {
  const [location] = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-border p-2 z-50 pb-safe">
      <div className="flex justify-around items-center">
        {items.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <button
                className={cn(
                  "flex flex-col items-center justify-center p-2 rounded-xl transition-all",
                  isActive ? "text-primary -translate-y-2" : "text-muted-foreground"
                )}
              >
                <div className={cn(
                  "p-2 rounded-full transition-all",
                  isActive ? "bg-primary/10 shadow-sm" : "bg-transparent"
                )}>
                  <item.icon className={cn("w-6 h-6", isActive && item.color)} />
                </div>
                <span className="text-[10px] mt-1 font-medium">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
