import { useState } from "react";
import { BookOpen, MessageSquare } from "lucide-react";
import AuthorHeader from "@/components/AuthorHeader";
import FlashcardPractice from "@/components/FlashcardPractice";
import ReadingPractice from "@/components/ReadingPractice";
import readingBanner from "@/assets/reading-banner.jpg";

type Tab = "flashcard" | "reading";

const Index = () => {
  const [activeTab, setActiveTab] = useState<Tab>("flashcard");

  return (
    <div className="min-h-screen gradient-bg">
      {/* Banner */}
      <div className="relative w-full h-56 sm:h-72 md:h-80 overflow-hidden">
        <img
          src={readingBanner}
          alt="Anime girl studying Japanese with sakura blossoms"
          className="w-full h-full object-cover object-top"
          width={1920}
          height={512}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-lavender/10" />
        <div className="absolute bottom-6 left-0 right-0 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground drop-shadow-xl font-japanese tracking-tight">
            🌸 Luyện Tập Tiếng Nhật
          </h1>
          <p className="text-sm sm:text-base text-primary-foreground/90 drop-shadow-lg mt-2 font-medium">
            にほんご の れんしゅう — Hỏi đáp & Luyện đọc
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Author Header */}
        <AuthorHeader />

        {/* Tab Switcher */}
        <div className="flex justify-center">
          <div className="glass-strong rounded-2xl p-1.5 flex gap-1 shadow-lg">
            <button
              onClick={() => setActiveTab("flashcard")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === "flashcard"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Luyện Hỏi Đáp
            </button>
            <button
              onClick={() => setActiveTab("reading")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === "reading"
                  ? "bg-ocean text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Luyện Đọc
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === "flashcard" ? <FlashcardPractice /> : <ReadingPractice />}

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground pb-4">
          🌸 Chúc bạn học tiếng Nhật vui vẻ! がんばってください！
        </p>
      </div>
    </div>
  );
};

export default Index;
