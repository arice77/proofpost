type DemoStepsProps = {
  currentStep: 'draft' | 'published' | 'verified' | 'tampered'
}

const steps = [
  'Write any text you want to commit to.',
  'Publish it and receive a Storacha-backed proof.',
  'Verify the original — it passes.',
  'Change one word — it fails instantly.'
]

export function DemoSteps({ currentStep }: DemoStepsProps) {
  const activeStep =
    currentStep === 'draft' ? 1 : currentStep === 'published' ? 2 : currentStep === 'verified' ? 3 : 4

  return (
    <section className="panel-card">
      <p className="eyebrow">How it works</p>
      <h2 className="panel-title">Four steps to tamper-proof text</h2>
      <ol className="steps-list">
        {steps.map((text, i) => (
          <li key={i} data-active={activeStep === i + 1}>
            <span className="step-number">{i + 1}</span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
