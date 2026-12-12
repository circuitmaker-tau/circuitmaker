/**
 * The same circuit with every propagation delay set to 0 (the lecturer's review
 * of the mid-term report, 12.12: "in every circuit, allow turning the delay off
 * and on"). Used only for running; the circuit the student built keeps its Tp.
 *
 * Every component, including the parts inside the student's own blocks, gets
 * Tp = 0 and loses tpLH / tpHL. The clock keeps its half period: the clock is
 * the time base, not a delay. Switch schedules keep their times.
 */
import type { Circuit, Component } from './types';

function zero(c: Component): Component {
  if (c.type === 'CLOCK') return c;
  const out: Component = { ...c, delay: 0 };
  if (c.props && ('tpLH' in c.props || 'tpHL' in c.props)) {
    const { tpLH, tpHL, ...rest } = c.props;
    void tpLH;
    void tpHL;
    out.props = rest;
  }
  return out;
}

export function withoutDelays(circuit: Circuit): Circuit {
  return {
    ...circuit,
    components: circuit.components.map(zero),
    ...(circuit.blocks
      ? { blocks: circuit.blocks.map((b) => ({ ...b, components: b.components.map(zero) })) }
      : {}),
  };
}
