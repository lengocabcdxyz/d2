import MathContent from "../../../ui/components/view-formula";
import { useD2 } from "../../../hooks/useD2";

function QuestionList() {
  const { data, loading, error } = useD2();

  if (loading) {
    return <p>Đang tải dữ liệu...</p>;
  }

  if (error) {
    return <p>Lỗi: {error}</p>;
  }

  return (
    <div className="text-left">
      {data.map((item) => (
        <div key={item.id} className="mb-6 ml-4">

          {/* Nội dung câu hỏi */}
          <MathContent content={item.context ?? ""} />

          {/* Phần giải thích */}
          <MathContent content={item.explanation ?? ""} />

          {/* Công thức */}
          <MathContent content={item.formula ?? ""} />
          
        </div>
      ))}
    </div>
  );
}

export default QuestionList;  