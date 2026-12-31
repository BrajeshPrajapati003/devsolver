
import api from "./axios";

export const suggestTags = (content) =>
  api.post("/ai/suggest-tags", content, {
    headers: {
      "Content-Type": "text/plain",
    },
  });

export const summarizeContent = (content) =>
  api.post("/ai/summarize", content, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
