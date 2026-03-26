import { useState, useCallback } from "react";
import { Eye, EyeOff, ChevronLeft, ChevronRight, Volume2, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { readingPassages } from "@/data/readingPassages";

const speakJapanese = (text: string) => {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.75;
  const voices = window.speechSynthesis.getVoices();
  const jaVoice = voices.find((v) => v.lang.startsWith("ja"));
  if (jaVoice) utterance.voice = jaVoice;
  window.speechSynthesis.speak(utterance);
};

const ReadingPractice = () => {
  const [currentPassageIndex, setCurrentPassageIndex] = useState(0);
  const [showRomaji, setShowRomaji] = useState(false);

  const passage = readingPassages[currentPassageIndex];

  const navigate = useCallback((dir: 1 | -1) => {
    setCurrentPassageIndex((prev) => {
      const next = prev + dir;
      if (next < 0) return readingPassages.length - 1;
      if (next >= readingPassages.length) return 0;
      return next;
    });
    setShowRomaji(false);
  }, []);

  const speakAll = () => {
    const allText = passage.japaneseLines.join("　");
    speakJapanese(allText);
  };

  return (
    <div className="space-y-6">
      {/* Passage Selector */}
      <div className="flex flex-wrap gap-2 justify-center">
        {readingPassages.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => { setCurrentPassageIndex(idx); setShowRomaji(false); }}
            className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
              idx === currentPassageIndex
                ? "glass-strong shadow-lg text-foreground ring-2 ring-ocean/40 scale-110"
                : "glass text-muted-foreground hover:text-foreground hover:shadow"
            }`}
          >
            {p.id}
          </button>
        ))}
      </div>

      {/* Passage Title */}
      <div className="text-center space-y-1">
        <h3 className="text-xl font-bold text-foreground">{passage.titleVi}</h3>
        <p className="text-lg font-japanese text-primary font-semibold">{passage.titleJp}</p>
      </div>

      {/* Reading Card */}
      <Card className="glass-strong shadow-xl border-0">
        <CardContent className="p-6 space-y-4">
          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-ocean" />
              <span className="text-sm font-semibold text-ocean uppercase tracking-wider">Đọc hiểu</span>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-ocean hover:bg-ocean-light"
                onClick={speakAll}
                title="Nghe toàn bộ"
              >
                <Volume2 className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-lavender hover:bg-lavender-light"
                onClick={() => setShowRomaji(!showRomaji)}
                title={showRomaji ? "Ẩn Romaji" : "Hiện Romaji"}
              >
                {showRomaji ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Japanese Lines */}
          <div className="space-y-3">
            {passage.japaneseLines.map((line, idx) => (
              <div key={idx} className="group">
                <div className="flex items-start gap-3">
                  <span className="text-xs text-muted-foreground/50 mt-1.5 w-5 text-right shrink-0">{idx + 1}</span>
                  <div className="flex-1">
                    <p className="text-lg sm:text-xl font-japanese font-medium leading-relaxed text-foreground">
                      {line}
                    </p>
                    {showRomaji && (
                      <p className="text-sm text-ocean/80 italic mt-1 animate-in fade-in slide-in-from-top-1 duration-200">
                        {passage.romajiLines[idx]}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground/40 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                    onClick={() => speakJapanese(line)}
                    title="Nghe câu này"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Show/Hide Romaji Button */}
          {!showRomaji && (
            <button
              onClick={() => setShowRomaji(true)}
              className="w-full py-4 rounded-xl border-2 border-dashed border-border/60 hover:border-ocean/50 transition-colors flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <Eye className="w-4 h-4" />
              <span className="text-sm">Nhấn để xem Romaji</span>
            </button>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-3">
        <Button variant="outline" size="icon" onClick={() => navigate(-1)} title="Bài trước" className="glass border-0 shadow">
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <span className="text-sm text-muted-foreground font-medium">
          Bài {currentPassageIndex + 1} / {readingPassages.length}
        </span>
        <Button variant="outline" size="icon" onClick={() => navigate(1)} title="Bài sau" className="glass border-0 shadow">
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default ReadingPractice;
