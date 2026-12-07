import TopicButton from "../../../ui/components/button/TopicButton";

function GeographyButton() {
  return (
    <div className="text-left mb-6 ml-4"
    style = {{ color: "#bb9457" }}>
      <div className="flex flex-row items-center gap-2 mb-3">
        <img
          src="/geography.svg"
          alt="Geography"
          className="w-8 h-8 object-contain"
        />

        <h2 className="!m-0 !p-0 !leading-none"
        style = {{ color: "#bb9457" }}>
          Địa lí
        </h2>
      </div>

      <TopicButton subject="geography" />
    </div>
  );
}

export default GeographyButton;