import { RadioGroup, RadioGroupItem } from "./../../../ui/components/options"
import { useState } from "react";

interface QuestionOptionsProps {
  questionId: string;
  options: string[];
}

function QuestionOptions({
  questionId,
  options,
}: QuestionOptionsProps) {
  const [answer, setAnswer] = useState<Record<string, string>>({});

  return (
    <RadioGroup
      value={answer[questionId] ?? ""}
      onValueChange={(value) =>
        setAnswer((prev) => ({
          ...prev,
          [questionId]: value,
        }))
      }
    >
      {options.map((option, index) => (
        <label
          key={index}
          className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer hover:bg-accent"
        >
          <RadioGroupItem value={option} />
          <span>{option}</span>
        </label>
      ))}
    </RadioGroup>
  );
}

export default QuestionOptions;