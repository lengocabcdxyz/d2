import TopicButton from "../../../ui/components/button/TopicButton";

function PhysicButton() {
  return (
    <div className="text-left mb-6 ml-4"
    style={{ color: "#758bfd" }}>
      <div className="flex flex-row items-center gap-2 mb-3">
        <img
          src="/atom-physics.svg"
          alt="Physics"
          className="w-8 h-8 object-contain"
        />
        <h2 className="!m-0 !p-0 !leading-none"
        style={{ color: "#758bfd" }}>Vật lý</h2>
      </div>
      <TopicButton subject="physics" />
    </div>
  );
}

export default PhysicButton;
