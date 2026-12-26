---
title: "Engineering Open House | HITL Responsible Engineer"
date: 2026-12-24 17:00:00
section: project
project: Hardware-in-the-Loop Flight Control Demonstrator
period: Nov 2025 – Apr 2026
start: "2025-11"
status: Exhibited 2026
highlight: [500+ attendees] # gold in the excerpt on the home page
index_img: /img/eoh/cover.jpg
index_img_alt: Tabletop wind tunnel with cardboard end sections, a clear test section, and a box fan
categories:
  - Simulation & Controls
tags:
  - MATLAB/Simulink
  - Controls
  - HITL
excerpt: A custom wind tunnel and a model rocket with four servo-driven ailerons, controlled from Simulink in real time and shown to 500+ attendees.
---

**Hardware-in-the-Loop Flight Control Demonstrator** | University of Illinois | Nov 2025 – Apr 2026

I led a team that built a hardware-in-the-loop (HITL) flight control demonstrator for Engineering Open House. A model rocket sits in the air flow of a custom wind tunnel, and its ailerons are driven by control laws running in Simulink.

![Our exhibit at the Liquid Rocketry at Illinois booth.](/img/eoh/exhibit.jpg)

## Highlights

- **Wind tunnel.** 3D-printed the parts of the test section frame and assembled the full tunnel: cardboard ducts on both sides of a clear test section, with a box fan at one end.
- **Model rocket.** Designed in **Siemens NX**, 3D-printed, and assembled a rocket with **four servo-driven ailerons**.
- **Control in real time.** Connected an **ESP8266** microcontroller to **Simulink**, which runs the control laws and commands the aileron servos.
- **Exhibit.** Showed **500+** attendees how aileron deflection affects the roll stability of a vehicle.

## Wind tunnel

I **3D-printed** the parts of the test section frame and assembled the tunnel. The frame is made of short pieces bolted together, and it holds the clear walls. The ducts on both sides are cardboard, and a box fan moves the air. We used a **fog generator** to make the airflow visible during testing.

<div class="photos photos-pair">
<figure><a href="../../../../img/eoh/frame-parts.jpg"><img src="../../../../img/eoh/frame-parts.jpg" alt="White 3D-printed corner and edge pieces on a wooden table" loading="lazy"></a><figcaption>3D-printed parts for the test section frame.</figcaption></figure>
<figure><a href="../../../../img/eoh/frame-assembly.jpg"><img src="../../../../img/eoh/frame-assembly.jpg" alt="White and black printed pieces bolted into a box-shaped frame on a workbench" loading="lazy"></a><figcaption>Assembling the test section frame.</figcaption></figure>
</div>

![The wind tunnel I assembled for the exhibit.](/img/eoh/wind-tunnel.jpg)

<figure class="post-video">
<video controls muted playsinline preload="metadata" poster="../../../../img/eoh/wind-tunnel-test.jpg" src="../../../../img/eoh/wind-tunnel-test.mp4" aria-label="Test run of the wind tunnel, with fog flowing around a gas cylinder"></video>
<figcaption>A test run of the wind tunnel, with fog to show the airflow. The object inside is a gas cylinder from the workshop, used only for this video.</figcaption>
</figure>

## Model rocket

I made the model rocket myself, from the CAD in **Siemens NX** to 3D printing and assembly. Four micro servos sit around the body, one for each aileron. I integrated an **ESP8266** microcontroller with **Simulink** to run the control laws and command the servos in real time.

![Inside the model rocket: four micro servos, one for each aileron.](/img/eoh/rocket-servos.jpg)
