---
title: How RAG actually works (without the buzzwords)
description: Retrieval-augmented generation in five steps — and why each one matters when you build it for real.
date: 2026-11-20
tags: [RAG, Embeddings, AI]
---

Large language models are great at language and bad at knowing *your* data. Retrieval-augmented generation (RAG) fixes that by handing the model the right passages at the moment it answers.

Here's the whole pipeline, in the order you'd build it.

## 1. Load

Get the raw source into text. For PDFs that means a parser like PyMuPDF; for web pages, a scraper. This step is boring and it's where most quality problems start — bad extraction means bad answers.

## 2. Chunk

Split the text into pieces small enough to search but big enough to mean something. A few hundred tokens with a little overlap is a sensible starting point.

## 3. Embed

Turn each chunk into a vector — a list of numbers that captures its meaning. Chunks about similar things end up close together.

## 4. Retrieve

When a question comes in, embed it too, then ask the vector database for the nearest chunks.

```python
hits = vector_db.search(embed(question), limit=5)
context = "\n\n".join(h.text for h in hits)
```

## 5. Generate

Send the question plus those chunks to the model, and tell it to answer only from what it was given.

> The model doesn't "know" your document. It reads the five chunks you picked — so retrieval quality *is* answer quality.

That's it. Everything else — re-ranking, hybrid search, evals — is about making steps 2 to 4 better.
