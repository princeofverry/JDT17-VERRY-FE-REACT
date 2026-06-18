import dummyProfile from "../../../assets/dummy-profile.png";

const Avatar = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative inline-block ${className}`}>
      <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-gray-100 dark:border-zinc-800 shadow-md transition-transform duration-300 hover:scale-105">
        <img
          src={dummyProfile}
          alt="Verry Kurniawan Profile Picture"
          className="w-full h-full object-cover"
        />
      </div>
      <span 
        className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 w-4 h-4 bg-green-500 border-2 border-white dark:border-zinc-900 rounded-full animate-pulse" 
        title="Open to opportunities"
      />
    </div>
  );
};

export default Avatar;
