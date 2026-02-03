"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type GameLevel = "perfect-pay" | "smart-spender" | "money-master";

type GameSetupProps = {
  defaultRange: { min: number; max: number };
  onStartQuiz: (min: number, max: number, level: GameLevel) => void;
};

const levels = [
  {
    id: "perfect-pay" as GameLevel,
    name: "Perfect Pay",
    description: "Pay the exact amount with unlimited coins and bills",
    color: "bg-green-500/10 border-green-500/50 hover:bg-green-500/20",
    activeColor: "bg-green-500/30 border-green-500 ring-2 ring-green-500",
  },
  {
    id: "smart-spender" as GameLevel,
    name: "Smart Spender",
    description:
      "Pay the exact amount with limited coins and bills; your change stash refills after each purchase",
    color: "bg-blue-500/10 border-blue-500/50 hover:bg-blue-500/20",
    activeColor: "bg-blue-500/30 border-blue-500 ring-2 ring-blue-500",
  },
  {
    id: "money-master" as GameLevel,
    name: "Money Master",
    description:
      "Exact change not required; limited coins and bills; your change stash does not refill",
    color: "bg-purple-500/10 border-purple-500/50 hover:bg-purple-500/20",
    activeColor: "bg-purple-500/30 border-purple-500 ring-2 ring-purple-500",
  },
];

export default function GameSetup({
  defaultRange,
  onStartQuiz,
}: GameSetupProps) {
  const [range, setRange] = useState(defaultRange);
  const [selectedLevel, setSelectedLevel] = useState<GameLevel>("perfect-pay");

  return (
    <div className="flex items-center justify-center min-h-full p-4">
      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-center">
            Welcome to CentSpend!
          </CardTitle>
          <CardDescription className="text-center">
            Choose your difficulty level and set a price range for your quiz.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Level Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Difficulty Level</Label>
            <div className="space-y-3">
              {levels.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setSelectedLevel(level.id)}
                  className={cn(
                    "w-full text-left p-4 rounded-lg border-2 transition-all cursor-pointer",
                    selectedLevel === level.id
                      ? level.activeColor
                      : level.color,
                  )}
                >
                  <div className="font-bold text-lg">{level.name}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {level.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Price Range</Label>
            <div className="flex gap-4">
              <div className="space-y-2 flex-1">
                <Label htmlFor="min-price">Min Price (€)</Label>
                <Input
                  id="min-price"
                  type="number"
                  value={range.min}
                  onChange={(e) =>
                    setRange({ ...range, min: Number(e.target.value) })
                  }
                  min="0"
                />
              </div>
              <div className="space-y-2 flex-1">
                <Label htmlFor="max-price">Max Price (€)</Label>
                <Input
                  id="max-price"
                  type="number"
                  value={range.max}
                  onChange={(e) =>
                    setRange({ ...range, max: Number(e.target.value) })
                  }
                  min={range.min + 1}
                />
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={() => onStartQuiz(range.min, range.max, selectedLevel)}
            className="w-full font-bold"
          >
            Start Quiz <ArrowRight className="ml-2" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
