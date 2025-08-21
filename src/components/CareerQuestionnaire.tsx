import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChevronRight, ChevronLeft, Sparkles } from "lucide-react";
import { QuestionCard } from "./QuestionCard";
import { ResultsCard } from "@/components/ResultsCard";

export interface Question {
  id: number;
  question: string;
  options: {
    label: string;
    value: string;
    category: "technical" | "leadership" | "business" | "security";
  }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "What kind of problems do you enjoy solving the most?",
    options: [
      {
        label: "Logical puzzles & coding challenges",
        value: "a",
        category: "technical",
      },
      {
        label: "Security & risk-related challenges",
        value: "b",
        category: "security",
      },
      {
        label: "People-related conflicts & team growth",
        value: "c",
        category: "leadership",
      },
      {
        label: "Market trends, finance, or business opportunities",
        value: "d",
        category: "business",
      },
    ],
  },
  {
    id: 2,
    question: "Which environment excites you the most?",
    options: [
      {
        label: "Working with data & technology",
        value: "a",
        category: "technical",
      },
      {
        label: "Leading people & managing teams",
        value: "b",
        category: "leadership",
      },
      {
        label: "Analyzing businesses & consulting on improvements",
        value: "c",
        category: "business",
      },
      {
        label: "Building something new & innovative",
        value: "d",
        category: "technical",
      },
    ],
  },
  {
    id: 3,
    question: "How do you prefer to work on tasks?",
    options: [
      {
        label: "Independently, focusing deeply on one problem",
        value: "a",
        category: "technical",
      },
      {
        label: "Collaboratively in a team",
        value: "b",
        category: "leadership",
      },
      {
        label: "Flexible and dynamic, switching between multiple tasks",
        value: "c",
        category: "business",
      },
      {
        label: "Strategically, with focus on long-term outcomes",
        value: "d",
        category: "business",
      },
    ],
  },
  {
    id: 4,
    question: "Which subject area do you find most interesting?",
    options: [
      { label: "Mathematics & algorithms", value: "a", category: "technical" },
      {
        label: "Human behavior & organizational growth",
        value: "b",
        category: "leadership",
      },
      {
        label: "Business strategy, markets, and finance",
        value: "c",
        category: "business",
      },
      {
        label: "Security, networks & systems",
        value: "d",
        category: "security",
      },
    ],
  },
  {
    id: 5,
    question: "What motivates you the most at work?",
    options: [
      {
        label: "Solving complex technical problems",
        value: "a",
        category: "technical",
      },
      {
        label: "Helping others grow & succeed",
        value: "b",
        category: "leadership",
      },
      {
        label: "Seeing measurable results in sales, finance, or market growth",
        value: "c",
        category: "business",
      },
      {
        label: "Creating new products or businesses",
        value: "d",
        category: "business",
      },
    ],
  },
  {
    id: 6,
    question: "How do you handle stress or high-pressure situations?",
    options: [
      {
        label: "Dive into logical problem-solving",
        value: "a",
        category: "technical",
      },
      {
        label: "Organize & delegate tasks",
        value: "b",
        category: "leadership",
      },
      {
        label: "Motivate & support others",
        value: "c",
        category: "leadership",
      },
      {
        label: "Take bold decisions & risks",
        value: "d",
        category: "business",
      },
    ],
  },
  {
    id: 7,
    question: "If you had to choose a skill to master, what would it be?",
    options: [
      { label: "Coding / data analysis", value: "a", category: "technical" },
      {
        label: "Leadership / communication",
        value: "b",
        category: "leadership",
      },
      {
        label: "Financial modeling / market strategy",
        value: "c",
        category: "business",
      },
      {
        label: "Security / systems management",
        value: "d",
        category: "security",
      },
    ],
  },
  {
    id: 8,
    question: "How do you like to measure success?",
    options: [
      {
        label: "By solving technical challenges",
        value: "a",
        category: "technical",
      },
      {
        label: "By building strong teams & relationships",
        value: "b",
        category: "leadership",
      },
      {
        label: "By financial growth & market performance",
        value: "c",
        category: "business",
      },
      {
        label: "By protecting systems & information",
        value: "d",
        category: "security",
      },
    ],
  },
  {
    id: 9,
    question: "Which best describes your personality at work?",
    options: [
      {
        label: "Analytical & detail-oriented",
        value: "a",
        category: "technical",
      },
      { label: "Organized & structured", value: "b", category: "leadership" },
      { label: "Persuasive & creative", value: "c", category: "business" },
      { label: "Protective & vigilant", value: "d", category: "security" },
    ],
  },
  {
    id: 10,
    question: "What type of impact do you want to create?",
    options: [
      { label: "Technological innovation", value: "a", category: "technical" },
      { label: "Safer digital world", value: "b", category: "security" },
      {
        label: "Stronger businesses & teams",
        value: "c",
        category: "leadership",
      },
      {
        label: "Financial & business growth",
        value: "d",
        category: "business",
      },
    ],
  },
  {
    id: 11,
    question: "Which statement feels most like you?",
    options: [
      {
        label: "I love writing code and solving data problems.",
        value: "a",
        category: "technical",
      },
      {
        label: "I enjoy helping teams perform better.",
        value: "b",
        category: "leadership",
      },
      {
        label: "I thrive when analyzing trends and markets.",
        value: "c",
        category: "business",
      },
      {
        label: "I like protecting and managing systems.",
        value: "d",
        category: "security",
      },
    ],
  },
  {
    id: 12,
    question: "What excites you more about technology?",
    options: [
      {
        label: "Building apps, websites, or AI",
        value: "a",
        category: "technical",
      },
      {
        label: "Keeping systems safe & efficient",
        value: "b",
        category: "security",
      },
      {
        label: "Using it to drive business growth",
        value: "c",
        category: "business",
      },
      {
        label: "Managing teams through tech-driven projects",
        value: "d",
        category: "leadership",
      },
    ],
  },
  {
    id: 13,
    question: "What role do you naturally take in a group project?",
    options: [
      { label: "The problem-solver", value: "a", category: "technical" },
      { label: "The leader/organizer", value: "b", category: "leadership" },
      { label: "The idea-generator", value: "c", category: "business" },
      { label: "The protector/checker", value: "d", category: "security" },
    ],
  },
  {
    id: 14,
    question: "What's your preferred career growth path?",
    options: [
      { label: "Technical expertise", value: "a", category: "technical" },
      { label: "Leadership & management", value: "b", category: "leadership" },
      {
        label: "Strategic & financial decision-making",
        value: "c",
        category: "business",
      },
      { label: "Advisory/consulting", value: "d", category: "business" },
    ],
  },
  {
    id: 15,
    question: "If you could pick one ideal workday, what would it look like?",
    options: [
      {
        label: "Solving technical puzzles, debugging, or analyzing data",
        value: "a",
        category: "technical",
      },
      {
        label: "Running team meetings, solving people issues",
        value: "b",
        category: "leadership",
      },
      {
        label: "Pitching ideas, studying market/finance reports",
        value: "c",
        category: "business",
      },
      {
        label: "Ensuring systems & data are secure and reliable",
        value: "d",
        category: "security",
      },
    ],
  },
];

