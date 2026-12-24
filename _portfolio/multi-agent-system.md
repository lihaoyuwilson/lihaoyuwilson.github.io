---
title: "Collaborative Multi-Agent System"
excerpt: "A chatbot that routes each question to one of three specialist agents, running on a local language model."
status: "Course project, 2025"
date: 2025-05-01
order: 5
art: agents
card_title: "Multi-agent chatbot"
card: "Questions routed to three specialist agents on a local language model."
---

**Keywords:** Multi-Agent Systems, NLP, LangChain, Ollama

## Overview
A course project: a chatbot that sends each question to the agent best placed to answer it.

* **Routing:** A classifier built on Llama 3.2 assigns every query to one of three agents: general knowledge, Concordia Computer Science admissions, or artificial intelligence.
* **Knowledge sources:** The agents draw on Wikipedia and the Concordia University website, with a FAISS index for retrieval.
* **Context:** Earlier turns are passed to the chosen agent, so follow-up questions keep their meaning.
* **Stack:** LangChain, Ollama and FastAPI with a web interface.

[View Code on GitHub](https://github.com/lihaoyuwilson/Multi-Agent-Chatbot-System){: .btn}
