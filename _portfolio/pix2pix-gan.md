---
title: "Aerial-to-Map Translation with GANs"
excerpt: "Comparative analysis of Conditional (Pix2Pix) vs. Unconditional GANs for image translation.<br/><img src='/images/pix2pix-teaser.png'>"
collection: portfolio
date: 2025-12-04
github_repo: "https://github.com/NitheeshKumar-k/Pix2Pix-Implementation"
---

**Keywords:** Computer Vision, PyTorch, Generative Adversarial Networks (GANs)

### Overview
This project implemented and analyzed a **Conditional GAN (Pix2Pix)** architecture to translate aerial satellite imagery into map routes. The goal was to benchmark the generation quality against an unconditional baseline to quantify the value of conditional inputs in complex translation tasks.

### Technical Implementation
* **Architecture:** Implemented U-Net generator and PatchGAN discriminator in **PyTorch**.
* **Loss Functions:** Combined Adversarial Loss with L1 reconstruction loss to enforce structural consistency.
* **Evaluation:** Conducted qualitative and quantitative analysis of generated maps, focusing on road network connectivity and artifact reduction.

[View Code on GitHub](https://github.com/NitheeshKumar-k/Pix2Pix-Implementation){: .btn .btn--info}
