const questions = [
  {
    question: 'Is Harbor a hosted AI platform?',
    answer: 'No. Harbor is designed as a self-hosted control platform. Your infrastructure and model runtimes remain in your environment.',
  },
  {
    question: 'Does Harbor serve models itself?',
    answer: 'Harbor provides a control surface and intended adapters for model runtimes such as Ollama and vLLM. The runtimes perform model serving.',
  },
  {
    question: 'Does Cloudflare Tunnel replace application security?',
    answer: 'No. It can provide an optional connectivity path to the control plane. Application-level authentication, authorization, validation and auditing are still required.',
  },
  {
    question: 'Is Harbor production-ready today?',
    answer: 'No. Harbor is a work-in-progress final-year project. Parts of this website are illustrative design previews and do not represent live product telemetry.',
  },
  {
    question: 'Does Docker isolation equal a virtual machine?',
    answer: 'No. Docker provides container isolation, not VM-equivalent isolation. Security depends on configuration and the surrounding host.',
  },
  {
    question: 'Does Harbor claim formal security certification?',
    answer: 'No. Security references inform the design direction; this project does not claim formal certification or compliance.',
  },
]

export function FAQ() {
  return (
    <section className="faq-section section-pad" id="faq">
      <div className="page-width faq-layout">
        <div className="faq-intro" data-reveal>
          <span className="section-index">06 / QUESTIONS</span>
          <h2>Good questions.<br /><em>Clear answers.</em></h2>
          <p>What Harbor is, what it is not, and how it fits into a self-hosted environment.</p>
        </div>

        <div className="faq-list">
          {questions.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary><span>{item.question}</span><i aria-hidden="true">+</i></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
