import Avatar from "./Avatar";

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 md:gap-8 pb-8 border-b border-[var(--border)] mb-8">
      {/* Profile Info Details */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-5 sm:gap-6 text-center md:text-left">
        <Avatar />
        <div className="mt-2 md:mt-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-h)] tracking-tight leading-none m-0 mb-2">
            Verry Kurniawan
          </h1>
          <p className="text-lg sm:text-xl font-semibold text-[var(--accent)] mb-4">
            Fullstack Software Engineer
          </p>
          
          {/* Contact Details Grid */}
          <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2.5 text-sm sm:text-base text-gray-600 dark:text-zinc-400">
            <span className="flex items-center gap-1.5 hover:text-[var(--text-h)] transition-colors">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Bekasi, Jawa Barat
            </span>
            <span className="hidden md:inline text-gray-300 dark:text-zinc-700">|</span>
            <a href="tel:+6285156455174" className="flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +62 851 5645 5174
            </a>
            <span className="hidden md:inline text-gray-300 dark:text-zinc-700">|</span>
            <a href="mailto:vexykrwn@gmail.com" className="flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              vexykrwn@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="flex gap-3 shrink-0 self-center md:self-start no-print">
        <a
          href="https://linkedin.com/in/verry-kurniawan"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg bg-[#0077b5]/10 text-[#0077b5] border border-[#0077b5]/20 hover:bg-[#0077b5]/20 hover:-translate-y-0.5 transition-all duration-200"
        >
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
          LinkedIn
        </a>
        <a
          href="https://ourl.in/@verry"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-950/40 hover:-translate-y-0.5 transition-all duration-200"
        >
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          Portfolio
        </a>
      </div>
    </div>
  );
};

export default Header;
