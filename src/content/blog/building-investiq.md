---
title: "Building InvestIQ, part 1: from 10-K to markdown"
description: Why the first stage of an AI financial analyst is just getting clean text out of a PDF.
date: 2026-11-27
tags: [InvestIQ, Python, PyMuPDF]
---

InvestIQ is an AI analyst for financial filings: upload a 10-Q or 10-K, get the revenue, the risks and the takeaways, then chat with the document. I'm building it in the open, and this is the first stage.

## The pipeline

PDF → markdown → chunks → embeddings → retrieval → answers.

Every later stage depends on the first one, so that's where I started.

## Why markdown?

Filings are long, full of tables, and laid out for printing, not for machines. Converting to markdown keeps the structure that matters — headings, lists, tables — so the chunker can split on real section boundaries instead of arbitrary character counts.

## What's next

Part 2 covers chunking: how big, how much overlap, and how to keep a table from getting cut in half.