export const CareerQuestionnaire: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionId: number, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const goToNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentAnswer = answers[questions[currentQuestion]?.id];

  if (showResults) {
    return (
      <ResultsCard
        answers={answers}
        questions={questions}
        onRestart={() => {
          setCurrentQuestion(0);
          setAnswers({});
          setShowResults(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-  flex items-center justify-center p-4">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-accent animate-float" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Road to Career
            </h1>
          </div>
          <p className="text-xl text-muted-foreground mb-6">
            Discover your perfect career path through our intelligent
            questionnaire
          </p>

          {/* Progress Bar */}
          <div className="max-w-md mx-auto mb-4">
            <div className="flex justify-between text-muted-foreground text-sm mb-2">
              <span>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-3 bg-muted" />
          </div>
        </div>

        {/* Question Card */}
        <QuestionCard
          question={questions[currentQuestion]}
          selectedAnswer={currentAnswer}
          onAnswer={handleAnswer}
        />

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8 max-w-2xl mx-auto">
          <Button
            variant="secondary"
            onClick={goToPrevious}
            disabled={currentQuestion === 0}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>

          <Button
            onClick={goToNext}
            disabled={!currentAnswer}
            className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground shadow-button"
          >
            {currentQuestion === questions.length - 1 ? "See Results" : "Next"}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
