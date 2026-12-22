"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AddSheet from "./AddSheet";
import {
  IconCalendar,
  IconHelp,
  IconHistory,
  IconHome,
  IconPlus,
} from "./Icons";

const links = [
  { href: "/", label: "Home", Icon: IconHome },
  { href: "/calendario", label: "Calendario", Icon: IconCalendar },
  { href: "/cronologia", label: "Cronologia", Icon: IconHistory },
  { href: "/aiuto", label: "Aiuto", Icon: IconHelp },
] as const;

export default function BottomNav() {
  const pathname = usePathname();
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);

  return (
    <>
      <nav className="bottom-nav" aria-label="Navigazione principale">
        <NavLink {...links[0]} active={pathname === "/"} />
        <NavLink {...links[1]} active={pathname === "/calendario"} />
        <button
          type="button"
          className="nav-add"
          aria-haspopup="dialog"
          aria-expanded={isAddSheetOpen}
          onClick={() => setIsAddSheetOpen(true)}
        >
          <span className="nav-add-circle"><IconPlus /></span>
          <span>Aggiungi</span>
        </button>
        <NavLink {...links[2]} active={pathname === "/cronologia"} />
        <NavLink {...links[3]} active={pathname === "/aiuto"} />
      </nav>
      <AddSheet
        open={isAddSheetOpen}
        onClose={() => setIsAddSheetOpen(false)}
      />
    </>
  );
}

function NavLink({
  href,
  label,
  Icon,
  active,
}: {
  href: string;
  label: string;
  Icon: (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`nav-item${active ? " active" : ""}`}
      aria-current={active ? "page" : undefined}
    >
      <Icon />
      <span>{label}</span>
    </Link>
  );
}