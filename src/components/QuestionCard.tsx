import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Question } from "@/components/CareerQuestionnaire";

interface QuestionCardProps {
  question: Question;
  selectedAnswer?: string;
  onAnswer: (questionId: number, answer: string) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswer,
  onAnswer,
}) => {
  return (
    <Card className="max-w-2xl mx-auto p-8 bg-gradient-card border-0 shadow-card animate-slide-in">
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-foreground leading-relaxed">
          {question.question}
        </h2>

        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === option.value;
            return (
              <Button
                key={option.value}
                variant="outline"
                className={`w-full p-6 h-auto text-left justify-start relative group transition-all duration-300 ${
                  isSelected
                    ? "border-primary bg-secondary"
                    : "border-border hover:border-primary hover:bg-secondary/50"
                }`}
                onClick={() => onAnswer(question.id, option.value)}
              >
                <div className="flex items-start gap-4 w-full">
                  <div
                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      isSelected
                        ? "border-primary bg-primary"
                        : "border-muted-foreground group-hover:border-primary"
                    }`}
                  >
                    {isSelected && (
                      <Check className="w-3 h-3 text-primary-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-sm text-muted-foreground">
                        {String.fromCharCode(97 + index)}
                      </span>
                      <span className="text-foreground leading-relaxed">
                        {option.label}
                      </span>
                    </div>
                  </div>
                </div>
              </Button>
            );
          })}
        </div>
      </div>
    </Card>
  );
};
