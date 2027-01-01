import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

import { ZButton } from "@/components/common/ZButton";
import { ZContainer } from "@/components/common/ZContainer";
import { ZLogo } from "@/components/common/ZLogo";

import { navigation } from "./navigation";
import { DesktopMenu } from "./DesktopMenu";
import { MobileMenu } from "./MobileMenu";
import { useNavbar } from "./useNavbar";

export function Navbar() {
  const { isScrolled } = useNavbar();
  const navigate = useNavigate();

  return (
    <header
      className={cn(
        "fixed z-50 transition-all duration-500 ease-in-out",
        isScrolled
          ? [
              "left-4 right-4 top-3",
              "rounded-2xl",
              "border border-white/50",
              "bg-white/65",
              "shadow-lg shadow-slate-900/10",
              "backdrop-blur-2xl",
            ]
          : ["left-0 right-0 top-0", "border-b border-transparent", "bg-transparent"],
      )}
    >
      <ZContainer>
        <div
          className={cn(
            "flex items-center justify-between transition-all duration-500",
            isScrolled ? "h-16" : "h-20",
          )}
        >
          <ZLogo />

          <DesktopMenu items={navigation} />

          <div className="hidden lg:block">
            <div className="relative isolate">
              {/* Halo luminoso azul e verde */}
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  -inset-1.5
                  rounded-xl
                  bg-gradient-to-r
                  from-[#0078F8]
                  via-[#00E860]
                  to-[#0078F8]
                  opacity-70
                  blur-sm
                  animate-[pulse_2.5s_ease-in-out_infinite]
                  motion-reduce:animate-none
                "
              />

              {/* Anel exterior pulsante */}
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  -inset-1
                  rounded-xl
                  border
                  border-[#00E860]
                  opacity-40
                  animate-[ping_2.5s_ease-in-out_infinite]
                  motion-reduce:animate-none
                "
              />

              <ZButton
                onClick={() => navigate("/contacto")}
                className="
                  relative
                  z-10
                  cursor-pointer
                  shadow-lg
                  shadow-[#0078F8]/30
                  transition-transform
                  duration-300
                  hover:scale-105
                  active:scale-95
                "
              >
                Solicitar Demonstração
              </ZButton>
            </div>
          </div>

          <MobileMenu />
        </div>
      </ZContainer>
    </header>
  );
}
