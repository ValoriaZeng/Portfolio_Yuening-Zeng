---
title: "Yellow Jacket Space Program | Canard Controls Responsible Engineer"
date: 2026-12-24 19:00:00
project: Active Canard Roll Control
period: Sep 2026 – Present
start: "2026-09"
index_img: /img/yjsp/cover.png
index_img_alt: Root locus of the roll loop at maximum dynamic pressure, with the chosen gain K = 19.7 marked
categories:
  - Simulation & Controls
tags:
  - MATLAB/Simulink
  - Controls
  - YJSP
excerpt: A gain-scheduled PI controller that keeps a rocket from spinning up, checked with a Simulink roll model at 131 flight points.
---

**Active Canard Roll Control** | Georgia Tech | Sep 2026 – Present

## The problem

Small fin misalignments make a rocket spin. If the roll rate climbs toward the pitch and yaw natural frequency, the motions can couple and the angle of attack can grow. Our goal is to hold the roll rate near zero with two mechanically linked canards that deflect in opposite directions, and never to do worse than leaving the canards locked.

I lead the three-member team developing this system, the first active canard roll control at YJSP. I designed the control architecture, built the roll model, and ran the stability analysis described here.

## Design highlights

- **PI control.** P control leaves a steady roll error under a constant disturbance such as fin misalignment. PID adds a derivative term that amplifies gyro noise. PI removes the steady error with only two gains to tune.
- **Scheduling on Mach number and dynamic pressure.** Canard effectiveness changes by about **80×** in flight, so the gains follow both. Mach number alone is ambiguous, because the rocket passes through the same Mach number in boost and in coast at very different dynamic pressures.
- **Root locus tuning.** Servo lag and loop delay are part of the design model, unlike in ideal-actuator pole placement.
- **Back-calculation anti-windup.** It is inactive until the command saturates, so it does not change the stability margins in the linear range.

## Why fixed gains do not work

The same canard deflection produces very different roll acceleration depending on Mach number and dynamic pressure. Over the control window, that effectiveness changes by about **80×**.

![Relative canard effectiveness over the flight](/img/yjsp/effectiveness.svg)

Gains chosen for low speed go unstable near maximum dynamic pressure. Gains chosen for maximum dynamic pressure stay stable, but leave only about 10° of phase margin at low speed. The gains therefore have to follow the flight condition.

## Choosing the gains with root locus

At each flight point I froze the vehicle properties, fixed the PI zero at 6 rad/s, and swept the loop gain K, which is the proportional gain multiplied by canard effectiveness. Servo lag and loop delay are in the model, so the plot shows the poles the real loop would have, not those of an ideal actuator.

![Root locus of the roll loop at maximum dynamic pressure with the chosen gain marked](/img/yjsp/root-locus.svg)

The gain is set where the dominant poles reach a damping ratio of 0.7. Damping does not change in one direction along the locus: it rises with K at first, peaks at about 0.89 near K = 15, and then falls. The locus therefore meets the 0.7 line twice, near K = 11 and at **K = 19.7**, and the design uses the higher gain because it responds faster. The loop would only go unstable at a gain about **8.5×** higher, which is the 18.6 dB gain margin.

I compared four damping targets before settling on 0.7:

| Damping ratio | Loop gain K (1/s) | Worst-case phase margin | Gain margin | Crossover |
|---|---|---|---|---|
| 0.8 | 17.0 | 46° | 19.9 dB | 2.7 Hz |
| **0.7** | **19.7** | **45.6°** | **18.6 dB** | **3.1 Hz** |
| 0.6 | 23.7 | 44° | 17.0 dB | 3.6 Hz |
| 0.5 | 29.6 | 41° | 15.0 dB | 4.3 Hz |

All four rows lie on the outer part of the locus, past the damping peak, so a higher gain there means less damping. Worst-case phase margin is the lowest value over the flight. Gain margin and crossover are at maximum dynamic pressure.

Of these, 0.7 gives the fastest response that still meets the 45° phase margin target at every flight point. The schedule then changes the proportional gain in flight so that K stays close to 19.7 while canard effectiveness changes by 80×.

## Model and analysis

I built a 1-DOF roll model in **MATLAB/Simulink** with the servo lag, rate and travel limits, loop delay, canard free play, and the gain schedule. I used it in two ways:

1. **Frozen flight points.** The loop is linearized at **131 points** along the trajectory to find its poles, phase margin, and gain margin.
2. **Full-flight simulation.** A nonlinear time simulation lets the vehicle properties and gains change along the trajectory.

![Phase margin across the flight for three levels of canard effectiveness](/img/yjsp/phase-margin.svg)

## Results

| Check | Result |
|---|---|
| Stability | Stable at all **131** points |
| Phase margin | **45.6° to 48.8°** (target: at least 45°) |
| Gain margin | **18.5 to 18.7 dB** |
| Canards twice as effective as modeled | Phase margin of at least **35.6°** |
| 5 ms of extra loop delay | Phase margin of at least **40.1°** |
| Canard free play | Small, bounded oscillation that grows with the free play |

The nominal margin is only 0.6° above the target, so loop delay is the main thing to protect. Each extra millisecond costs about **1.1°**.

![Minimum phase margin against extra loop delay](/img/yjsp/loop-delay.svg)

## Limits of this analysis

- The servo response and loop delay are assumed values. The analysis has to be repeated once the hardware is measured.
- The margins come from a linearized, roll-only model. It cannot show roll and pitch/yaw coupling, which needs a 6-DOF simulation.
- Nothing here has been flight tested yet.

## Next steps

We are writing the flight controller in **Python** and developing a **6-DOF** simulation with the simulation team. Servo characterization, software-in-the-loop, and hardware-in-the-loop tests follow.
