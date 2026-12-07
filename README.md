# AI, the Future, and Digital Legacy

A position paper by Alen Mikulić (version 1.1, 7 December 2026) and the website that presents it.

**Read it online:** https://ai-digital-legacy.pages.dev/

[![The website's opening screen: the paper's title and the four tiers of digital afterlife](docs/images/site-home.png)](https://ai-digital-legacy.pages.dev/)

## What the paper argues

Digital legacy used to mean passwords, photo libraries and accounts your family couldn't open. Within about a decade it will mean a running process that can answer in your voice, draft letters, and possibly act for you. The paper asks who controls that process, who profits from it, and who signs off on what it does.

Its one principle: **AI advises, organises and proposes; a living human stays the final authority.**

The paper sorts "digital afterlife" products into four tiers, because their risks differ a lot:

| Tier | What it does |
|---|---|
| 1. Memorial | An archive, a page, a voice reading a letter. Cheap and low risk. |
| 2. Synthetic | Talks in your register and recalls shared events, built from your messages and recordings. Convincing enough to move people, wrong enough to upset them. |
| 2.5. Advisor | Drafts actions and proposes decisions. A named living person approves each act before it happens. |
| 3. Agent | Acts in the world: documents, payments, letters to institutions. The paper's rule: the advisor proposes, the living executor signs, and the system executes only what was signed. The keys stay with that person, never with the model. |

It also covers the economics (who pays to keep a model running for decades), the legal gaps (EU AI Act Article 50, data of deceased persons, Croatian rules), and who owns "you" once your messages are training data. It ends with an eight-point checklist you can act on now. It starts with writing a data directive separate from your will and naming a corpus executor, and it includes a kill switch, a list of things you would never say, a synthetic label on every output, and consent before other people's messages go in.

- Full text in Markdown: [`AI_Future_Digital_Legacy_v1.0.md`](AI_Future_Digital_Legacy_v1.0.md)
- Plain text on the site: https://ai-digital-legacy.pages.dev/paper.md

## The companion page: how a human gate works

Tier 2.5 and Tier 3 only work if a person can actually stop an AI before it acts. The companion page, [SAR: nothing an AI writes goes live without your yes](https://ai-digital-legacy.pages.dev/sar/), shows one way to build that, for readers without a technical background.

SAR (Sovereign Acceptance Runtime) puts a vault between what an AI agent writes and the systems it would change. The update waits in the vault and a request goes to your phone. A signed yes opens the vault for that exact update, and a receipt is kept. A no, or no answer at all, keeps it in the vault.

| You approve | You reject |
|---|---|
| ![The vault figure after approval: the website shows v2 published and the plant line runs v2](docs/images/sar-vault.png) | ![The vault figure after rejection: the phone shows Rejected, the cable to production is red, and the website stays on v1](docs/images/sar-vault-reject.png) |

The whole flow, including the case where the update changes after you said yes:

![Flow diagram: AI agent, SAR vault, your phone, production, and the lane where rejected updates stay held](docs/images/sar-flow.png)

The page also has a small interactive card you can click, showing what the request on your phone might look like:

| Waiting | Rejected |
|---|---|
| ![Approval card waiting for an answer](docs/images/approval-card.png) | ![Approval card after Reject: the update stays in the vault](docs/images/approval-card-rejected.png) |

These are illustrations of the idea, not a live system. SAR itself is a paused research prototype:

- SAR working paper v1.2: https://doi.org/10.5281/zenodo.23280006
- sar-cose reference code v1.3.0: https://doi.org/10.5281/zenodo.23341360

## What's in this repository

| Path | Contents |
|---|---|
| `AI_Future_Digital_Legacy_v1.0.md` | The paper |
| `site/build.py` | Builds the website from the paper (Python 3, no other dependencies) |
| `site/template.html`, `site/sar-template.html` | Page templates for the paper and the SAR page |
| `site/figures/` | The vault figure, the flow diagram and the approval card |
| `site/public/` | The finished site, which Cloudflare Pages serves as is |
| `docs/images/` | The screenshots in this README |

## Building the site

```bash
python3 site/build.py
```

This writes the site into `site/public/`. Every push to `main` deploys it to https://ai-digital-legacy.pages.dev/.

The figures come prebuilt. To rebuild the vault figure you need Node and the Anatomy skill (set `ANATOMY_DIR`): `node site/figures/sar-gate/build-vault.mjs`. The flow diagram was made with Archify and the approval card uses OpenUI, which the page loads from jsDelivr.

## Licence

The paper, the website text, the figures and the screenshots are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may share and adapt them, including commercially, if you credit the author. [LICENSE](LICENSE) lists the third-party parts (Anatomy, Archify and OpenUI, all MIT).
