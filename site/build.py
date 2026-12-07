#!/usr/bin/env python3
"""Build the paper website from the Markdown paper. No dependencies.

Usage:  python3 -I build.py            (writes into ./public)
Edit SITE below before publishing (domain, author). Nothing here is uploaded anywhere.
"""
import html, json, os, re, shutil, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = {
    "url": "https://ai-digital-legacy.pages.dev",   # free Cloudflare Pages address (chosen 7 Dec 2026); name must match the Pages project
    "author": "Alen Mikulić",                       # decided 7 Dec 2026; empty = no author line
    "licence": "CC BY 4.0",                         # decided 7 Dec 2026
    "licence_url": "https://creativecommons.org/licenses/by/4.0/",
    "paper": os.path.join(HERE, "..", "AI_Future_Digital_Legacy_v1.0.md"),
    "version": "1.1",
    "date": "2026-12-07",
}
OUT = os.path.join(HERE, "public")


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?!\w)", r"<em>\1</em>", t)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"(https?://[^\s<·)]+[^\s<·).,])", r'<a href="\1">\1</a>', t)
    return t


def slug(t):
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")[:48]


def md_to_html(md):
    out, toc, para, lst = [], [], [], None

    def flush():
        nonlocal para, lst
        if para:
            out.append("<p>" + inline(" ".join(para)) + "</p>")
            para = []
        if lst:
            tag, items = lst
            out.append(f"<{tag}>" + "".join(f"<li>{inline(i)}</li>" for i in items) + f"</{tag}>")
            lst = None

    for line in md.splitlines():
        if line.startswith("<!--"):
            continue
        m = re.match(r"(#{1,3}) (.*)", line)
        if m:
            flush()
            lvl, text = len(m.group(1)), m.group(2).strip()
            if lvl == 1:
                continue  # the title is set in the hero
            sid = slug(text)
            if lvl == 2:
                toc.append((sid, text))
            out.append(f'<h{lvl} id="{sid}">{inline(text)}</h{lvl}>')
            continue
        m = re.match(r"\s*[-*] (.*)", line)
        n = re.match(r"\s*\d+\. (.*)", line)
        if m or n:
            if para:
                out.append("<p>" + inline(" ".join(para)) + "</p>")
                para = []
            tag = "ul" if m else "ol"
            if not lst or lst[0] != tag:
                flush()
                lst = (tag, [])
            lst[1].append((m or n).group(1))
            continue
        if not line.strip():
            flush()
            continue
        if lst:
            flush()
        para.append(line.strip())
    flush()
    return "\n".join(out), toc


# Common questions, answered from the paper's own text. Shown on the page and as FAQPage data for search and AI assistants.
FAQ = [
    ("What does digital legacy mean once AI is involved?",
     "It used to mean passwords, photo libraries and accounts your family couldn't open. The paper forecasts that within a decade it will mean a running process that can answer in your voice, draft letters and possibly act for you. The open questions are who controls that process, who profits from it, and who signs off on what it does."),
    ("What are the four tiers of digital afterlife?",
     "Tier 1, Memorial: an archive, a page or a voice reading a letter, which doesn't pretend to be alive. Tier 2, Synthetic: talks in your register, built from your messages and recordings. Tier 2.5, Advisor: drafts letters, sorts accounts and proposes decisions, and a named living person approves every act. Tier 3, Agent: acts on money, documents and institutions, but in the paper's rule only on what the living executor has signed."),
    ("Can an AI act for someone after they die?",
     "Not on its own authority. A power of attorney ends at death, which is exactly when such an agent would start, and the law has no category for it yet. The paper's rule is that the advisor proposes, a living executor the deceased chose signs, and the system executes only what was signed. The keys stay with that person, because a human with standing can be held to account and a model can't."),
    ("Does the GDPR protect a deceased person's data?",
     "No. GDPR Recital 27 says the Regulation does not apply to the personal data of deceased persons and leaves the matter to member states. France lets people leave directives for their data after death (article 85 of the Loi Informatique et Libertés). Croatia has no specific rules, according to its data protection agency AZOP. The same material can be protected in one country and unregulated in the next."),
    ("What can I do now to prepare my digital legacy?",
     "Write a data directive separate from your will and name a corpus executor, with a liability cap, costs and insurance paid by the estate, and an alternate. Curate the material instead of dumping everything. Say which tier you allow, name a kill switch and what trips it, and write down what you would never say or endorse. Label every output as synthetic, and get consent before other people's messages go in."),
    ("Who owns a simulated version of a person?",
     "The paper sets two views against each other: identity as property your heirs inherit, and the simulation as the continuation of a person with interests of its own. Its preference is inalienable but licensable: the family can license you, but can't sell you or pledge you as collateral."),
]


def main():
    md = open(SITE["paper"], encoding="utf-8").read()
    title = re.search(r"^# (.+)$", md, re.M).group(1).strip()
    # front matter lines under the title (subtitle, author, status) are shown in the hero instead
    body_md = re.sub(r"^# .+?\n(?:.*\n){0,4}?(?=\n## )", "", md, count=1, flags=re.M)
    body_md = re.sub(r"^Changelog .*\n\n?", "", body_md, flags=re.M)
    body_md = body_md.replace("[author name: decision open]", "").replace("Licence: [CC BY 4.0 proposed: decision open]", "")
    body, toc = md_to_html(body_md)
    thesis = re.search(r"## Thesis\n+(.+?)\n", md).group(1)
    desc = ("A position paper on AI and digital legacy: four tiers of digital afterlife, who profits, the EU legal gaps "
            "and a practical checklist. Its principle: AI advises and proposes; a living human stays the final authority.")
    words = len(re.findall(r"\w+", body_md))
    mins = max(1, round(words / 230))
    author = SITE["author"]
    ld = {
        "@context": "https://schema.org", "@type": "ScholarlyArticle",
        "headline": title, "description": desc, "inLanguage": "en",
        "datePublished": SITE["date"], "version": SITE["version"],
        "license": SITE["licence_url"], "url": SITE["url"] + "/",
        "keywords": ["digital legacy", "digital afterlife", "AI", "post-mortem data", "GDPR Recital 27",
                     "EU AI Act Article 50", "human oversight", "grief tech", "data sovereignty"],
        "isAccessibleForFree": True,
        "encoding": {"@type": "MediaObject", "contentUrl": SITE["url"] + "/paper.md", "encodingFormat": "text/markdown"},
    }
    if author:
        ld["author"] = {"@type": "Person", "name": author}
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "url": SITE["url"] + "/#faq",
              "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}
    faq_html = "".join(f"<details><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>" for q, a in FAQ)
    y, m, d = SITE["date"].split("-")
    cit = [("citation_title", title), ("citation_publication_date", f"{y}/{m}/{d}"), ("citation_online_date", f"{y}/{m}/{d}"),
           ("citation_language", "en"), ("citation_abstract_html_url", SITE["url"] + "/"), ("citation_fulltext_html_url", SITE["url"] + "/")]
    if author:
        first, _, last = author.rpartition(" ")
        cit.insert(1, ("citation_author", f"{last}, {first}"))
    cit_meta = "\n".join(f'<meta name="{k}" content="{html.escape(v)}">' for k, v in cit)
    toc = toc + [("faq", "Common questions")]
    tpl = open(os.path.join(HERE, "template.html"), encoding="utf-8").read()
    page = (tpl.replace("{{TITLE}}", html.escape(title))
               .replace("{{CITATION_META}}", cit_meta)
               .replace("{{FAQ}}", faq_html)
               .replace("{{FAQ_JSONLD}}", json.dumps(faq_ld, ensure_ascii=False, indent=1).replace("</", "<\\/"))
               .replace("{{DESC}}", html.escape(desc))
               .replace("{{URL}}", SITE["url"])
               .replace("{{AUTHOR_META}}", f'<meta name="author" content="{html.escape(author)}">' if author else "")
               .replace("{{AUTHOR_LINE}}", f"<span>By {html.escape(author)}</span>" if author else "")
               .replace("{{CITE_AUTHOR}}", f"{html.escape(author)}. " if author else "")
               .replace("{{VERSION}}", SITE["version"])
               .replace("{{DATE}}", datetime.date.fromisoformat(SITE["date"]).strftime("%-d %B %Y"))
               .replace("{{MINS}}", str(mins))
               .replace("{{LICENCE}}", html.escape(SITE["licence"]))
               .replace("{{LICENCE_URL}}", SITE["licence_url"])
               .replace("{{TOC}}", "".join(f'<a href="#{s}">{html.escape(re.sub(r"^Part [IVX]+ — ", "", t))}</a>' for s, t in toc))
               .replace("{{JSONLD}}", json.dumps(ld, ensure_ascii=False, indent=1).replace("</", "<\\/"))
               .replace("{{BODY}}", body))
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(page)
    by = f"By {author}. " if author else ""
    cite = (f"Cite as: {author + ', ' if author else ''}{title}. Position paper, version {SITE['version']}, {SITE['date']}. {SITE['url']}/\n"
            f"Licence: {SITE['licence']} ({SITE['licence_url']}). You may share and adapt this text, including commercially, if you credit the author and link to the source.\n\n")
    open(os.path.join(OUT, "paper.md"), "w", encoding="utf-8").write(f"# {title}\n\n{by}Version {SITE['version']}, {SITE['date']}.\n\n" + cite + body_md.strip() + "\n")
    shutil.copy(os.path.join(HERE, "favicon.svg"), OUT)
    # AI and search discovery files
    sections = "\n".join(f"- [{t}]({SITE['url']}/#{s})" for s, t in toc)
    open(os.path.join(OUT, "llms.txt"), "w").write(
         f"# {title}\n\n> {desc}\n\n" + (f"Author: {author}.\n\n" if author else "") + cite + f"A position paper with a practical checklist on AI and digital legacy: four tiers of digital afterlife "
        f"(Memorial, Synthetic, Advisor, Agent), the economics, the EU legal gaps (GDPR Recital 27, AI Act Article 50), "
        f"and what to do now. Core principle: AI advises, organises and proposes; a living human stays the final authority.\n\n"
        f"## Paper\n\n- [Full text, Markdown]({SITE['url']}/paper.md): the complete paper, version {SITE['version']}\n"
        f"- [Web version]({SITE['url']}/): the same text as a web page\n\n## Sections\n\n{sections}\n\n"
        f"## Companion\n\n- [SAR: nothing an AI writes goes live without your yes]({SITE['url']}/sar/): {SAR_DESC}\n" +
        "\n## Common questions\n\n" + "".join(f"### {q}\n\n{a}\n\n" for q, a in FAQ))
    bots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User",
            "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "CCBot", "Bingbot", "Googlebot"]
    open(os.path.join(OUT, "robots.txt"), "w").write(
        "# Everyone, including AI crawlers, may read and cite this paper.\n" +
        "".join(f"User-agent: {b}\nAllow: /\n\n" for b in bots) + "User-agent: *\nAllow: /\n\n" + f"Sitemap: {SITE['url']}/sitemap.xml\n")
    open(os.path.join(OUT, "sitemap.xml"), "w").write(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        "".join(f"  <url><loc>{SITE['url']}{p}</loc><lastmod>{SITE['date']}</lastmod></url>\n" for p in ["/", "/sar/", "/paper.md", "/llms.txt"]) +
        "</urlset>\n")
    build_sar(tpl)
    print(f"built {OUT}: {words} words, {len(toc)} sections, {mins} min read; plus /sar/")


SAR_DESC = ("How SAR (Sovereign Acceptance Runtime) works, for general readers: an AI agent's changes wait in a vault "
            "until a named person approves that exact change, with a receipt anyone can check. And what it could mean for digital legacy.")


def build_sar(tpl):
    """The SAR companion page: public/sar/index.html, with its figures in public/sar/fig/."""
    author = SITE["author"]
    css = re.search(r"<style>\n(.*?)</style>", tpl, re.S).group(1)
    ld = {
        "@context": "https://schema.org", "@type": "Article",
        "headline": "SAR: nothing an AI writes goes live without your yes", "description": SAR_DESC, "inLanguage": "en",
        "datePublished": SITE["date"], "license": SITE["licence_url"], "url": SITE["url"] + "/sar/",
        "isPartOf": {"@type": "WebSite", "url": SITE["url"] + "/"},
        "citation": [{"@type": "ScholarlyArticle", "name": "Sovereign Acceptance Runtime: Verifiable Human Ratification and Evidentiary Audit Trails for Autonomous AI Agents under the EU AI Act",
                      "url": "https://doi.org/10.5281/zenodo.23280006"},
                     {"@type": "SoftwareSourceCode", "name": "sar-cose", "url": "https://doi.org/10.5281/zenodo.23341360"}],
        "keywords": ["SAR", "Sovereign Acceptance Runtime", "human approval", "AI agents", "transparency log", "digital legacy"],
        "isAccessibleForFree": True,
    }
    if author:
        ld["author"] = {"@type": "Person", "name": author}
    page = (open(os.path.join(HERE, "sar-template.html"), encoding="utf-8").read()
            .replace("{{CSS}}", css)
            .replace("{{DESC}}", html.escape(SAR_DESC))
            .replace("{{URL}}", SITE["url"])
            .replace("{{AUTHOR_META}}", f'<meta name="author" content="{html.escape(author)}">' if author else "")
            .replace("{{AUTHOR_LINE}}", f"<span>By {html.escape(author)}</span>" if author else "")
            .replace("{{CITE_AUTHOR}}", f"{html.escape(author)}. " if author else "")
            .replace("{{DATE}}", datetime.date.fromisoformat(SITE["date"]).strftime("%-d %B %Y"))
            .replace("{{LICENCE}}", html.escape(SITE["licence"]))
            .replace("{{LICENCE_URL}}", SITE["licence_url"])
            .replace("{{JSONLD}}", json.dumps(ld, ensure_ascii=False, indent=1).replace("</", "<\\/")))
    if "{{" in page:
        raise SystemExit("sar page: unfilled placeholder")
    out = os.path.join(OUT, "sar")
    os.makedirs(os.path.join(out, "fig"), exist_ok=True)
    open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(page)
    figs = os.path.join(HERE, "figures")
    shutil.copy(os.path.join(figs, "sar-gate", "sar-vault.html"), os.path.join(out, "fig", "sar-vault.html"))
    shutil.copy(os.path.join(figs, "approval-card.html"), os.path.join(out, "fig", "approval-card.html"))
    flow = open(os.path.join(figs, "sar-flow", "sar-flow.html"), encoding="utf-8").read()
    flow = flow.replace('<html lang="en" data-theme="dark"', '<html lang="en" data-theme="light"', 1)  # light, like the site
    open(os.path.join(out, "fig", "sar-flow.html"), "w", encoding="utf-8").write(flow)


if __name__ == "__main__":
    main()
