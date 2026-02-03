interface LogoProps {
  className?: string;
}

const Logo = ({ className = 'h-10 w-auto' }: LogoProps) => {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Logo Erasmus+"
    >
      {/* EU Blue Circle */}
      <circle cx="24" cy="24" r="22" fill="#003399" />
      
      {/* EU Stars Circle */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x = 24 + 16 * Math.cos(angle);
        const y = 24 + 16 * Math.sin(angle);
        return (
          <polygon
            key={i}
            points={`${x},${y - 3} ${x + 1},${y - 1} ${x + 3},${y - 1} ${x + 1.5},${y + 0.5} ${x + 2},${y + 3} ${x},${y + 1.5} ${x - 2},${y + 3} ${x - 1.5},${y + 0.5} ${x - 3},${y - 1} ${x - 1},${y - 1}`}
            fill="#FFCC00"
          />
        );
      })}
      
      {/* Plus Symbol */}
      <rect x="20" y="14" width="8" height="20" rx="2" fill="white" />
      <rect x="14" y="20" width="20" height="8" rx="2" fill="white" />
    </svg>
  );
};

export default Logo;
