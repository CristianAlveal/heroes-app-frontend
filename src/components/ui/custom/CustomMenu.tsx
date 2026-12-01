import { Link, useLocation } from "react-router";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "../navigation-menu";
import { cn } from "cn";
import { Home, Search, ShieldCheck } from "lucide-react";

export const CustomMenu = () => {
  const { pathname } = useLocation();

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <header className="w-full bg-slate-900 shadow-lg">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>

          <span className="text-lg font-bold text-white">HeroApp</span>
        </Link>

        {/* NAVEGACION */}
        <NavigationMenu className="max-w-none">
          <NavigationMenuList className="gap-2">
            {/* INICIO */}
            <NavigationMenuItem>
              <Link
                to="/"
                className={cn(
                  "flex items-center gap-2 rounded-xl px-4 py-2.5",
                  "text-sm font-medium transition-all duration-300",
                  isActive("/")
                    ? "bg-slate-700 text-white shadow-md"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white",
                )}
              >
                <Home size={18} />
                Inicio
              </Link>
            </NavigationMenuItem>

            {/* BUSCAR */}
            <NavigationMenuItem>
              <Link
                to="/search"
                className={cn(
                  "flex items-center gap-2 rounded-xl px-4 py-2.5",
                  "text-sm font-medium transition-all duration-300",
                  isActive("/search")
                    ? "bg-slate-700 text-white shadow-md"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white",
                )}
              >
                <Search size={18} />
                Buscar Superhéroes
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
};
