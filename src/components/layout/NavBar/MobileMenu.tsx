import { useState } from "react";
import { Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { ZButton } from "@/components/common/ZButton";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import { navigation } from "./navigation";
import { NavigationItem } from "./NavigationItem";

export function MobileMenu() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  function handleDemoClick() {
    setOpen(false);
    navigate("/contacto");
  }

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <ZButton
              variant="ghost"
              size="icon"
              aria-label="Abrir menu"
              className="cursor-pointer"
            />
          }
        >
          <Menu size={22} strokeWidth={2} />
        </SheetTrigger>

        <SheetContent side="right">
          <div className="mt-10 flex flex-col gap-1 px-2">
            {navigation.map((item) => (
              <NavigationItem
                key={item.href}
                item={item}
                variant="mobile"
                onClick={() => setOpen(false)}
              />
            ))}

            <div className="relative isolate mx-2 mt-5">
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
                className="
                  relative
                  z-10
                  w-full
                  cursor-pointer
                  shadow-lg
                  shadow-[#0078F8]/30
                  transition-transform
                  duration-300
                  hover:scale-[1.02]
                  active:scale-95
                "
                onClick={handleDemoClick}
              >
                Solicitar Demonstração
              </ZButton>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
