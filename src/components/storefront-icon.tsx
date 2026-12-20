type IconName =
  | "arrow-down"
  | "arrow-right"
  | "bag"
  | "check"
  | "close"
  | "menu"
  | "minus"
  | "plus"
  | "search"
  | "trash"
  | "whatsapp";

export function StorefrontIcon({
  name,
  size = 20,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.6,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...common}
    >
      {name === "arrow-down" && <path d="M12 5v14m-6-6 6 6 6-6" />}
      {name === "arrow-right" && <path d="M4 12h16m-7-7 7 7-7 7" />}
      {name === "bag" && (
        <>
          <path d="M5 8h14l1 13H4L5 8Z" />
          <path d="M9 9V6a3 3 0 0 1 6 0v3" />
        </>
      )}
      {name === "check" && <path d="m5 12 4 4L19 6" />}
      {name === "close" && <path d="m6 6 12 12M18 6 6 18" />}
      {name === "menu" && <path d="M4 7h16M4 12h16M4 17h16" />}
      {name === "minus" && <path d="M5 12h14" />}
      {name === "plus" && <path d="M12 5v14m-7-7h14" />}
      {name === "search" && (
        <>
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4 4" />
        </>
      )}
      {name === "trash" && (
        <>
          <path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" />
        </>
      )}
      {name === "whatsapp" && (
        <>
          <path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4.1A8 8 0 1 1 20 11.6Z" />
          <path d="M9 8.5c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .5l-.5.6c-.2.2-.2.4 0 .6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.6.5-1-.1-2.2-.7-3.4-1.7-1.2-1.1-2-2.3-2.3-3.3-.2-.9.1-1.7.6-2.1Z" />
        </>
      )}
    </svg>
  );
}
