import TopicButton from "../../../ui/components/button/TopicButton";

function BiologyButton() {
  return (
    <div className="text-left mb-6 ml-4"
    style = {{ color: "#6a994e" }}>
      <div className="flex flex-row items-center gap-2 mb-3">
        <img
          src="/biology.svg"
          alt="Biology"
          className="w-8 h-8 object-contain"
        />

        <h2 className="!m-0 !p-0 !leading-none"
        style = {{ color: "#6a994e" }}>
          Sinh học
        </h2>
      </div>

      <TopicButton subject="biology" />
    </div>
  );
}

export default BiologyButton;