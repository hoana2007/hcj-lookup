import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import Prism from 'prismjs';
import 'prismjs/components/prism-json';
import { copyText } from '../../utils/clipboard';

const languageMap = {
  html: 'markup',
  markup: 'markup',
  css: 'css',
  javascript: 'javascript',
  js: 'javascript',
  json: 'json',
};

export default function CodeBlock({ code = '', language = 'javascript', title }) {
  const [copied, setCopied] = useState(false);

  const html = useMemo(() => {
    const key = languageMap[language] || 'javascript';
    const grammar = Prism.languages[key] || Prism.languages.javascript;
    return Prism.highlight(code, grammar, key);
  }, [code, language]);

  const handleCopy = async () => {
    const ok = await copyText(code);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <figure className="code-block overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-sm dark:border-slate-700">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-2">
        <span className="truncate font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
          {title || language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
            copied
              ? 'bg-emerald-500/15 text-emerald-300'
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
          aria-label="Sao chép đoạn code"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Đã copy' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-4 text-slate-100">
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </figure>
  );
}
