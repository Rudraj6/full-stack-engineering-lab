import { useMemo } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import jsx from "react-syntax-highlighter/dist/esm/languages/prism/jsx";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

SyntaxHighlighter.registerLanguage("jsx", jsx);
SyntaxHighlighter.registerLanguage("javascript", javascript);

function readArray(source, name) {
  const match = source.match(new RegExp(`(?:const|let|var)\\s+${name}\\s*=\\s*\\[([\\s\\S]*?)\\n\\];`));
  if (!match) return [];
  const items = [];
  const blocks = [...match[1].matchAll(/\{([\s\S]*?)\n\s*\}/g)];
  for (const block of blocks) {
    const fields = {};
    const text = block[1];
    for (const key of ["title", "explanation", "term", "meaning", "question", "answer"]) {
      const field = text.match(new RegExp(`${key}\\s*:\\s*([\\s\\S]*?)(?=,\\s*\\w+\\s*:|$)`));
      if (field) {
        const value = field[1].trim().replace(/,$/, "");
        if (value.startsWith("[") || value.startsWith("`") || value.startsWith('"')) {
          try { fields[key] = Function(`return (${value})`)(); } catch { fields[key] = value.replace(/^['"`]|['"`]$/g, ""); }
        } else fields[key] = value;
      }
    }
    const pointsMatch = text.match(/points\s*:\s*\[([\s\S]*?)\]/);
    if (pointsMatch) {
      try { fields.points = Function(`return [${pointsMatch[1]}]`)(); } catch { fields.points = []; }
    }
    const codeMatch = text.match(/code\s*:\s*`([\s\S]*?)`/);
    if (codeMatch) fields.code = codeMatch[1];
    if (Object.keys(fields).length) items.push(fields);
  }
  return items;
}

function readTopics(source) {
  const named = readArray(source, "topics");
  if (named.length) return named;
  const revisionTopics = readArray(source, "revisionTopics");
  if (revisionTopics.length) return revisionTopics;
  const sections = [...source.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)];
  return sections.map((match) => {
    const body = match[1];
    const title = body.match(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/)?.[1]?.replace(/<[^>]+>/g, "").trim();
    const explanation = body.match(/<p\b[^>]*>([\s\S]*?)<\/p>/)?.[1]?.replace(/<[^>]+>/g, "").trim();
    const points = [...body.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((item) => item[1].replace(/<[^>]+>/g, "").trim());
    if (!title || title === "Composition map") return null;
    return { title, explanation, points };
  }).filter(Boolean);
}

function summary(source) {
  const match = source.match(/<footer\b[\s\S]*?<\/footer>/);
  if (!match) return "";
  return [...match[0].matchAll(/<p>\s*([\s\S]*?)\s*<\/p>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").trim()).filter(Boolean).join(" · ");
}

function Title({ source }) {
  const match = source.match(/<h2>\s*([^<]+?)\s*<\/h2>/);
  return match?.[1] || "Revision summary";
}

function codeLanguage(code) {
  if (/npm run|npm install/.test(code)) return "bash";
  if (/<[A-Za-z][\s\S]*>/.test(code)) return "jsx";
  return "javascript";
}

function codeIdea(code) {
  const components = [...code.matchAll(/(?:function|const|let)\s+([A-Z]\w*)\s*(?:\(|=)/g)].map((match) => match[1]);
  const hasJsx = /<[A-Za-z][\s\S]*>/.test(code);
  const parts = [];
  if (/document\.getElementById|addEventListener/.test(code)) parts.push("Pehla hissa browser DOM ko directly select/update karta hai.");
  if (components.length) parts.push(`${components.join(", ")} ${components.length === 1 ? "component" : "components"} UI ke alag reusable parts define karte hain.`);
  if (hasJsx) parts.push("JSX tags component ka returned UI batate hain; React us description ko screen par render karta hai.");
  if (/export\s+default/.test(code)) parts.push("export default se doosri file is component ko import karke use kar sakti hai.");
  return parts.join(" ") || "Is snippet ko run karke is topic ka syntax aur execution flow observe karo.";
}

export default function OriginalRevisionPreview({ source }) {
  const data = useMemo(() => ({ topics: readTopics(source), terms: readArray(source, "keyTerms"), questions: readArray(source, "interviewQuestions"), summary: summary(source) }), [source]);
  return <div className="original-revision-preview">
    <header className="original-revision-header"><span>MODULE REVISION · HINGLISH SUPPORT ABOVE</span><h2><Title source={source} /></h2><p>Topic-wise explanation, important points aur code examples ko jaldi revise karo.</p></header>
    {data.topics.map((topic, index) => <section className="original-topic-card" key={`${topic.title}-${index}`}>
      <h2>{topic.title || `Topic ${index + 1}`}</h2>
      {topic.explanation && <p className="original-topic-explanation">{topic.explanation}</p>}
      {topic.points?.length > 0 && <><h3>Important points</h3><ul>{topic.points.map((point, i) => <li key={i}>{point}</li>)}</ul></>}
      {topic.code && <><h3>Code example</h3><SyntaxHighlighter language={codeLanguage(topic.code)} style={oneDark} customStyle={{ borderRadius: 9, fontSize: 13, lineHeight: 1.65 }}>{topic.code}</SyntaxHighlighter><div className="original-code-explanation"><strong>Code ka idea</strong><p>{codeIdea(topic.code)}</p></div></>}
    </section>)}
    {data.terms.length > 0 && <section className="original-topic-card"><h2>Key terminology</h2>{data.terms.map((term, index) => <div className="original-term" key={term.term || index}><strong>{term.term}</strong><p>{term.meaning}</p></div>)}</section>}
    {data.questions.length > 0 && <section className="original-topic-card"><h2>Interview questions and answers</h2>{data.questions.map((item, index) => <div className="original-question" key={index}><h3>{index + 1}. {item.question}</h3><p>{item.answer}</p></div>)}</section>}
    {data.summary && <footer className="original-revision-summary"><h2>Module summary</h2><p>{data.summary}</p></footer>}
    {data.topics.length === 0 && <p>Is revision JSX ka layout alag hai. Original page link se complete component aur styling dekhein.</p>}
  </div>;
}
