const SIZES = {
  sm: "h-11 w-11 p-1.5 rounded-lg",
  md: "h-14 w-14 p-2 rounded-xl",
  lg: "h-20 w-20 p-2.5 rounded-2xl",
};

/** Company logo on a white plate, so logos stay legible in dark mode too. */
export default function CompanyLogo({ src, size = "md", className = "" }) {
  return (
    <span
      className={`grid shrink-0 place-items-center border border-rule bg-white ${SIZES[size]} ${className}`}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        className="max-h-full max-w-full object-contain"
      />
    </span>
  );
}
