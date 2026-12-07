# AI, the Future, and Digital Legacy

A position paper by Alen Mikulić, version 1.0 (7 December 2026), and the website that presents it.

- **Read it online:** https://ai-digital-legacy.pages.dev/
- **Plain text:** [`AI_Future_Digital_Legacy_v1.0.md`](AI_Future_Digital_Legacy_v1.0.md)
- **Companion page:** [How the human gate works (SAR)](https://ai-digital-legacy.pages.dev/sar/). It explains for general readers how an AI agent's changes can wait in a "vault" until a named person approves that exact change.

The paper's principle: AI may advise, organise and propose, but a living human stays the final authority.

## Related work

- Sovereign Acceptance Runtime (SAR), working paper v1.2: https://doi.org/10.5281/zenodo.23280006
- sar-cose reference code v1.3.0: https://doi.org/10.5281/zenodo.23341360

## Building the site

The site has no dependencies apart from Python 3:

```bash
python3 site/build.py
```

This writes the finished site into `site/public/`, which is what gets deployed. The figures are already built. To rebuild the vault figure you need Node and the Anatomy skill (set `ANATOMY_DIR`): `node site/figures/sar-gate/build-vault.mjs`.

## Licence

The paper, the website text and the figures are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may share and adapt them, including commercially, if you credit the author. See [LICENSE](LICENSE) for the third-party parts.
