---
title: "TetraBot – Humanoid Robotics Division | Mechanical Engineering Intern"
date: 2026-12-24 20:00:00
project: Humanoid Robot Torso Analysis and Mechanical Design
period: Jul 2026 – Aug 2026
start: "2026-07"
status: Completed
highlight: [6 kg] # gold in the excerpt on the home page
categories:
  - Simulation & Design
tags:
  - SolidWorks
  - FEA
  - Robotics
excerpt: "Static FEA and redesign of a humanoid robot torso with a 6 kg arm on each side, a mount for a six-axis arm, and inclined rail sections for an inspection robot."
---

**Structural Analysis and Mechanical Design** | Jul 2026 – Aug 2026

I spent the summer in TetraBot's humanoid robotics division. My main project was the torso of a humanoid robot, which has to carry an arm on each side. I also worked on a six-axis robotic arm and a rail-mounted inspection robot.

## Highlights

- **Torso FEA.** Analyzed the torso in **SolidWorks** across four arm poses and changed the geometry where stress was concentrated.
- **Checked on hardware.** The assembled robot carried a **6 kg** arm on each side.
- **Six-axis arm.** Designed the mount, did the wiring, and programmed the motion sequences on my own.
- **Inclined rails.** Designed **10°** and **15°** transition sections for a **23 kg** inspection robot.

## Humanoid torso

### The problem

The arms do not load the torso the same way in every position. An arm held straight out puts a larger torque on the shoulder than a bent one, and raising it to the side loads the torso in a different direction than raising it to the front. Checking a single pose could miss the one that matters.

### Load cases

I set up four static cases, with both arms as the load:

| Case | Arm position |
|---|---|
| 1 | Raised to the front, straight |
| 2 | Raised to the side, straight |
| 3 | Raised to the front, elbow bent |
| 4 | Raised to the side, elbow bent |

The arms were not modeled in detail. Their weight was applied as remote loads, so the torso saw the force and the torque from each pose. I calculated the torques by hand and compared them with the simulation inputs before trusting any stress result.

### Analysis and redesign

I refined the mesh locally around the areas with high stress, then changed the geometry there to reduce the stress concentrations and ran the cases again.

### Check on the robot

After the redesign, the torso was assembled into the robot with a **6 kg** arm mounted on each side, and it supported them.

### Limits of the analysis

The study was static, so it does not cover impact, vibration, or fatigue from repeated arm motion. I refined the mesh locally but did not run a full mesh convergence study. That is the first thing I would add.

## Six-axis robotic arm

This was an independent project. I designed an assembly in **SolidWorks** to mount the arm on a shared test stand, wired its communication, and programmed motion sequences using the manufacturer's control software.

## Inclined rails for an inspection robot

The inspection robot weighs **23 kg** and runs along a rail. Where the rail changes slope, the robot could derail. I designed **10°** and **15°** transition sections in **SolidWorks** to prevent that. The sections had not been physically tested when my internship ended.

## Working in a company

I used PLM workflows for document control, change requests, and design releases, so each change to a part was recorded and reviewed before it was released.
