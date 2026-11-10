import { cn } from "@/lib/utils";

interface LogoProps {
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const Logo = ({ showText = true, size = "md", className }: LogoProps) => {
  const sizes = {
    sm: { icon: 24, text: "text-base" },
    md: { icon: 32, text: "text-lg" },
    lg: { icon: 40, text: "text-xl" },
  };

  const { icon: iconSize, text: textSize } = sizes[size];

  return (
    <div className={cn("flex items-center gap-2.5 group/logo", className)}>
      {/* Icon Mark - flat-bottom rounded rectangle for optical balance */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
        aria-hidden="true"
      >
        {/* Rounded rectangle container - no tail for horizontal lockup */}
        <rect
          x="4"
          y="4"
          width="24"
          height="24"
          rx="6"
          fill="hsl(var(--primary))"
        />
        <text
          x="16"
          y="22"
          textAnchor="middle"
          fill="hsl(var(--primary-foreground))"
          fontSize="18"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          P
        </text>
      </svg>

      {/* Wordmark - clean, upright, confident */}
      {showText && (
        <span className={cn("font-bold text-foreground tracking-tight", textSize)}>
          <span className="font-extrabold">P</span>
          <span>ropel</span>
          {" "}
          <span className="text-primary font-semibold">Up</span>
        </span>
      )}
    </div>
  );
};

export default Logo;
