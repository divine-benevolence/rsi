---
title: Sources & Further Reading
dek: Everything this guide was built from, how much of each was read, and the pages that rely on it.
wide: true
bodyclass: no-terms
---
{% assign groups = site.data.sources | group_by_exp: "x", "x[1].kind" %}
{% for g in groups %}
## {{ g.name }}

<ul class="srcs">
{% for x in g.items %}{% assign id = x[0] %}{% assign s = x[1] %}<li><a href="{{ s.url }}">{{ s.title }}</a>{% if s.by %} <span>{{ s.by }}, {{ s.year }}</span>{% elsif s.year %} <span>{{ s.year }}</span>{% endif %}{% if s.note %} <em>{{ s.note }}</em>{% endif %}<small>{% for p in site.data.nav %}{% for it in p.pages %}{% assign u = it.url | append: '.html' %}{% for pg in site.pages %}{% if pg.url == u and pg.src contains id %}<a href="{{ it.url | relative_url }}">{{ it.title }}</a> {% endif %}{% endfor %}{% endfor %}{% endfor %}</small></li>
{% endfor %}</ul>
{% endfor %}

## Fonts and tools

[Recursive](https://www.recursive.design/) by Arrow Type and [Vollkorn](http://vollkorn-typeface.com/) by Friedrich Althausen, both under the SIL Open Font License. [Jekyll](https://jekyllrb.com/) builds the pages, [PyTorch](https://pytorch.org/) trained the model in chapter 6, and [Playwright](https://playwright.dev/) opens every page before it goes out.

## How this guide was checked

Papers were read through the mirror at Hugging Face. The note behind each entry says how much was read, down to “title only”. The experiment in chapter 6 was run for this guide, and its raw numbers are in the [lab folder](https://github.com/divine-benevolence/rsi/tree/main/lab/results). All other labs compute in your browser.

**The weakest part is the news.** The websites of the labs, of METR and of the press could not be opened while this was written. What they said was taken from search summaries, mostly confirmed by several of them, and each such entry says so. Before you quote one of those numbers, open the original.

**What is opinion:** the placing of tasks in chapters 9, 14 and 17, the bet in chapter 15, the ideas in chapter 16, and the order of the skills in chapter 18.

Everything was collected up to 1 January 2027.

## Places where sources disagree

| Topic | Disagreement | What this guide does |
|---|---|---|
| What RSI means | With or without human help | Says “partial” and “closed-loop” |
| Best agent on PostTrainBench | 23.2% in the first version, 27.9% at the conference | Uses the version that was read, and notes the other |
| Automated alignment research | The 97% appears in reports, and could not be found on Anthropic's own page in summary | Says “reports say” |
| How productive AI makes people | 4 times at Anthropic, 1.4 to 2 times in METR's survey, 19% slower in the experiment of 2025 | Shows all three, with dates |
| When the 60% by 2028 was said, and for what | Press versions differ in wording | Quotes it as a personal estimate of Jack Clark |
