const facts = [
  { label: 'Degree', value: 'B.Sc. Computer Science & Engineering' },
  { label: 'Institution', value: 'United International University' },
  { label: 'Major', value: 'Data Science' },
  { label: 'CGPA', value: '3.97 / 4.00' },
  { label: 'Graduated', value: 'Summer 2026' },
  { label: 'Location', value: 'Bangladesh · Remote' },
];

export function AboutContent() {
  return (
    <div>
      <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
        <p>
          I recently completed a B.Sc. in Computer Science and Engineering at
          United International University, with a major in Data Science. My work
          sits at the intersection of intelligent systems and practical software:
          I have built computer-vision pipelines for traffic analysis, benchmarked
          object detectors for energy efficiency, and applied classical machine
          learning to genomic data.
        </p>
        <p>
          Alongside that, I build and operate full-stack web tools with TypeScript,
          React, Next.js, PostgreSQL, and Prisma. I care about clean interfaces,
          reliable data models, and software that solves a specific problem well.
        </p>
        <p>
          I am particularly interested in computer vision, applied machine
          learning, and data-driven products — and in the engineering work that
          turns a model or an idea into something people can actually use.
        </p>
      </div>

      <dl className="mt-10 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.label} className="bg-background p-4 sm:p-5">
            <dt className="font-mono text-[0.6rem] tracking-[0.18em] text-muted-foreground uppercase">
              {fact.label}
            </dt>
            <dd className="mt-2 text-sm leading-snug font-medium text-foreground">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
