
import "./AITools.css";
import Button from "../../../../components/ui/Button/Button";

const AITools = ({
  onSuggestTags,
  onSummarize,
  tagsLoading,
  summaryLoading,
}) => {
  return (
    <section className="ai-tools">
      <h3>AI Assistant</h3>
      <p>Let AI help improve your blog before publishing.</p>

      <div className="ai-buttons">
        <Button
          text={tagsLoading ? "Generating..." : "Generate Tags"}
          variant="outline"
          onClick={onSuggestTags}
          disabled={tagsLoading || summaryLoading}
        />

        <Button
          text={summaryLoading ? "Summarizing..." : "Summarize"}
          variant="outline"
          onClick={onSummarize}
          disabled={tagsLoading || summaryLoading}
        />
      </div>
    </section>
  );
};

export default AITools;
