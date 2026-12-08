import CodeBlock from '../common/CodeBlock';

export default function ExamplesSection({ examples = [] }) {
  if (!examples.length) return null;

  return (
    <div className="space-y-5">
      {examples.map((example, index) => (
        <div key={`${example.title}-${index}`}>
          <h3 className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
            {example.title}
          </h3>
          <CodeBlock code={example.code} language={example.language} title={example.language} />
        </div>
      ))}
    </div>
  );
}
