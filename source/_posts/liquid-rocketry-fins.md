---
title: "Liquid Rocketry at Illinois | Materials and Structures Engineer"
date: 2026-12-24 18:00:00
project: Composite Fin Analysis and Rocket Airframe Design
period: Sep 2025 – Jun 2026
start: "2025-09"
status: Flown Jun 2026
highlight: [100 lbf] # gold in the excerpt on the home page
index_img: /img/lri/cover.jpg
index_img_alt: Rocket fins with a carbon fiber layup curing under a vacuum bag
categories:
  - Simulation & Design
tags:
  - ANSYS
  - FEA
  - Siemens NX
  - Composites
excerpt: "FEA of composite fins, a test stand I designed and built to load them to 100 lbf, and hands-on composite fabrication for a rocket that flew and was recovered."
---

**Composite Fin Analysis and Rocket Airframe Design** | Sep 2025 – Jun 2026

I worked on the materials and structures of this rocket at the University of Illinois. I analyzed the fins, designed and built a stand to load test them, designed the airframe and outer body tube, and helped build the composite parts.

![The finished rocket before launch.](/img/lri/launch-pad.jpg)

## Highlights

- **Fins.** Analyzed the composite fins in **ANSYS**, including the three carbon fiber layers.
- **Load test.** Designed and built a wooden test stand, and the fins held the specified **100 lbf (445 N)** without failure.
- **Flight.** The rocket launched successfully in June 2026, and all fins were recovered undamaged.
- **Airframe.** Designed the structural airframe and outer body tube in **Siemens NX** around the aileron actuation hardware.

## Fins

### The problem

The fins keep the rocket stable, so they have to carry the flight loads without breaking. They are glass fiber plates reinforced with three layers of carbon fiber, and their strength depends on the layup and how well each part is made. A simulation alone was not enough to trust them.

### Analysis

I modeled the fins in **ANSYS**, including the glass fiber plates and the three carbon fiber layers, and used the simulation to set the load for the physical test: **100 lbf (445 N)**.

### Static load test

I designed and built a wooden test stand that rests on the fins. The **100 lbf** load was applied on the flat surfaces of the stand, which passed it into the fins. The fins held without failure.

![The load test stand I designed and built. It rests on the fins.](/img/lri/load-test-stand.jpg)

### After the flight

The rocket launched in June 2026 and was recovered. All fins came back undamaged.

![The rocket after recovery.](/img/lri/recovery.jpg)

## Airframe

I designed the structural airframe and the outer body tube in **Siemens NX**. The main constraint was fitting the aileron actuation hardware inside while keeping the outside shape smooth for aerodynamics.

## Building the parts

The tube and the fin plates are glass fiber. The fins fit into slots and are bonded with epoxy, and a jig holds them in the right position. Over the tube and fins we laid three layers of carbon fiber, each in a different orientation, running across the tube from one fin to the next, and cured them under a vacuum bag.

I made and assembled composite parts for the rocket. Some parts did not fit the first time because of tolerances, so I went back and corrected the CAD design.

<div class="photos photos-row">
<figure><a href="../../../../img/lri/vacuum-bag.jpg"><img src="../../../../img/lri/vacuum-bag.jpg" alt="Carbon fiber layup on the fins and body tube, sealed in a clear vacuum bag on a workbench" loading="lazy"></a><figcaption>The carbon fiber layup curing under a vacuum bag.</figcaption></figure>
<figure><a href="../../../../img/lri/fin-layup.jpg"><img src="../../../../img/lri/fin-layup.jpg" alt="Fin section with carbon fiber running from one glass fiber fin across the red tube to the next" loading="lazy"></a><figcaption>The fin section after curing: three layers of carbon fiber over glass fiber.</figcaption></figure>
<figure><a href="../../../../img/lri/fin-fit-check.jpg"><img src="../../../../img/lri/fin-fit-check.jpg" alt="White alignment jig fitted over the rocket tube and around the fins" loading="lazy"></a><figcaption>The jig that holds the fins in position.</figcaption></figure>
</div>

## Limits

The test was a pass or fail check at the specified load. We did not load the fins to failure, so their actual strength is unknown. We also did not record strain or deflection, so I cannot say how closely the simulation matched the real fins. Measuring deflection during the test is the first thing I would add.
