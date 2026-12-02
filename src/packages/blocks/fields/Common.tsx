import MathContent from "../../../ui/components/view-formula"
import QuestionOptions from "../../../web/components/questions/RadioGroupItem"
import { useD2 } from "../../../hooks/useD2"

function QuestionList() {
  const { data, loading, error } = useD2();

  if (loading) {
    return <p>Đang tải dữ liệu...</p>;
  }

  if (error) {
    return <p>Lỗi: {error}</p>;
  }

  return (
    <div>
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

export default QuestionList;