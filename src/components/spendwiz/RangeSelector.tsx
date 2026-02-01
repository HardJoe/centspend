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

type RangeSelectorProps = {
  defaultRange: { min: number; max: number };
  onStartQuiz: (min: number, max: number) => void;
};

export default function RangeSelector({
  defaultRange,
  onStartQuiz,
}: RangeSelectorProps) {
  const [range, setRange] = useState(defaultRange);

  return (
    <div className="flex items-center justify-center min-h-full p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-center">
            Welcome to SpendWiz!
          </CardTitle>
          <CardDescription className="text-center">
            Set a price range for your quiz.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="space-y-2 flex-1">
              <Label htmlFor="min-price">Min Price (€)</Label>
              <Input
                id="min-price"
                type="number"
                value={range.min}
                onChange={(e) => setRange({ ...range, min: Number(e.target.value) })}
                min="0"
              />
            </div>
            <div className="space-y-2 flex-1">
              <Label htmlFor="max-price">Max Price (€)</Label>
              <Input
                id="max-price"
                type="number"
                value={range.max}
                onChange={(e) => setRange({ ...range, max: Number(e.target.value) })}
                min={range.min + 1}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={() => onStartQuiz(range.min, range.max)}
            className="w-full font-bold"
          >
            Start Quiz <ArrowRight className="ml-2" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
