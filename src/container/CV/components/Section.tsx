import type { ReactNode } from "react";

const Section = ({
  title,
  icon,
  children,
  className = "",
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) => {
  return (
    <section className={`mb-8 sm:mb-10 text-left avoid-break ${className}`}>
      <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[var(--border)]">
        {icon && (
          <div className="text-[var(--accent)] flex items-center justify-center">
            {icon}
          </div>
        )}
        <h2 className="text-xl sm:text-2xl font-semibold text-[var(--text-h)] tracking-tight m-0">
          {title}
        </h2>
      </div>
      <div className="space-y-6">
        {children}
      </div>
    </section>
  );
};

export default Section;
