import { Facebook, Youtube } from "lucide-react";

const AuthorHeader = () => {
  return (
    <div className="glass-strong rounded-2xl px-6 py-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6 shadow-lg">
      <div className="flex items-center gap-2">
        <span className="text-2xl">✍️</span>
        <span className="font-bold text-foreground text-lg">
          Author: <span className="gradient-text">Tuấn và Quân</span>
        </span>
      </div>
      <div className="flex items-center gap-3">
        <a
          href="https://www.facebook.com/tuanvaquan"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ocean-light text-ocean hover:bg-ocean hover:text-primary-foreground transition-all text-sm font-semibold"
        >
          <Facebook className="w-4 h-4" />
          Facebook
        </a>
        <a
          href="https://www.youtube.com/@tuanvaquanfptu"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-destructive/10 text-destructive hover:bg-destructive hover:text-primary-foreground transition-all text-sm font-semibold"
        >
          <Youtube className="w-4 h-4" />
          YouTube
        </a>
      </div>
    </div>
  );
};

export default AuthorHeader;
