---
title: "Yellow Jacket Space Program | Canard Controls Responsible Engineer"
date: 2026-12-24 19:00:00
project: Active Canard Roll Control
period: Sep 2026 – Present
start: "2026-09"
status: In development
highlight: [1st, 131] # gold in the excerpt on the home page
index_img: /img/yjsp/locus-example.png
index_img_alt: Root locus of a generic textbook system, not of our design
categories:
  - Simulation & Controls
tags:
  - MATLAB/Simulink
  - Controls
  - YJSP
excerpt: "YJSP's 1st active canard roll control: a gain-scheduled PI controller that keeps a rocket from spinning up, checked at 131 flight points with a Simulink roll model."
---

**Active Canard Roll Control** | Georgia Tech | Sep 2026 – Present

{% note warning %}
**Confidentiality notice.** This is an active Yellow Jacket Space Program (YJSP) project. This page covers my own work at a high level: the methods and the general conclusions. Gains, margins, vehicle data, and the current design are left out on purpose, and the figures are generic illustrations. Please do not use this page as a design reference.
{% endnote %}

## The problem

Small fin misalignments make a rocket spin. If the roll rate climbs toward the pitch and yaw natural frequency, the motions can couple and the angle of attack can grow. Our goal is to hold the roll rate near zero with canards, and never to do worse than leaving the canards locked.

I lead the three-member team developing this system, the first active canard roll control at YJSP. I designed the control architecture, built the roll model, and ran the stability analysis described here.

## Method

![The roll control loop in general form.](/img/yjsp/roll-loop.svg)

### Controller

- **PI control.** P control leaves a steady roll error under a constant disturbance such as fin misalignment. PID adds a derivative term that amplifies gyro noise. PI removes the steady error with only two gains to tune.
- **Gain scheduling.** The same canard deflection has a very different effect at different points of the flight, so the gains follow Mach number and dynamic pressure. Mach number alone is ambiguous, because the rocket passes through the same Mach number in boost and in coast at very different dynamic pressures.
- **Root locus tuning.** At each flight point I froze the vehicle properties and swept the loop gain. I compared several damping targets and picked the fastest response that still met our phase margin target. Servo lag and loop delay are part of the design model, so the plot shows the poles of the real loop, not those of an ideal actuator.
- **Back-calculation anti-windup.** It is inactive until the command saturates, so it does not change the stability margins in the linear range.

### Model and analysis

I built a 1-DOF roll model in **MATLAB/Simulink** with servo lag, rate and travel limits, loop delay, canard free play, and the gain schedule. I used it in three ways:

1. **Frozen flight points.** The loop is linearized at **131 points** along the trajectory to find its poles, phase margin, and gain margin.
2. **Full-flight simulation.** A nonlinear time simulation lets the vehicle properties and gains change along the trajectory.
3. **Robustness checks.** The analysis is repeated with more effective canards, extra loop delay, and free play.

## Conclusions

- **Fixed gains are not enough.** Gains chosen for low speed go unstable near maximum dynamic pressure, and gains chosen for maximum dynamic pressure leave too little phase margin at low speed.
- **The scheduled controller is stable** at every flight point I checked, and it meets our phase margin target in the nominal case.
- **It stays stable** in the cases I ran with more effective canards and with extra loop delay.
- **Loop delay is the main thing to protect,** because it uses up phase margin directly.
- **Free play** causes a small, bounded oscillation that grows with the amount of free play.

## Limits of this analysis

- The servo response and loop delay are assumed values. The analysis has to be repeated once the hardware is measured.
- The margins come from a linearized, roll-only model. It cannot show roll and pitch/yaw coupling, which needs a 6-DOF simulation.
- Nothing here has been flight tested yet.

## Next steps

We are writing the flight controller in **Python** and developing a **6-DOF** simulation with the simulation team. Servo characterization, software-in-the-loop, and hardware-in-the-loop tests follow.
