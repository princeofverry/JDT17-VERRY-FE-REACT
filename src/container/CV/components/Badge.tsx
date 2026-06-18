
const Badge = ({ 
  text, 
  variant = "accent" 
}: { 
  text: string; 
  variant?: "accent" | "neutral" | "success" 
}) => {
  const styles = {
    accent: "bg-[var(--accent-bg)] text-[var(--accent)] border-transparent",
    neutral: "bg-gray-100 text-gray-700 dark:bg-zinc-800 dark:text-zinc-300 border-transparent",
    success: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-transparent",
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${styles[variant]} transition-all duration-200 hover:-translate-y-0.5 select-none shadow-sm`}>
      {text}
    </span>
  );
};

export default Badge;
