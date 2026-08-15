'use client';

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function CodeBlock({ code }: { code: string }) {
  return (
    <SyntaxHighlighter 
      language="bash" 
      style={vscDarkPlus}
      customStyle={{
        background: 'transparent',
        padding: 0,
        margin: 0,
        fontSize: '0.875rem',
        lineHeight: '1.5'
      }}
      codeTagProps={{
        style: { fontFamily: 'inherit' }
      }}
    >
      {code}
    </SyntaxHighlighter>
  );
}
