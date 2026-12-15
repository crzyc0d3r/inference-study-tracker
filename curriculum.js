// Short independent study prompts; links to the complete learning resource are in README.md.
export const weeks = [
  { title: 'Inference fundamentals', goal: 'Explain where time and memory go.', sessions: [
    ['Read', 'Map the serving stack', 'Sketch how a request travels from an HTTP endpoint to generated output.'],
    ['Read', 'Compare prefill and decode', 'Explain the different compute and memory demands of the two phases.'],
    ['Read', 'Work through a roofline example', 'Relate arithmetic intensity to the limits of your chosen hardware.'],
    ['Read', 'Estimate a model’s memory', 'Budget weights, working memory, and cached attention state.'],
    ['Build', 'Record a baseline plan', 'Choose one model, workload, hardware target, and measurement protocol.'],
  ] },
  { title: 'Serve a model with vLLM', goal: 'Understand the first engine and its scheduler.', sessions: [
    ['Read', 'Trace paged attention', 'Follow how logical token positions refer to physical cache blocks.'],
    ['Build', 'Launch an inference endpoint', 'Save the exact engine version, model identifier, and launch command.'],
    ['Read', 'Study the engine boundaries', 'Identify API handling, core scheduling, and model execution.'],
    ['Read', 'Inspect scheduling decisions', 'Find how a step shares token and sequence budgets.'],
    ['Build', 'Follow a block lookup', 'Write down how one request locates its cached context.'],
  ] },
  { title: 'Measure before tuning', goal: 'Make latency and queueing observable.', sessions: [
    ['Read', 'Define every metric', 'Distinguish first-output delay, output gaps, throughput, and waiting requests.'],
    ['Build', 'Configure metric collection', 'Connect a metrics collector to your own inference service.'],
    ['Build', 'Create a working dashboard', 'Send a small workload and verify that the panels change.'],
    ['Read', 'Audit panel definitions', 'Document units, histogram buckets, and what each query measures.'],
    ['Read', 'Review benchmark methodology', 'Explain why request-rate sweeps are more useful than a single load point.'],
  ] },
  { title: 'Compare serving engines', goal: 'Explore prefix reuse and iteration scheduling.', sessions: [
    ['Read', 'Examine prefix-tree reuse', 'Compare tree-shaped cache reuse with fixed-block allocation.'],
    ['Build', 'Launch the second engine', 'Keep hardware, model, and workload constant for a fair comparison.'],
    ['Read', 'Study SGLang’s design', 'Connect its programming and runtime model to serving behavior.'],
    ['Read', 'Explain continuous batching', 'Trace how requests enter and leave between execution steps.'],
    ['Read', 'Analyze chunked prefill', 'Describe how prompt chunks interact with requests already decoding.'],
  ] },
  { title: 'Build a load-test harness', goal: 'Find capacity while preserving tail latency.', sessions: [
    ['Read', 'Choose workload controls', 'Fix input lengths, answer lengths, and arrival behavior before testing.'],
    ['Build', 'Run a controlled load sweep', 'Measure a range of loads and save the raw observations.'],
    ['Build', 'Cross-check with another tool', 'Investigate differences in token counting and timing boundaries.'],
    ['Build', 'Locate the saturation knee', 'Compare throughput gains with changes in p50, p95, and p99.'],
    ['Build', 'Test a large concurrency target', 'Use suitable hardware; monitor queue growth and cache pressure.'],
  ] },
  { title: 'Evaluate lower precision', goal: 'Measure quality alongside memory and speed.', sessions: [
    ['Read', 'Review quantization basics', 'Explain the scale and rounding decisions behind low-bit representations.'],
    ['Read', 'Compare quantization methods', 'Identify which weight and activation schemes your engines support.'],
    ['Read', 'Check implementation constraints', 'Document model, kernel, and hardware requirements for each variant.'],
    ['Build', 'Benchmark precision variants', 'Repeat the baseline workload for selected lower-precision models.'],
    ['Build', 'Add a quality comparison', 'Use one fixed evaluation set and report quality together with speed.'],
  ] },
  { title: 'Decode and cache tradeoffs', goal: 'Keep negative results visible.', sessions: [
    ['Read', 'Study speculative decoding', 'Explain proposal, verification, and why acceptance affects its payoff.'],
    ['Read', 'Trace the draft-model path', 'Identify additional work and memory in a speculative engine.'],
    ['Build', 'Measure the crossover', 'Compare output gaps at low load and near your expected traffic.'],
    ['Read', 'Explore long-context retention', 'Compare eviction, sliding windows, and preserved attention anchors.'],
    ['Build', 'Test a retention policy', 'Measure memory, first-output delay, and quality on long prompts.'],
  ] },
  { title: 'Operate a serving system', goal: 'Connect architecture to scaling signals.', sessions: [
    ['Read', 'Separate the serving phases', 'Evaluate why prefill and decode may use different resources.'],
    ['Read', 'Compare split-worker designs', 'Account for the cost of moving cached state between workers.'],
    ['Read', 'Inspect cache transfer options', 'Compare the connectors and constraints of your chosen engines.'],
    ['Build', 'Package the service for a cluster', 'Keep a reproducible configuration and resource budget.'],
    ['Build', 'Scale from waiting work', 'Evaluate queue depth as a signal and observe scaling delay.'],
  ] },
  { title: 'Account for serving cost', goal: 'Make routing and token budgets explicit.', sessions: [
    ['Read', 'Derive cost per token', 'Relate hourly hardware cost to throughput and utilization.'],
    ['Build', 'Calculate your measured cost', 'Use observed throughput and state your utilization assumptions.'],
    ['Read', 'Study cost-reduction examples', 'Identify which optimizations can apply to your own workload.'],
    ['Build', 'Implement a routing policy', 'Choose among backends using stated cost, latency, and quality criteria.'],
    ['Build', 'Enforce request token budgets', 'Track allowed, consumed, and rejected work alongside cost.'],
  ] },
  { title: 'Publish reproducible evidence', goal: 'Make the result useful to another engineer.', sessions: [
    ['Build', 'Write the benchmark report', 'Include workload, hardware, versions, percentiles, and raw-result links.'],
    ['Build', 'Document every tested variant', 'Provide exact commands and explain both improvements and regressions.'],
    ['Read', 'Create a research reading queue', 'Choose three systems papers that address gaps in your understanding.'],
    ['Read', 'Review one paper critically', 'Focus on its method, evaluation assumptions, and applicability.'],
    ['Optional', 'Explore an edge runtime', 'Compare one device runtime with the server architecture you studied.'],
  ] },
].map((week, w) => Object.freeze({ ...week, id: `w${w + 1}`, number: w + 1,
  sessions: Object.freeze(week.sessions.map(([kind, title, detail], d) =>
    Object.freeze({ id: `w${w + 1}d${d + 1}`, kind, title, detail }))),
}));

export const sessionIds = Object.freeze(weeks.flatMap(week => week.sessions.map(session => session.id)));
