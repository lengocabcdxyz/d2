
//import TopicSelect from "../../../property-seclect/topic-select";
import { useD2 } from "../../../hooks/useD2";

interface TopicButtonProps {
  subject: string;
}

function TopicButton({ subject }: TopicButtonProps) {
  const { data, loading, error } = useD2();

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (error) return <p>Lỗi: {error}</p>;

  const filteredData = data.filter(
    (item) => item.subject?.toLowerCase() === subject.toLowerCase()
  );

  return (
    <div>
      {filteredData.map((item) => (
        <div key={item.id}>
          <h3>{item.subject}</h3>
          <p>{item.context}</p>
        </div>
      ))}
    </div>
  );
}

export default TopicButton;
