'use client'

import { diffWords } from 'diff'

type VerifyDiffProps = {
  original: string
  claimed: string
}

export function VerifyDiff({ original, claimed }: VerifyDiffProps) {
  const diffs = diffWords(original, claimed)

  return (
    <div className="diff-viewer" style={{
      padding: '1rem',
      backgroundColor: 'var(--surface-color)',
      borderRadius: '8px',
      border: '1px solid var(--border-color)',
      marginTop: '1.5rem',
      lineHeight: '1.6',
      whiteSpace: 'pre-wrap',
      wordBreak: 'break-word',
      fontSize: '0.95rem'
    }}>
      <p className="meta-copy" style={{ marginBottom: '1rem', fontWeight: 600 }}>Diff (Red = Removed, Green = Added)</p>
      <div>
      {diffs.map((part, index) => {
        const color = part.added ? '#1a8e3f' : part.removed ? '#d32f2f' : 'inherit';
        const bgColor = part.added ? 'rgba(34, 197, 94, 0.15)' : part.removed ? 'rgba(239, 68, 68, 0.15)' : 'transparent';
        const textDecoration = part.removed ? 'line-through' : 'none';

        return (
          <span 
            key={index} 
            style={{ 
              color, 
              backgroundColor: bgColor, 
              textDecoration,
              padding: part.added || part.removed ? '0.1rem 0.2rem' : '0',
              borderRadius: '2px'
            }}
          >
            {part.value}
          </span>
        )
      })}
      </div>
    </div>
  )
}
