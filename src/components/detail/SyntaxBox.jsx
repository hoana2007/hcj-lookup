import CodeBlock from '../common/CodeBlock';

const categoryLanguage = { html: 'html', css: 'css', javascript: 'javascript' };

export default function SyntaxBox({ item }) {
  return (
    <section id="cu-phap" className="scroll-mt-24">
      <h2 className="section-title mb-3">Cú pháp</h2>
      <CodeBlock
        code={item.syntax}
        language={categoryLanguage[item.category] || 'javascript'}
        title="syntax"
      />
    </section>
  );
}
