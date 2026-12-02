"use client";
import { NAVBAR_ITEMS } from "@/shared/constants";
import { cn } from "cn";
import { Earth, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Navbar = () => {
  const pathname = usePathname();
  return (
    <div className="bg-white py-6 flex flex-col justify-between h-screen">
      <Link href={"/"} className="mx-6 block">
        <Earth className="text-accent" />{" "}
      </Link>
      <nav>
        <ul className="flex flex-col gap-5">
          {NAVBAR_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                className={cn("px-6 block py-4 border-l-3 border-transparent", {
                  "border-l-accent! text-accent": pathname === item.href,
                })}
                href={item.href}
              >
                {item.icon}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button className="rounded-full flex items-center justify-center bg-gray/40 w-10 h-10 mx-6">
        <User />
      </button>
    </div>
  );
};
