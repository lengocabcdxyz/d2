import QuestionList from "./packages/blocks/fields/Common"
import MathButton from "./packages/blocks/fields/Math"
import PhysicButton from "./packages/blocks/fields/Physic"
import ChemistryButton from "./packages/blocks/fields/Chemistry"
import BiologyButton from "./packages/blocks/fields/Biology"
import GeographyButton from "./packages/blocks/fields/Geography"

function App() {
  return (
    <div>
      <h1>Danh sách câu hỏi</h1>
      <QuestionList />
      <MathButton />
      <PhysicButton />
      <ChemistryButton />
      <BiologyButton />
      <GeographyButton />
    </div>
  );
}

export default App;