import Badge from "./Badge";

interface CardProps {
  title: string;
  subtitle: string;
  duration: string;
  location?: string;
  bullets?: string[];
  tags?: string[];
}

const Card = ({
  title,
  subtitle,
  duration,
  location,
  bullets = [],
  tags = [],
}: CardProps) => {
  return (
    <div className="relative group transition-all duration-300 rounded-lg p-4 sm:p-5 border border-gray-100 hover:border-[var(--accent-border)] dark:border-zinc-800/80 dark:hover:border-[var(--accent-border)] hover:bg-gray-50/50 dark:hover:bg-zinc-800/20 shadow-sm hover:shadow-md">
      {/* Top row with title and duration */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-4 mb-2">
        <div>
          <h3 className="text-lg font-bold text-[var(--text-h)] leading-tight group-hover:text-[var(--accent)] transition-colors">
            {title}
          </h3>
          <p className="text-sm sm:text-base font-medium text-gray-700 dark:text-zinc-300 mt-1">
            {subtitle}
          </p>
        </div>
        <div className="text-left sm:text-right shrink-0">
          <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-600 dark:bg-zinc-800 dark:text-zinc-400">
            {duration}
          </span>
          {location && (
            <p className="text-xs text-gray-500 dark:text-zinc-500 mt-1">
              {location}
            </p>
          )}
        </div>
      </div>

      {/* Bullet points */}
      {bullets.length > 0 && (
        <ul className="list-disc pl-5 mt-3 space-y-1.5 text-sm text-gray-600 dark:text-zinc-400">
          {bullets.map((bullet, idx) => (
            <li key={idx} className="leading-relaxed">
              {bullet}
            </li>
          ))}
        </ul>
      )}

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {tags.map((tag, idx) => (
            <Badge key={idx} text={tag} variant="neutral" />
          ))}
        </div>
      )}
    </div>
  );
};

export default Card;
