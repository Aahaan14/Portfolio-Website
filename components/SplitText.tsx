import { Fragment } from 'react';
export default function SplitText({ text, className = '' }: { text: string; className?: string }) {
  return (<span className={className} aria-label={text}><span aria-hidden>
    {text.split(' ').map((w, i) => (<Fragment key={i}>{i > 0 && ' '}<span className="inline-block whitespace-nowrap">
      {w.split('').map((c, j) => <span key={j} className="ch-wrap"><span data-ch>{c}</span></span>)}</span></Fragment>))}
  </span></span>);
}
