"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  euroDenominations,
  formatCurrency,
  type Denomination,
} from "@/lib/money";
import { cn } from "@/lib/utils";
import { ArrowRight, RotateCcw, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { TOTAL_QUESTIONS } from "./Quiz";

type QuizGameProps = {
  questions: number[];
  onQuizFinish: (finalScore: number) => void;
};

type AnswerState = "unanswered" | "correct" | "incorrect";

export default function QuizGame({ questions, onQuizFinish }: QuizGameProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedDenominations, setSelectedDenominations] = useState<
    Denomination[]
  >([]);
  const [score, setScore] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>("unanswered");

  const { toast } = useToast();

  const targetPrice = useMemo(
    () => questions[currentQuestionIndex] || 0,
    [questions, currentQuestionIndex],
  );
  const currentTotal = useMemo(
    () => selectedDenominations.reduce((sum, item) => sum + item.value, 0),
    [selectedDenominations],
  );

  const handleDenominationClick = (denomination: Denomination) => {
    if (answerState !== "unanswered") return;
    setSelectedDenominations((prev) => [...prev, denomination]);
  };

  const handleRemoveDenomination = (indexToRemove: number) => {
    if (answerState !== "unanswered") return;
    setSelectedDenominations((prev) =>
      prev.filter((_, index) => index !== indexToRemove),
    );
  };

  const handleCheckAnswer = () => {
    if (Math.abs(currentTotal - targetPrice) < 0.001) {
      setAnswerState("correct");
      setScore((s) => s + 1);
      toast({
        title: "Correct!",
        description: `You matched ${formatCurrency(targetPrice)} perfectly.`,
      });
    } else {
      setAnswerState("incorrect");
      toast({
        title: "Not quite!",
        description: `Your total is ${formatCurrency(
          currentTotal,
        )}. Try again.`,
        variant: "destructive",
      });
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
      setCurrentQuestionIndex((i) => i + 1);
      setSelectedDenominations([]);
      setAnswerState("unanswered");
    } else {
      onQuizFinish(score);
    }
  };

  const handleResetIncorrect = () => {
    setAnswerState("unanswered");
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      <header className="space-y-2">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold font-headline">
            Question {currentQuestionIndex + 1} of {TOTAL_QUESTIONS}
          </h1>
          <p className="text-lg font-medium">Score: {score}</p>
        </div>
        <Progress
          value={((currentQuestionIndex + 1) / TOTAL_QUESTIONS) * 100}
          className="w-full h-2"
        />
      </header>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl font-headline">
            Match this Price:{" "}
            <span
              className={cn(
                "text-2xl font-bold font-headline text-center transition-colors p-2 rounded-lg",
                answerState === "unanswered" && "bg-secondary",
                answerState === "correct" &&
                  "bg-accent/30 text-accent-foreground",
                answerState === "incorrect" &&
                  "bg-destructive/30 text-destructive animate-shake",
              )}
            >
              {formatCurrency(targetPrice)}
            </span>
          </CardTitle>
          <CardAction>
            {answerState === "unanswered" && (
              <Button onClick={handleCheckAnswer} className="w-full font-bold">
                Check Answer
              </Button>
            )}
            {answerState === "correct" && (
              <Button
                onClick={handleNextQuestion}
                className="w-full font-bold bg-accent hover:bg-accent/80 text-accent-foreground"
              >
                Next Question <ArrowRight className="ml-2" />
              </Button>
            )}
            {answerState === "incorrect" && (
              <Button
                onClick={handleResetIncorrect}
                variant="destructive"
                className="w-full font-bold"
              >
                Try Again <RotateCcw className="ml-2" />
              </Button>
            )}
          </CardAction>
        </CardHeader>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          {/* <CardTitle className="text-xl font-headline flex items-center gap-2">
            Your Total:
            <span className="text-4xl font-bold font-headline text-center rounded-lg bg-secondary px-4 py-2">
              {formatCurrency(currentTotal)}
            </span>
          </CardTitle>
          <CardDescription>Click money to add it up.</CardDescription> */}
        </CardHeader>
        <CardContent>
          <div className="h-32 overflow-y-auto p-2 border rounded-lg bg-background flex flex-wrap gap-2 items-start content-start">
            {selectedDenominations.length === 0 ? (
              <p className="text-muted-foreground text-sm self-center text-center w-full">
                Your selected money will appear here.
              </p>
            ) : (
              selectedDenominations.map((denom, index) => (
                <button
                  key={index}
                  onClick={() => handleRemoveDenomination(index)}
                  className="relative group bg-secondary text-secondary-foreground rounded-md px-2 py-1 text-sm font-semibold"
                  aria-label={`Remove ${formatCurrency(denom.value)}`}
                >
                  {formatCurrency(denom.value)}
                  <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 className="w-4 h-4 bg-destructive text-destructive-foreground rounded-full p-0.5" />
                  </div>
                </button>
              ))
            )}
          </div>

          <div className="mt-6 flex flex-col gap-4">
            <div>
              <h3 className="font-bold mb-2">Banknotes</h3>
              <div className="flex flex-wrap gap-2">
                {euroDenominations
                  .filter((d) => d.type === "banknote")
                  .map((denom) => (
                    <Button
                      key={denom.value}
                      variant="outline"
                      onClick={() => handleDenominationClick(denom)}
                      disabled={answerState !== "unanswered"}
                      className="font-mono text-lg flex-grow sm:flex-grow-0"
                    >
                      {formatCurrency(denom.value)}
                    </Button>
                  ))}
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-2">Coins</h3>
              <div className="flex flex-wrap gap-2">
                {euroDenominations
                  .filter((d) => d.type === "coin")
                  .map((denom) => (
                    <Button
                      key={denom.value}
                      variant="outline"
                      onClick={() => handleDenominationClick(denom)}
                      disabled={answerState !== "unanswered"}
                      className="font-mono text-base flex-grow sm:flex-grow-0"
                    >
                      {formatCurrency(denom.value)}
                    </Button>
                  ))}
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter></CardFooter>
      </Card>
    </div>
  );
}
