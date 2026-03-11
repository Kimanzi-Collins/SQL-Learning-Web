import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface SqlCodeBlockProps {
  code: string;
  title?: string;
  accentColor?: string;
}

const SQL_KEYWORDS = [
  'SELECT', 'FROM', 'WHERE', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET',
  'DELETE', 'CREATE', 'TABLE', 'ALTER', 'DROP', 'TRUNCATE', 'INDEX', 'ON',
  'ADD', 'COLUMN', 'MODIFY', 'RENAME', 'TO', 'PRIMARY', 'KEY', 'NOT', 'NULL',
  'UNIQUE', 'DEFAULT', 'AUTO_INCREMENT', 'VARCHAR', 'INT', 'DECIMAL', 'DATE',
  'GRANT', 'REVOKE', 'ALL', 'PRIVILEGES', 'WITH', 'OPTION', 'START',
  'TRANSACTION', 'COMMIT', 'ROLLBACK', 'SAVEPOINT', 'BEGIN', 'END',
  'INNER', 'LEFT', 'RIGHT', 'OUTER', 'JOIN', 'GROUP', 'BY', 'ORDER',
  'ASC', 'DESC', 'HAVING', 'LIMIT', 'DISTINCT', 'AS', 'COUNT', 'AVG',
  'SUM', 'MIN', 'MAX', 'IN', 'AND', 'OR', 'LIKE', 'BETWEEN', 'IS',
  'UNION', 'MERGE', 'USING', 'WHEN', 'MATCHED', 'THEN', 'IDENTIFIED',
  'CURRENT_DATE', 'USER', 'LEVEL', 'SERIALIZABLE', 'ISOLATION',
  'READ', 'UNCOMMITTED', 'COMMITTED', 'REPEATABLE',
  'DUPLICATE', 'FOREIGN', 'REFERENCES', 'CASCADE',
];

function highlightSQL(code: string): React.JSX.Element[] {
  const lines = code.split('\n');
  return lines.map((line, lineIdx) => {
    if (line.trim().startsWith('--')) {
      return (
        <div key={lineIdx} className="text-gray-500 italic">
          {line}
        </div>
      );
    }

    const parts: React.JSX.Element[] = [];
    let remaining = line;
    let partIdx = 0;

    while (remaining.length > 0) {
      // Check for string literals
      const strMatch = remaining.match(/^('[^']*')/);
      if (strMatch) {
        parts.push(<span key={partIdx++} className="text-amber-400">{strMatch[1]}</span>);
        remaining = remaining.slice(strMatch[1].length);
        continue;
      }

      // Check for numbers
      const numMatch = remaining.match(/^(\b\d+\.?\d*\b)/);
      if (numMatch) {
        parts.push(<span key={partIdx++} className="text-purple-400">{numMatch[1]}</span>);
        remaining = remaining.slice(numMatch[1].length);
        continue;
      }

      // Check for keywords
      let foundKeyword = false;
      for (const kw of SQL_KEYWORDS) {
        const regex = new RegExp(`^\\b${kw}\\b`, 'i');
        const match = remaining.match(regex);
        if (match) {
          parts.push(<span key={partIdx++} className="text-cyan-400 font-bold">{match[0]}</span>);
          remaining = remaining.slice(match[0].length);
          foundKeyword = true;
          break;
        }
      }
      if (foundKeyword) continue;

      // Check for punctuation
      const punctMatch = remaining.match(/^([(),;.*=<>!+\-/])/);
      if (punctMatch) {
        parts.push(<span key={partIdx++} className="text-gray-400">{punctMatch[1]}</span>);
        remaining = remaining.slice(1);
        continue;
      }

      // Default: regular text
      const textMatch = remaining.match(/^([^\s'(),;.*=<>!+\-/\d]+|\s+)/);
      if (textMatch) {
        parts.push(<span key={partIdx++} className="text-green-300">{textMatch[1]}</span>);
        remaining = remaining.slice(textMatch[1].length);
      } else {
        parts.push(<span key={partIdx++} className="text-gray-300">{remaining[0]}</span>);
        remaining = remaining.slice(1);
      }
    }

    return <div key={lineIdx}>{parts}</div>;
  });
}

export default function SqlCodeBlock({ code, title, accentColor }: SqlCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-gray-700/50 bg-gray-900 shadow-lg">
      <div
        className="flex items-center justify-between px-4 py-2 border-b border-gray-700/50"
        style={{ backgroundColor: accentColor ? `${accentColor}15` : '#1f2937' }}
      >
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          {title && (
            <span className="text-xs text-gray-400 ml-2 font-mono">{title}</span>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer"
          style={{
            backgroundColor: copied ? '#10b98120' : (accentColor ? `${accentColor}20` : '#374151'),
            color: copied ? '#10b981' : (accentColor || '#9ca3af'),
          }}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        <pre className="text-sm font-mono leading-relaxed">
          <code>{highlightSQL(code)}</code>
        </pre>
      </div>
    </div>
  );
}
