import "./Module03Revision.css";

const examples = [
  { title: "Header", detail: "Brand and navigation" },
  { title: "Main content", detail: "About, skills, and projects" },
  { title: "Footer", detail: "Contact and page links" },
];

export default function Module03Revision() {
  return (
    <main className="module03-revision">
      <header><p className="eyebrow">Module 03</p><h1>Components and Composition</h1>
        <p>Build a page by composing focused components into a reusable layout.</p></header>
      <section><h2>Core idea</h2><p>Each component owns one piece of the interface. The portfolio layout imports Header, MainContent, and Footer and renders them in page order. App then renders that layout.</p></section>
      <section><h2>Composition map</h2><ol>{examples.map((item) => <li key={item.title}><strong>{item.title}</strong> — {item.detail}</li>)}</ol></section>
      <section><h2>Execution flow</h2><p>React starts at App, renders PortfolioLayout, then renders its child components. Extracting a section makes the tree easier to scan and update without changing the overall page composition.</p></section>
      <section><h2>Common mistakes</h2><ul><li>Forgetting to export a component that another file imports.</li><li>Using an import path that does not match the file location or capitalization.</li><li>Putting all page markup in one component, making reuse and maintenance harder.</li></ul></section>
      <section><h2>Interview check</h2><p><strong>What is composition?</strong> Combining smaller components to form a larger interface. <strong>Why use it?</strong> It gives each part a clear responsibility and makes sections reusable.</p></section>
      <section><h2>Practice</h2><p>Extract a new SkillsSection from MainContent, import it, and place it between the about and projects sections. Verify the rendered order.</p></section>
      <section><h2>Quick revision</h2><p>App → PortfolioLayout → Header, MainContent, Footer. Keep components focused, export/import them clearly, and compose the page in the required order.</p></section>
    </main>
  );
}
