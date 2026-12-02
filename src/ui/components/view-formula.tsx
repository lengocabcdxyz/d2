import ReactMarkdown from "react-markdown";
import  remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

interface MathContentProps {
  content: string;
}

function MathContent({ content }: MathContentProps) {
  return (
    <div className="math-content">
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export default MathContent;