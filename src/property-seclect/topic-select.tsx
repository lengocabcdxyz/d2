
type TopicSelectProps = {
  topics: string[];
  value: string | null;
  onChange: (topic: string) => void;
  placeholder?: string;
};

function TopicSelect({
  topics,
  value,
  onChange,
  placeholder = "Chọn chủ đề",
}: TopicSelectProps) {
  return (
    <select
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="" disabled>
        {placeholder}
      </option>

      {topics.map((topic) => (
        <option key={topic} value={topic}>
          {topic}
        </option>
      ))}
    </select>
  );
}

export default TopicSelect;
