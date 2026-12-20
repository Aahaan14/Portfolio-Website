export default function SplitText({ text, className = '' }: { text: string; className?: string }) {
  return (<span className={className} aria-label={text}><span aria-hidden>
    {text.split(' ').map((w, i) => (<span key={i} className="inline-block whitespace-nowrap">
      {w.split('').map((c, j) => <span key={j} className="ch-wrap"><span data-ch>{c}</span></span>)}{' '}</span>))}
  </span></span>);
}
