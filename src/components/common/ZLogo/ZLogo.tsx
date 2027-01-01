import { Link } from "react-router-dom";

interface ZLogoProps {
  variant?: "full" | "icon";
}

export function ZLogo({ variant = "full" }: ZLogoProps) {
  return (
    <Link to="/" aria-label="Zenda - Página inicial" className="flex shrink-0 items-center">
      {variant === "full" ? (
        <img
          src="/imagens/01_Zenda_sem_slogan_transparente.png"
          alt="Zenda"
          className="
            h-12
            w-auto
            object-contain
            transition-all
            duration-300
            sm:h-14
          "
        />
      ) : (
        <span className="relative block h-10 w-10 overflow-hidden">
          <img
            src="/imagens/01_Zenda_sem_slogan_transparente.png"
            alt=""
            aria-hidden="true"
            className="
              absolute
              left-0
              top-0
              h-10
              w-[120px]
              max-w-none
              object-contain
              object-left
            "
          />
        </span>
      )}
    </Link>
  );
}
