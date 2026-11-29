import { useD2 } from "./hooks/useD2";
//import { Radio, Space } from "antd";
import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/components/options";

function App() {
  const { data, loading, error } = useD2();
  const [answer, setAnswer] = useState<Record<string, string>>({});

  if (loading) {
    return <p>Đang tải dữ liệu...</p>;
  }

  if (error) {
    return <p>Lỗi: {error}</p>;
  }

  return (
    <div>
      <h1>Danh sách câu hỏi</h1>

      {data.map((item) => (
        <div key={item.id}>
          <h3>{item.subject}</h3>

          <p>{item.context}</p>

          <p>Đáp án: {item.correct_answer}</p>

          <p>Giải thích: {item.explanation}</p>

          <p>Công thức: {item.formula}</p>

          <p>Chủ đề: {item.topic}</p>

          <RadioGroup
            value={answer[item.id] ?? ""}
            onValueChange={(value) =>
              setAnswer((prev) => ({
                ...prev,
                [item.id]: value,
              }))
            }
          >
            {(item.options ?? []).map((option, index) => (
              <label
                key={index}
                className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer hover:bg-accent"
              >
                <RadioGroupItem value={option} />
                <span>{option}</span>
              </label>
            ))}
          </RadioGroup>
        </div>
      ))}
    </div>
  );
}

export default App;
