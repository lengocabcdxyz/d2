import { useState } from "react";
import TopicSelect from "../../../property-seclect/topic-select"
import { useD2 } from "../../../hooks/useD2";

function TopicButton() {
  const { data, loading, error } = useD2();

  const [selectedTopic, setSelectedTopic] = useState("");

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (error) return <p>Lỗi: {error}</p>;

  const topics = [...new Set(
    data.map((item) => item.topic).filter(Boolean)
  )];

  const filteredData = selectedTopic
    ? data.filter((item) => item.topic === selectedTopic)
    : data;

  return (
    <div>
      <TopicSelect
        topics={topics}
        value={selectedTopic}
        onChange={setSelectedTopic}
      />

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