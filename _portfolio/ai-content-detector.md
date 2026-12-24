---
title: "Generative AI Detector for Text and Speech"
excerpt: "Detecting AI-written text and synthetic speech, tested on generators the models never saw in training."
status: "Project, 2026"
date: 2026-04-11
order: 1
art: detector
card_title: "Generative AI detector for text and speech"
card: "Fine-tuned RoBERTa, Whisper and Wav2Vec2 models that spot AI-generated content, tested on generators they never saw in training."
---

**Keywords:** Deepfake Detection, Transfer Learning, NLP, Speech, Explainability

## Overview
Detectors for AI-generated text and speech, built from the dataset up. The main question is whether a detector still works on a generator it was not trained on.

## Data
Every AI sample is paired with a human one on the same topic and of similar length, so the models cannot rely on subject matter. No speaker or source text appears in more than one split.

* **Text:** human passages from arXiv, Wikipedia and CNN/DailyMail, with AI versions written by Gemma, Mistral, Phi-2 and LLaMA 3.1.
* **Speech:** human recordings from LibriSpeech, with synthetic versions from VITS, YourTTS, FastSpeech2 and Bark.
* **Held out:** LLaMA and Bark are used only for testing.

## Models and results
* **Text:** a fine-tuned RoBERTa reaches 95.1% accuracy on the generators it was trained on and 97.1% on the unseen LLaMA. The same architecture trained from scratch reaches 87.6% and 91.7%.
* **Speech:** pretrained Whisper generalizes best to the unseen Bark voices, ahead of pretrained Wav2Vec2. Both lose most of that ability when trained from scratch.
* **Explainability:** SHAP shows which words drive the text predictions, and attention maps show which moments of audio Wav2Vec2 relies on.

[Open the Notebook in Colab](https://colab.research.google.com/drive/111X64soIZl1boGLAb80zQNUKeKinZ8QG?usp=sharing){: .btn}
