import QuestionList from "./packages/blocks/fields/Common"
//import TopicButton from "./ui/components/button/TopicButton"
import MathButton from "./packages/blocks/fields/Math"
import PhysicButton from "./packages/blocks/fields/Physic"
import ChemistryButton from "./packages/blocks/fields/Chemistry"

function App() {
  return (
    <div>
      <h1>Danh sách câu hỏi</h1>
      <QuestionList />
      <MathButton />
      <PhysicButton />
      <ChemistryButton />
    </div>
  );
}

export default App;