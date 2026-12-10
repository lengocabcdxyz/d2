import { Radio } from "antd";

const answers = ["A", "B", "C", "D"];

function AnswerSheet() {
  return (
    <div className="flex flex-col gap-3 text-left mb-6 ml-4">
      {Array.from({ length: 9 }, (_, index) => (
        <div key={index} className="flex items-center gap-4">
          <span className="w-6">{index + 1}.</span>

          <Radio.Group>
            {answers.map((answer) => (
              <Radio key={answer} value={answer}>
                {answer}
              </Radio>
            ))}
          </Radio.Group>
        </div>
      ))}
    </div>
  );
}

export default AnswerSheet;