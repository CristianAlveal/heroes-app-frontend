import { CustomMenu } from "@/components/ui/custom/CustomMenu";
import { Outlet } from "react-router";

export const HeroesLayout = () => {
  return (
    <div className="min-h-screen bg-linear-to-r from-slate-50 via-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto p-6">
        <CustomMenu />

        {/*    este  sirve para llamar a los hijos que estan definidos
      en las rutas */}
        <Outlet />
      </div>
    </div>
  );
};
