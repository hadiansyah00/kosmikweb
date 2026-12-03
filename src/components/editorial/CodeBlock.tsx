import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  language: string;
  filename: string;
  code: string;
}

const KEYWORD_REGEX =
  /\b(use|struct|async|fn|let|const|export|interface|function|return|import|from|new|if|else|for|pub|impl|match|await|mut|type)\b/g;

function highlightLine(line: string) {
  const trimmed = line.trim();
  if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) {
    return <span className="text-slate-500 italic">{line}</span>;
  }

  const parts: Array<{ text: string; kind: 'plain' | 'string' | 'keyword' }> = [];
  const stringRegex = /("[^"]*"|'[^']*'|`[^`]*`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = stringRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: line.slice(lastIndex, match.index), kind: 'plain' });
    }
    parts.push({ text: match[0], kind: 'string' });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < line.length) {
    parts.push({ text: line.slice(lastIndex), kind: 'plain' });
  }

  return parts.map((segment, segIdx) => {
    if (segment.kind === 'string') {
      return (
        <span key={segIdx} className="text-emerald-300">
          {segment.text}
        </span>
      );
    }

    const tokens = segment.text.split(KEYWORD_REGEX);
    return tokens.map((token, tokIdx) => {
      if (tokIdx % 2 === 1) {
        return (
          <span key={`${segIdx}-${tokIdx}`} className="text-sky-300 font-medium">
            {token}
          </span>
        );
      }
      return <span key={`${segIdx}-${tokIdx}`}>{token}</span>;
    });
  });
}

export default function CodeBlock({ language, filename, code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const lines = code.split('\n');

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-slate-800 bg-[#070c18]">
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#0b1222] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-slate-300 font-mono">
          <span>{filename}</span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span className="text-slate-400">{language}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Salin kode ${filename}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>Tersalin</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Salin Kode</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-slate-200">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} className="table-row">
              <span className="table-cell select-none pr-4 text-right text-slate-600 tabular-nums">
                {idx + 1}
              </span>
              <span className="table-cell whitespace-pre">{highlightLine(line)}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
