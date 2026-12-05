import type { NavLink } from "@/types";
// import { companyInfo } from "./company";

export const navigationLinks: NavLink[] = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About Us", href: "/#about" },
  { id: "services", label: "Services", href: "/#services" },
  // ...(companyInfo.sparePartsDestination
  //   ? [
  //       {
  //         id: "spare-parts",
  //         label: "Spare Parts",
  //         href: companyInfo.sparePartsDestination,
  //       },
  //     ]
  //   : []),
  { id: "contact", label: "Contact", href: "/#contact" },
];
