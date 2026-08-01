import "./AITools.css";

import Button from "../../../../components/ui/Button/Button";

const AITools = () => {
  return (
    <section className="ai-tools">

      <h3>🤖 AI Assistant</h3>

      <p>
        Let AI help improve your blog before publishing.
      </p>

      <div className="ai-buttons">

        <Button
          text="Improve Writing"
          variant="outline"
        />

        <Button
          text="Summarize"
          variant="outline"
        />

        <Button
          text="Generate Tags"
          variant="outline"
        />

        <Button
          text="Explain Code"
          variant="outline"
        />

      </div>

    </section>
  );
};

export default AITools;