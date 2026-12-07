
import TopicButton from "../../../ui/components/button/TopicButton"

function ChemistryButton() {
  return (
    <div className="text-left mb-6 ml-4"
    style={{ color: "#6d597a"}}>
      <div className="flex flex-row items-center gap-2 mb-3">
        <img
          src="/chemistry.svg"
          alt="Chemistry"
          className="w-8 h-8 object-contain"
        />
        <h2 className="!m-0 !p-0 !leading-none"
        style={{ color: "#6d597a"}}>Hóa học</h2>
      </div>
      <TopicButton subject="chemistry" />
    </div>
  );
}

export default ChemistryButton;