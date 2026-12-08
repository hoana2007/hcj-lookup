/** Render nhẹ một đoạn markdown: `code` và **đậm**. */
export default function MarkdownText({ text = '' }) {
  const parts = String(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g);

  return (
    <p className="leading-7 text-slate-700 dark:text-slate-300">
      {parts.map((part, index) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={index}
              className="rounded-md bg-indigo-50 px-1.5 py-0.5 font-mono text-[0.9em] font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={index} className="font-semibold text-slate-900 dark:text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </p>
  );
}
