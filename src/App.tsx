import { useD2 } from "./hooks/useD2";
import QuestionOptions from "./web/components/questions/RadioGroupItem"
import "katex/dist/katex.min.css";
import MathContent from "./ui/components/view-formula"

function App() {
  const { data, loading, error } = useD2();
  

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

          <div>
            <strong>Đáp án:</strong>
            <MathContent content={item.correct_answer ?? ""} />
          </div>

          <div>
            <strong>Giải thích:</strong>
            <MathContent content={item.explanation ?? ""} />
          </div>

          <div>
            <strong>Công thức:</strong>
            <MathContent content={item.formula ?? ""} />
          </div>

          <p>Chủ đề: {item.topic}</p>

          <QuestionOptions
            questionId={item.id}
            options={item.options ?? []}
          />
        </div>
      ))}
    </div>
  );
}

export default App;
