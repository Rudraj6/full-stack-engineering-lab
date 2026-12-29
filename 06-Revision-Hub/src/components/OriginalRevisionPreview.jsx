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
  const blocks = [];
  let start = -1;
  let depth = 0;
  let quote = "";
  let escaped = false;
  for (let i = 0; i < match[1].length; i += 1) {
    const char = match[1][i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = "";
      continue;
    }
    if (char === "'" || char === '"' || char === "`") {
      quote = char;
      continue;
    }
    if (char === "{") {
      if (depth === 0) start = i + 1;
      depth += 1;
    } else if (char === "}" && depth > 0) {
      depth -= 1;
      if (depth === 0 && start >= 0) blocks.push(match[1].slice(start, i));
    }
  }
  for (const text of blocks) {
    const fields = {};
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
    const codeArrayMatch = text.match(/code\s*:\s*\[([\s\S]*?)\]\.join\(\s*["']\\n["']\s*\)/);
    if (codeMatch) fields.code = codeMatch[1];
    else if (codeArrayMatch) {
      const lines = [...codeArrayMatch[1].matchAll(/(?:^|,)\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')\s*(?=,|$)/gm)].map((line) => {
        const value = line[1];
        if (value.startsWith('"')) {
          try { return JSON.parse(value); } catch { return value.slice(1, -1); }
        }
        return value.slice(1, -1).replace(/\\n/g, "\n").replace(/\\r/g, "\r").replace(/\\t/g, "\t").replace(/\\'/g, "'").replace(/\\\\/g, "\\");
      });
      fields.code = lines.join("\n");
    }
    if (Object.keys(fields).length) items.push(fields);
  }
  return items;
}

function readExampleObject(source) {
  const declaration = source.match(/(?:const|let|var)\s+(?:examples|snippets)\s*=\s*\{/);
  if (!declaration) return [];
  const start = declaration.index + declaration[0].length;
  const items = [];
  const pattern = /([A-Za-z]\w*)\s*:\s*(?:String\.raw)?`([\s\S]*?)`/g;
  for (const match of source.slice(start).matchAll(pattern)) {
    items.push({ title: match[1].replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()), code: match[2] });
    if (/^\s*};/.test(source.slice(start + match.index + match[0].length))) break;
  }
  return items;
}

function readTopics(source) {
  const named = readArray(source, "topics");
  if (named.length) return named;
  const revisionTopics = readArray(source, "revisionTopics");
  if (revisionTopics.length) return revisionTopics;
  const sections = [...source.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)];
  const sectionTopics = sections.map((match) => {
    const body = match[1];
    const title = body.match(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/)?.[1]?.replace(/<[^>]+>/g, "").trim();
    const explanation = body.match(/<p\b[^>]*>([\s\S]*?)<\/p>/)?.[1]?.replace(/<[^>]+>/g, "").trim();
    const points = [...body.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((item) => item[1].replace(/<[^>]+>/g, "").trim());
    if (!title || title === "Composition map") return null;
    return { title, explanation, points };
  }).filter(Boolean);
  if (sectionTopics.length) return sectionTopics;
  return readExampleObject(source);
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
  const data = useMemo(() => ({ topics: readTopics(source), examples: readExampleObject(source), terms: readArray(source, "keyTerms"), questions: readArray(source, "interviewQuestions"), summary: summary(source) }), [source]);
  return <div className="original-revision-preview">
    <header className="original-revision-header"><span>MODULE REVISION · HINGLISH SUPPORT ABOVE</span><h2><Title source={source} /></h2><p>Topic-wise explanation, important points aur code examples ko jaldi revise karo.</p></header>
    {data.topics.map((topic, index) => <section className="original-topic-card" key={`${topic.title}-${index}`}>
      <h2>{topic.title || `Topic ${index + 1}`}</h2>
      {topic.explanation && <p className="original-topic-explanation">{topic.explanation}</p>}
      {topic.points?.length > 0 && <><h3>Important points</h3><ul>{topic.points.map((point, i) => <li key={i}>{point}</li>)}</ul></>}
      {topic.code && <><h3>Code example</h3><SyntaxHighlighter language={codeLanguage(topic.code)} style={oneDark} customStyle={{ borderRadius: 9, fontSize: 13, lineHeight: 1.65 }}>{topic.code}</SyntaxHighlighter><div className="original-code-explanation"><strong>Code ka idea</strong><p>{codeIdea(topic.code)}</p></div></>}
    </section>)}
    {data.examples.length > 0 && <section className="original-topic-card"><h2>Module ke focused code examples</h2>{data.examples.map((example) => <div className="original-example" key={example.title}><h3>{example.title}</h3><SyntaxHighlighter language={codeLanguage(example.code)} style={oneDark} customStyle={{ borderRadius: 9, fontSize: 13, lineHeight: 1.65 }}>{example.code}</SyntaxHighlighter><div className="original-code-explanation"><strong>Code ka idea</strong><p>{codeIdea(example.code)}</p></div></div>)}</section>}
    {data.terms.length > 0 && <section className="original-topic-card"><h2>Key terminology</h2>{data.terms.map((term, index) => <div className="original-term" key={term.term || index}><strong>{term.term}</strong><p>{term.meaning}</p></div>)}</section>}
    {data.questions.length > 0 && <section className="original-topic-card"><h2>Interview questions and answers</h2>{data.questions.map((item, index) => <div className="original-question" key={index}><h3>{index + 1}. {item.question}</h3><p>{item.answer}</p></div>)}</section>}
    {data.summary && <footer className="original-revision-summary"><h2>Module summary</h2><p>{data.summary}</p></footer>}
    {data.topics.length === 0 && <p>Is revision JSX ka layout alag hai. Original page link se complete component aur styling dekhein.</p>}
  </div>;
}
