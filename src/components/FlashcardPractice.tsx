import { useState, useCallback } from "react";
import { Volume2, Eye, EyeOff, ChevronLeft, ChevronRight, Shuffle, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { lessons } from "@/data/japaneseQuestions";

const speakJapanese = (text: string) => {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.8;
  const voices = window.speechSynthesis.getVoices();
  const jaVoice = voices.find((v) => v.lang.startsWith("ja"));
  if (jaVoice) utterance.voice = jaVoice;
  window.speechSynthesis.speak(utterance);
};

const FlashcardPractice = () => {
  const [activeLessonId, setActiveLessonId] = useState(lessons[0].id);
  const activeLesson = lessons.find((l) => l.id === activeLessonId)!;

  const [activeGroupId, setActiveGroupId] = useState(activeLesson.groups[0].id);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const activeGroup = activeLesson.groups.find((g) => g.id === activeGroupId) || activeLesson.groups[0];
  const currentQuestion = activeGroup.questions[currentIndex];
  const progress = ((currentIndex + 1) / activeGroup.questions.length) * 100;

  const switchLesson = useCallback((lessonId: string) => {
    setActiveLessonId(lessonId);
    const lesson = lessons.find((l) => l.id === lessonId)!;
    setActiveGroupId(lesson.groups[0].id);
    setCurrentIndex(0);
    setShowAnswer(false);
  }, []);

  const switchGroup = useCallback((groupId: string) => {
    setActiveGroupId(groupId);
    setCurrentIndex(0);
    setShowAnswer(false);
  }, []);

  const navigate = useCallback((dir: 1 | -1) => {
    setCurrentIndex((prev) => {
      const next = prev + dir;
      if (next < 0) return activeGroup.questions.length - 1;
      if (next >= activeGroup.questions.length) return 0;
      return next;
    });
    setShowAnswer(false);
  }, [activeGroup.questions.length]);

  const randomQuestion = useCallback(() => {
    const idx = Math.floor(Math.random() * activeGroup.questions.length);
    setCurrentIndex(idx);
    setShowAnswer(false);
  }, [activeGroup.questions.length]);

  return (
    <div className="space-y-6">
      {/* Lesson Tabs */}
      <div className="flex gap-2 justify-center flex-wrap">
        {lessons.map((lesson) => (
          <button
            key={lesson.id}
            onClick={() => switchLesson(lesson.id)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              activeLessonId === lesson.id
                ? "glass-strong shadow-lg scale-105 text-foreground ring-2 ring-primary/40"
                : "glass text-muted-foreground hover:text-foreground hover:shadow-md"
            }`}
          >
            <span className="font-japanese text-xs block">{lesson.titleJp}</span>
            <span>{lesson.title}</span>
          </button>
        ))}
      </div>

      {/* Group Tabs */}
      <div className="flex flex-wrap gap-2 justify-center">
        {activeLesson.groups.map((group) => (
          <button
            key={group.id}
            onClick={() => switchGroup(group.id)}
            className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
              activeGroupId === group.id
                ? "glass-strong shadow-md text-foreground ring-2 ring-lavender/40"
                : "glass text-muted-foreground hover:text-foreground hover:shadow"
            }`}
          >
            <span className="font-japanese text-xs block">{group.titleJp}</span>
            <span className="text-xs">{group.title}</span>
          </button>
        ))}
      </div>

      {/* Group Info */}
      <div className="text-center space-y-1">
        <div className="flex items-center justify-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">{activeGroup.description}</span>
        </div>
        <Badge variant="secondary" className="font-japanese text-xs">
          {activeGroup.form}
        </Badge>
      </div>

      {/* Progress */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Câu {currentIndex + 1} / {activeGroup.questions.length}</span>
          <span>#{currentQuestion.id}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Card */}
      <Card className="glass-strong shadow-xl border-0">
        <CardContent className="p-6 space-y-5">
          {/* Question */}
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">Câu hỏi</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-primary hover:bg-primary/10"
                onClick={() => speakJapanese(currentQuestion.questionJp)}
                title="Nghe câu hỏi"
              >
                <Volume2 className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-xl sm:text-2xl font-japanese font-medium leading-relaxed text-foreground">
              {currentQuestion.questionJp}
            </p>
            <p className="text-sm text-muted-foreground italic">{currentQuestion.questionRomaji}</p>
            <p className="text-sm text-secondary-foreground">{currentQuestion.questionVi}</p>
          </div>

          <div className="border-t border-border/50" />

          {/* Answer */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-lavender">Đáp án</span>
              <div className="flex gap-1">
                {showAnswer && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-lavender hover:bg-lavender-light"
                    onClick={() => speakJapanese(currentQuestion.answerJp)}
                    title="Nghe đáp án"
                  >
                    <Volume2 className="w-5 h-5" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-lavender hover:bg-lavender-light"
                  onClick={() => setShowAnswer(!showAnswer)}
                  title={showAnswer ? "Ẩn đáp án" : "Hiện đáp án"}
                >
                  {showAnswer ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </Button>
              </div>
            </div>

            {showAnswer ? (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-2 rounded-xl p-4 bg-lavender-light/50">
                <p className="text-xl sm:text-2xl font-japanese font-medium leading-relaxed text-foreground">
                  {currentQuestion.answerJp}
                </p>
                <p className="text-sm text-muted-foreground italic">{currentQuestion.answerRomaji}</p>
                <p className="text-sm text-secondary-foreground">{currentQuestion.answerVi}</p>
              </div>
            ) : (
              <button
                onClick={() => setShowAnswer(true)}
                className="w-full py-6 rounded-xl border-2 border-dashed border-border/60 hover:border-lavender/50 transition-colors flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <Eye className="w-4 h-4" />
                <span className="text-sm">Nhấn để xem đáp án</span>
              </button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-3">
        <Button variant="outline" size="icon" onClick={() => navigate(-1)} title="Câu trước" className="glass border-0 shadow">
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button variant="outline" onClick={randomQuestion} className="gap-2 glass border-0 shadow">
          <Shuffle className="w-4 h-4" />
          <span className="text-sm">Ngẫu nhiên</span>
        </Button>
        <Button variant="outline" size="icon" onClick={() => navigate(1)} title="Câu sau" className="glass border-0 shadow">
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default FlashcardPractice;
