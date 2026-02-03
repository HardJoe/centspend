"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RotateCcw } from "lucide-react";

type ScoreScreenProps = {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
};

export default function ScoreScreen({
  score,
  totalQuestions,
  onRestart,
}: ScoreScreenProps) {
  const getFeedback = () => {
    const percentage = (score / totalQuestions) * 100;
    if (percentage === 100) return "Perfect score! You're an elite CentSpender!";
    if (percentage >= 80) return "Excellent! You've got a great eye for cash.";
    if (percentage >= 50) return "Good job! A little more practice and you'll be a pro.";
    return "Great effort! Keep practicing your money skills.";
  };

  return (
    <div className="flex items-center justify-center min-h-full p-4">
      <Card className="w-full max-w-md text-center shadow-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Quiz Complete!</CardTitle>
          <CardDescription>Here's how you did:</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-5xl font-bold font-headline">
            {score} / {totalQuestions}
          </p>
          <p className="text-lg text-muted-foreground">{getFeedback()}</p>
        </CardContent>
        <CardFooter>
          <Button onClick={onRestart} className="w-full font-bold">
            <RotateCcw className="mr-2" /> Play Again
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
