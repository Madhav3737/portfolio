export type Exploration = {
  id: string
  code: string
  title: string
  kind: 'Implemented prototype' | 'Experiment' | 'Study'
  question: string
  why: string
  investigated: string
  concepts: string[]
  learned: string
}

export const explorations: Exploration[] = [
  {
    id: 'rag',
    code: 'LAB-01',
    title: 'Grounding a diet assistant',
    kind: 'Implemented prototype',
    question: 'How can a diet assistant stay useful when a language model might invent unsafe advice?',
    why: 'Healthcare-style generation is only as trustworthy as the context and constraints around it. Retrieval is a practical way to keep answers closer to source notes.',
    investigated:
      'In NutriMind I built a local RAG path: guideline markdown, overlapping chunks, MiniLM embeddings, FAISS retrieval with a NumPy fallback, and prompts that ask the model to stay inside retrieved context. A rules engine remains available when the model path is off.',
    concepts: ['RAG', 'Embeddings', 'FAISS', 'Prompt grounding', 'Fallback design'],
    learned:
      'Retrieval helps, but it is not an evaluation harness. The prototype can ground a plan; it does not yet measure hallucination rates.',
  },
  {
    id: 'discontinuous',
    code: 'LAB-02',
    title: 'Networks vs discontinuous functions',
    kind: 'Experiment',
    question: 'Can a neural network learn a step or floor function, or do jumps make the problem unreasonable?',
    why: 'The first instinct is that non-differentiable targets should fail. The interesting part is watching that instinct get revised by an actual training run.',
    investigated:
      'I trained small ReLU networks on threshold classification and floor-function regression, plotted the fits, and compared accuracy against visual quality.',
    concepts: ['MLPs', 'ReLU', 'Discontinuity', 'Train/test split', 'Capacity'],
    learned:
      'A threshold task can look accurate after a 0.5 cutoff. A floor fit needed a much larger network. Approximation is possible, but jumps remain non-differentiable and expensive to mimic.',
  },
  {
    id: 'optimizers',
    code: 'LAB-03',
    title: 'Optimizers from first updates',
    kind: 'Study',
    question: 'What actually changes when the update rule moves from gradient descent to Adam or AdamW?',
    why: 'Calling an optimizer is easy. Writing the update loop makes the failure modes harder to ignore.',
    investigated:
      'I implemented batch, stochastic, and mini-batch gradient descent, Momentum, Nesterov, AdaGrad, RMSProp, Adam, and AdamW in NumPy on toy objectives, then noted how learning rates and accumulators behaved.',
    concepts: ['Gradient descent', 'Momentum', 'Adaptive learning rates', 'Bias correction', 'Weight decay'],
    learned:
      'AdaGrad can shrink its own step size as the accumulator grows. AdamW stayed more stable across a long toy run. The notebook stops before AdaDelta.',
  },
  {
    id: 'montecarlo',
    code: 'LAB-04',
    title: 'Sampling as estimation',
    kind: 'Experiment',
    question: 'Can random points inside a square recover π, and what does rejection sampling look like under a curve?',
    why: 'Monte Carlo methods turn a geometric or probabilistic question into a counting problem. That is a useful habit before more complicated simulation work.',
    investigated:
      'I estimated π with one million uniform samples and a circle test, then separately plotted Gaussians, a sigmoid-as-Bernoulli view, and rejection samples under a density.',
    concepts: ['Monte Carlo sampling', 'Geometric probability', 'Rejection sampling', 'Visualization'],
    learned:
      'The estimates work as demonstrations. They are not a full variance study, which is why this stays a lab note rather than a research claim.',
  },
]
