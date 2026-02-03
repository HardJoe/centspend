"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import GameSetup, { type GameLevel } from "./GameSetup";
import QuizGame from "./QuizGame";
import ScoreScreen from "./ScoreScreen";

type GameState = "welcome" | "playing" | "finished";
export const TOTAL_QUESTIONS = 5;

export const generatePrice = (min: number, max: number) => {
  const price = Math.random() * (max - min) + min;
  return Math.round(price * 100) / 100;
};

export default function Quiz() {
  const [gameState, setGameState] = useState<GameState>("welcome");
  const [priceRange, setPriceRange] = useState({ min: 10, max: 100 });
  const [gameLevel, setGameLevel] = useState<GameLevel>("perfect-pay");
  const [questions, setQuestions] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const { toast } = useToast();

  const handleStartQuiz = (min: number, max: number, level: GameLevel) => {
    if (min >= max || min < 0) {
      toast({
        title: "Invalid Range",
        description:
          "Minimum price must be less than maximum price, and not negative.",
        variant: "destructive",
      });
      return;
    }
    setPriceRange({ min, max });
    setGameLevel(level);
    const newQuestions = Array.from({ length: TOTAL_QUESTIONS }, () =>
      generatePrice(min, max)
    );
    setQuestions(newQuestions);
    setScore(0);
    setGameState("playing");
  };

  const handleQuizFinish = (finalScore: number) => {
    setScore(finalScore);
    setGameState("finished");
  };

  const handleRestart = () => {
    setGameState("welcome");
  };

  if (gameState === "welcome") {
    return <GameSetup defaultRange={priceRange} onStartQuiz={handleStartQuiz} />;
  }

  if (gameState === "playing") {
    return <QuizGame questions={questions} gameLevel={gameLevel} priceRange={priceRange} onQuizFinish={handleQuizFinish} />;
  }

  if (gameState === "finished") {
    return (
      <ScoreScreen
        score={score}
        totalQuestions={TOTAL_QUESTIONS}
        onRestart={handleRestart}
      />
    );
  }

  return null;
}
