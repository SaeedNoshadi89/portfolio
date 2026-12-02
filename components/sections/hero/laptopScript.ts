// What the laptop screen "plays": the code that gets typed and the agent run steps.

/** Token kinds map to colours in Laptop.module.css (`.tk-k`, `.tk-s`, …). t = plain text. */
export type TokenKind = "t" | "k" | "f" | "s" | "c" | "n" | "d" | "m";
export type Token = [kind: TokenKind, text: string];

export const CODE: Token[][] = [
  [["k", "from"], ["t", " toolbound "], ["k", "import"], ["t", " tool, Policy"]],
  [["k", "from"], ["t", " agents "], ["k", "import"], ["t", " Agent, VectorStore, evals"]],
  [],
  [["d", "@tool"], ["t", "(policy=Policy(approve="], ["s", '"destructive"'], ["t", "))"]],
  [["k", "def"], ["f", " refund"], ["t", "(order_id: "], ["c", "str"], ["t", ", amount: "], ["c", "float"], ["t", "):"]],
  [["t", "    "], ["m", '"""Refund an order. Needs human approval."""']],
  [["t", "    "], ["k", "return"], ["t", " payments.refund(order_id, amount)"]],
  [],
  [["t", "agent = "], ["f", "Agent"], ["t", "("]],
  [["t", "    model="], ["s", '"claude"'], ["t", ","]],
  [["t", "    tools=[search_orders, refund],"]],
  [["t", "    memory="], ["f", "VectorStore"], ["t", "("], ["s", '"support-kb"'], ["t", "),"]],
  [["t", "    guardrails=[pii_filter, budget(tokens="], ["n", "8_000"], ["t", ")],"]],
  [["t", ")"]],
  [],
  [["t", "result = agent.run("], ["s", '"Refund order #4821"'], ["t", ")"]],
  [["k", "assert"], ["t", " evals.llm_judge(result).score > "], ["n", "0.9"]],
];

/** Characters in CODE, counting one newline per line. */
export const TOTAL_CHARS = CODE.reduce((n, line) => n + line.reduce((m, [, t]) => m + t.length, 0) + 1, 0);

export type Step = { label: string; detail: string; pending?: string };

export const STEPS: Step[] = [
  { label: "plan", detail: "3 steps" },
  { label: "search_orders", detail: "#4821 · 0.2s" },
  { label: "refund", detail: "$48.00 approved", pending: "awaiting approval" },
  { label: "llm_judge", detail: "score 0.96" },
  { label: "done", detail: "1.2s · $0.004" },
];
