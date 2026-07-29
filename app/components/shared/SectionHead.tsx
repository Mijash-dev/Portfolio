interface SectionHeadProps { number: string; title: string; detail: string; }
export function SectionHead({ number, title, detail }: SectionHeadProps) { return <div className="mb-12 max-w-2xl"><p className="eyebrow">{number}</p><h2 className="section-title">{title}</h2><p className="mt-4 leading-7 muted">{detail}</p></div>; }
