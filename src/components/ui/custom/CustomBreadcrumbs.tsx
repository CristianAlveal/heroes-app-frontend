import { SlashIcon } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbSeparator,
} from "../breadcrumb";
import { Link } from "react-router";

interface Breadcrumb {
  label: string;
  to: string;
}

interface Props {
  currentPage: string;
  breadcrumbs?: Breadcrumb[];
}

export const CustomBreadcrumbs = ({ currentPage }: Props) => {
  return (
    <Breadcrumb className="my-5">
      <BreadcrumbList>
        {/* Inicio */}
        <BreadcrumbItem>
          <Link to="/">Inicio</Link>
        </BreadcrumbItem>

        {/* Separador */}
        <BreadcrumbSeparator>
          <SlashIcon />
        </BreadcrumbSeparator>

        {/* Breadcrumbs dinámicos */}
        {/*   
        {breadcrumbs.map((crumb, index) => (
          <div key={`${crumb.to}-${index}`} className="contents">
            <BreadcrumbItem>
              <Link to={crumb.to}>{crumb.label}</Link>
            </BreadcrumbItem>

            <BreadcrumbSeparator>
              <SlashIcon />
            </BreadcrumbSeparator>
          </div>
        ))}
 */}
        {/* Página actual */}
        <BreadcrumbItem>
          <span className="text-black font-medium">{currentPage}</span>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};
