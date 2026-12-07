import TopicButton from "../../../ui/components/button/TopicButton";

function MathButton() {
  return (
    <div className="text-left mb-6 ml-4"
    style = {{ color: "#335c67" }}>
      <div className="flex flex-row items-center gap-2 mb-3">
        <img
          src="/math.svg"
          alt="Math"
          className="w-8 h-8 object-contain"
        />

        <h2 className="!m-0 !p-0 !leading-none"
        style = {{ color: "#335c67" }}>
          Toán học
        </h2>
      </div>

      <TopicButton subject="math" />
    </div>
  );
}

export default MathButton;