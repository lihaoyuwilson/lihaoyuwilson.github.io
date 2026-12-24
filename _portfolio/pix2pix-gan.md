---
title: "Image-to-Image Translation (Pix2Pix)"
excerpt: "A PyTorch implementation of the Pix2Pix conditional GAN, tested on aerial maps, street scenes and building facades."
status: "Course project, 2025"
date: 2025-12-04
order: 3
art: pix2pix
card_title: "Image-to-image translation"
card: "A Pix2Pix conditional GAN tested on aerial maps, street scenes and building facades."
---

**Keywords:** Computer Vision, Generative Adversarial Networks (GANs), PyTorch

## Overview
A three-person course project that implements the Pix2Pix paper: one conditional GAN that learns to turn an input image into a matching output image. We trained the same architecture, a U-Net generator with a PatchGAN discriminator, on three paired datasets to see how well it carries over.

## Results
* **By dataset:** structural similarity to the real images (SSIM) was 0.69 on street scenes, 0.52 on maps and 0.45 on facades, so the same setup did not transfer equally well.
* **Loss variants:** adding a perceptual loss and a second discriminator scale changed SSIM by about 0.01 or less.

## Conditional or unconditional?
On aerial maps we also trained a version whose discriminator does not see the input image. It had the lower validation loss, but in the sample we compared its map was blurrier and missed a park that the conditional model drew. Pixel error alone was not enough to judge the results.

[View Code on GitHub](https://github.com/NitheeshKumar-k/Pix2Pix-Implementation){: .btn}
