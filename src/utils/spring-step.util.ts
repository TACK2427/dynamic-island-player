import type { TSpringState } from "@/constants/interface";

const springStep = (
  position: number,
  velocity: number,
  target: number,
  omega: number,
  zeta: number,
  dt: number,
): TSpringState => {
  "worklet";
  if (omega <= 0 || dt <= 0) return { position, velocity };

  const d0: number = position - target;
  const edge: number = 0.0001;

  if (zeta < 1 - edge) {
    const omegaD: number = omega * Math.sqrt(1 - zeta * zeta);
    const e: number = Math.exp(-zeta * omega * dt);
    const cos: number = Math.cos(omegaD * dt);
    const sin: number = Math.sin(omegaD * dt);
    const b: number = (velocity + zeta * omega * d0) / Math.max(1e-12, omegaD);
    return {
      position: target + e * (d0 * cos + b * sin),
      velocity: e * (-zeta * omega * (d0 * cos + b * sin) + omegaD * (-d0 * sin + b * cos)),
    };
  }

  if (zeta <= 1 + edge) {
    const e: number = Math.exp(-omega * dt);
    const b: number = velocity + omega * d0;
    return {
      position: target + (d0 + b * dt) * e,
      velocity: (b - omega * (d0 + b * dt)) * e,
    };
  }

  const s: number = Math.sqrt(zeta * zeta - 1);
  const r1: number = -omega * (zeta - s);
  const r2: number = -omega * (zeta + s);
  const c2: number = (velocity - r1 * d0) / (r2 - r1);
  const c1: number = d0 - c2;
  const e1: number = Math.exp(r1 * dt);
  const e2: number = Math.exp(r2 * dt);
  return {
    position: target + c1 * e1 + c2 * e2,
    velocity: c1 * r1 * e1 + c2 * r2 * e2,
  };
};

export { springStep };
