# AI, the Future, and Digital Legacy
Position paper with a practical checklist, v1.1
Author: Alen Mikulić
Status: published 7 Dec 2026 at https://ai-digital-legacy.pages.dev/. It has not had an outside review yet, so comments and corrections are welcome.

## What this is
This is a position paper. It separates what's happening from what should happen, marks its opinions as opinions, and ends in a checklist you can execute. It argues for one arrangement over the others, so it isn't neutral, and it flags the places where it takes a side.

Changelog v1.0 → v1.1: separated Tier 2.5 from Tier 3 by consequence and stated the two axes (II); gave the executor a liability backstop and a named alternate (VI.1); added the executor's conflict of interest (V); added France as the second pole of the patchwork and quoted AZOP directly (IV); added the Article 50(2) transition date (IV); linked the SAR companion page (III); British spelling throughout.

Changelog v0.2 → v1.0: stated the paper's core principle once, in the thesis; corrected the Slovakia claim to what the sources support; checked Croatia's rules on the data of deceased persons; dated Article 50 (in force since 2 August 2026); marked the model-churn figure as an estimate; restored the provenance point in Part IV; added sources.

Changelog v0.1 → v0.2: added sovereign economic model (III); added Tier 2.5 and the human-checkpoint rule (II); added third-party disclosure (VI.7) and corpus consent (VI.8); sourced the legal claims; fixed tier direction, pronoun, and typo; reframed the thesis.

## Thesis
Within a decade, "digital legacy" stops meaning a folder of photos your family can't open and starts meaning a running process that answers for you. (That is a forecast, not a projection; the curve is extrapolation.) Whether it happens is the less interesting question. The open ones are who controls it, who profits from it, and whether a simulated you is a comfort or a cage.

Most writing on this topic is vendor brochure or hand-wringing. This paper takes positions and then hands you the paperwork.

Its core principle, used throughout: **AI advises, organises and proposes; a living human stays the final authority.** Every recommendation below comes from asking how that principle survives the death of the person it served.

## Part I — What the term means now, and why it's about to break
Today, digital legacy is an estate-planning problem: passwords, photo libraries, crypto keys, domain names, social accounts that keep posting birthday reminders to dead people. It's clerical, and a password manager and a lawyer can solve it.

That frame predates AI, and it's already obsolete. Three things changed, and each has a date:

- Voice and face are cheap to clone. In September 2023, two days before the Slovak parliamentary election, a fake audio clip of a party leader apparently discussing vote-rigging circulated widely during the pre-election silence period, when candidates could not publicly answer it (CNN, 1 Feb 2024). How much it changed the result is unknown, and researchers warn against crediting the outcome to the deepfake alone (Harvard Kennedy School Misinformation Review, 2024). What the case does show is that a convincing fake of a real voice was cheap enough to deploy at a national election, and timed so it could not be answered.
- Behavioural exhaust is enormous. Messages, search history, calendar, purchase record and location trail add up to a richer identity corpus than any memoir ever written.
- Agents act. An LLM in 2026 can send email, book travel, negotiate a refund, file a form. And they already fool institutions: in February 2024 a Hong Kong finance worker wired HK$200m (~US$25m) across fifteen transactions after a video call in which every other participant was synthetic, including the "CFO" (CNN, 4 Feb 2024; Guardian, 17 May 2024).

So the subject here is continuity rather than archiving: the technical, legal, and emotional project of keeping a version of a person running after the person stops.

## Part II — Four tiers of digital afterlife
Keep these apart. They get conflated, and their risk profiles diverge sharply. The tiers climb on two axes. From Tier 1 to Tier 2 the climb is fidelity: how convincingly the thing sounds like the person. From Tier 2.5 to Tier 3 it is consequence: from advice a family can ignore to binding action on accounts, money and institutions. The human checkpoint holds across both upper tiers; it is what they share, and consequence is what separates them.

**Tier 1: The Memorial.** Static or lightly interactive, such as a page, a curated archive, or a voice that reads a letter. Cheap, low fidelity, low risk. Most consumer products sit here, and so does most of the good taste. A Tier 1 artefact doesn't pretend to be alive, so it can't disappoint you.

**Tier 2: The Synthetic.** A model trained or retrieved on the person's corpus, talking in their register, recalling shared events. It is the grief-tech sweet spot and also the uncanny valley: convincing enough to move you, wrong enough to madden you. It will misremember the dog's name and get the joke backwards.

**Tier 2.5: The Advisor.** It holds full context, drafts letters, sorts accounts and proposes decisions. Its output is advice, and a named living human approves every act before it lands. That human is the corpus executor, designated in the directive (VI.1). This is where the paper's core principle (see the Thesis) survives the death of the principal. Authority passes to a person the deceased chose, and the model never holds it.

**Tier 3: The Agent.** As vendors pitch it, a synthetic with authority. It holds keys, signs documents, pays bills, speaks to institutions, and decides in the deceased's posthumous interest. A trustee with a personality.

The rule: Tier 3 only through a human checkpoint. What changes from 2.5 is what the signed act does: it moves money, binds the estate, or speaks to an institution in the deceased's name. The advisor proposes, the living executor signs, and the system executes only what was signed. The keys stay with that person; the model never gets authority of its own, and no autonomous process holds the dead man's keys. That's a weaker product pitch and a far stronger legal position, because a human with standing can be sued and a model can't.

The usual mistake is jumping to Tier 3 because it sounds impressive, when Tier 3 is where the legal and economic problems live. Start at Tier 1 and earn your way up.

## Part III — The economics, stated plainly
Someone will monetise this, and the way they charge will shape the product. There are four candidate models, three of them already in embryo:

- Subscription-per-ghost. The family pays monthly to keep you running. The margins are attractive and the incentive is brutal: the dead become churn risk, and the moment the subscription lapses, Grandma goes dark. Grief becomes a recurring charge, with retention tactics borrowed from gyms.
- Prepaid endowment. You fund your own afterlife, with a corpus that pays for compute in perpetuity. It's cleaner, but "in perpetuity" is a lie in a field where the model architectures underneath you churn on the order of a year or two (the author's estimate from release cadence, not a measured figure). What does perpetuity mean when the model that encoded you is deprecated?
- Platform-owned, ad-supported. Free to the family, and your mother's simulated voice reads a mattress ad before answering. It is the most likely to reach mass adoption and the most likely to be tacky.
- Self-hosted / sovereign. The corpus, the behaviour spec, and the negative space are owned locally, in an open format, and any model can run them.

The fourth needs more room, because it answers the objection the second model can't.

Sovereignty is the only honest answer to "in perpetuity is a lie." Models get swapped (that's the whole point), so the durable artefact is the corpus plus the spec: what you said, how you talked, what you'd never endorse. The fidelity contract is then tested against the spec the way regression tests run against code. Swap the runner, re-run the suite, and see whether the voice survives. If it doesn't, the model was load-bearing, and you've learned that before it mattered. Implementations are early, but the shape exists: a local memory layer as the corpus, provenance attached to every output, and any inference engine behind it, with a gate that lets only signed acts through (this is roughly what AlterEra is designed for; the companion page shows how such a gate works: https://ai-digital-legacy.pages.dev/sar/).

Sovereignty has real costs. The burden lands on the family, there's no support line and no vendor to blame, and corpus rot is real: formats age, storage fails, and a self-hosted ghost dies of neglect more often than of deprecation. It suits people who intend to do the maintenance, and it will disappoint anyone who just wants a product.

Opinion: the honest commercial product is a prepaid endowment with a hard fidelity contract, meaning a defined compute budget, a defined behaviour spec, a defined deprecation path, and an export-to-sovereign escape hatch. Almost nobody will sell it, because subscriptions look better on a spreadsheet.

## Part IV — The legal void
The law isn't ready and isn't close. Existing frameworks assume two states, alive and dead, and a Tier 2.5 or 3 arrangement is neither. Here are the open problems, with jurisdictions named because vagueness is where the hand-waving hides:

- The deceased have thin protection, and it varies by country. GDPR simply doesn't cover them. Recital 27 says, verbatim: "This Regulation does not apply to the personal data of deceased persons," adding that "Member States may provide for rules regarding the processing of personal data of deceased persons" (Recital 27). Some member states legislate: France lets a person leave directives on the storage, erasure and communication of their personal data after death (art. 85, Loi Informatique et Libertés; CNIL, 31 Oct 2025). Croatia, for one, does not. Its data protection agency (AZOP) states that "umrle osobe ne uživaju pravo na zaštitu svojih osobnih podataka" (deceased persons do not enjoy the right to protection of their personal data) and that "Republika Hrvatska nije donijela posebna pravila/propise" for processing them (AZOP, 8 Dec 2022). The result is a patchwork where the same corpus is protected in one capital and unregulated in the next.
- Transparency is arriving, for the living. EU AI Act Article 50 imposes disclosure and machine-readable marking duties on deepfake content, and has applied since 2 August 2026. For certain providers of systems already on the market before that date, the marking duty in Article 50(2) had a transition that ended on 2 December 2026 (Art. 50 text; Commission FAQ; AI Act Service Desk timeline). It's the closest thing to a rule for posthumous likeness, and it wasn't written with the dead in mind.
- Post-mortem personality rights are strong in some jurisdictions and near-nonexistent in others. A synthetic you can be lawful in one country and infringing in the next.
- Capacity and authority. Can an agent sign, and under what instrument? A power of attorney expires at death, which is precisely when the agent is meant to start. The durable-agent problem needs a legal category it doesn't have. The human-checkpoint rule in Part II partially patches this by keeping a person in the signature line.
- Fiduciary duty to a simulation. If the agent is told to act "as the deceased would have wanted," who adjudicates a dispute between the agent and the heirs? No beneficiary has standing to sue on behalf of a model.
- Provenance and other people's consent. The corpus is largely other people's messages too: your texts with a friend are half their biography. A living friend whose words train your ghost has data-protection rights, and the law has no settled answer for how those rights meet an estate's wishes. Part VI.8 gives the practical default.

A terms-of-service update won't solve any of this. Statute will, on a timescale an order of magnitude slower than the products.

## Part V — Who owns the "you"
This is the fault line worth arguing about.

**The property view.** Identity is an asset in your estate. You can license it, sell it, will it, or restrict it, and heirs inherit your likeness the way they inherit your house. It is efficient, alienable, and market-tested.

**The personhood view.** The simulation isn't property. It continues a person with interests of its own, including an interest in being shut down, or in not being made to shill for a crypto exchange.

The property view will win by default because it's easier to draft. It produces a specific horror: your digital self as an asset your creditors can reach. If the estate goes bankrupt, the synthetic you goes under the hammer with the furniture, and a person gets liquidated twice.

The commoner danger is closer to home: the family reaching each other. The executor is usually also an heir, and a ghost's instructions will sometimes favour one child over another, so the person approving is the person who benefits. The directive should say who signs when the executor has a stake, such as the alternate (VI.1) or a neutral professional.

My preference: inalienable but licensable. The family can't sell you, can license you, and can't pledge you as collateral. It's a compromise, and compromises are usually right.

## Part VI — What to actually do now
In descending order of value:

1. Write a data directive, separate from your will. Name a corpus executor specifically, with instructions on retention, deletion, and training permission. Wills get probated slowly, and this has to move in days. The executor is also the human checkpoint in Part II, so name someone who will actually answer the phone. Then equip them. Say what they are liable for, cap it, and have the estate pay their costs and insurance; nobody sensible signs a ghost's wire transfer without a backstop. Name an alternate as well, and say what happens if the executor dies, declines or loses capacity before the ghost is retired. A checkpoint with no successor is a single point of failure, so if no one is left to sign, the kill switch (VI.5) trips.
2. Consolidate the corpus deliberately. A tight, curated set of message exports, voice memos, letters and the good photos outperforms a raw bulk dump, because bulk is mostly noise and noise teaches the model your filler. Pick the material that sounds like you on a good day.
3. Record voice and video with intent. Ten minutes of you saying what you actually think, in your normal register, is worth more than an hour of stiff interview footage.
4. Specify the tier explicitly, and say whether the thing may know it's a simulation. A ghost that thinks it's alive behaves differently from one that doesn't.
5. Name the kill switch and what trips it: corpus drift, model deprecation, cost overrun, family request. An indefinite afterlife with no termination clause is a haunted house.
6. Write the negative space: what you'd never say, do, or endorse. Posthumously, guardrails outperform biography.
7. Disclose to third parties. Every output carries a synthetic label and provenance, so nobody has to guess whether they're talking to a person. That is Article 50 logic applied by choice rather than under compulsion, and it protects the ghost's credibility, because an unlabelled ghost is a liability the first time it's wrong in public.
8. Get consent for other people's material. Your texts with a friend are half their biography. Default to excluding or anonymising third-party messages, and include them only with consent. Retrofitting consent after the corpus is built is expensive and sometimes impossible.

## Part VII — The uncomfortable part
Two objections deserve airtime, because they're the ones that bite.

**Grief doesn't close, and a simulation keeps the wound open.** The consolation is that you can keep talking to someone. The complaint is that it prevents you finishing the mourning. Both are true, and the resolution is a design choice about friction. A ghost that answers instantly and cheerfully every time is a pacifier. A ghost that is sometimes unavailable, gets things wrong and has to be corrected keeps the texture of a real relationship, so the friction is part of the fidelity. Most products will strip it out because friction tests badly.

**Continuity can stall the living.** If Dad's advisor is still in the group chat, still consulted, still drafting, how long before the family defers to a model instead of deciding? The human checkpoint helps here more than it first appears. Because a living person has to approve each act, the family keeps a hand on the wheel by construction. But the checkpoint is only as good as the executor's willingness to overrule the ghost, and the ghost is often more articulate than the heir. The best mitigation is a sunset clause and a deliberate handover moment, a date on which the thing steps back from advising to merely remembering.

## Conclusion
The technology is nearly here and the institutions are nowhere. That combination reliably produces a decade of mess: products before law, extraction before standards, families improvising.

The people who come out of it well will treat this as an authorship problem rather than a storage problem. They will have written the directive, curated the corpus, got the consent, named the checkpoint and the kill switch, and said plainly what they wanted to be after they stopped being.

You either write your digital legacy or let someone else write it for you.

## Sources
- GDPR Recital 27 — https://gdpr-info.eu/recitals/no-27/
- EU AI Act Art. 50 + Commission FAQ — https://artificialintelligenceact.eu/article/50/ · https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act
- Slovakia deepfake audio, Feb 2024 — https://www.cnn.com/2024/02/01/politics/election-deepfake-threats-invs/index.html
- Arup HK$200m deepfake call, Feb/May 2024 — https://www.cnn.com/2024/02/04/asia/deepfake-cfo-scam-hong-kong-intl-hnk
- Slovakia, the limits of the deepfake explanation — https://misinforeview.hks.harvard.edu/article/beyond-the-deepfake-hype-ai-democracy-and-the-slovak-case/
- Croatia, deceased persons' data (AZOP, 8 Dec 2022) — https://azop.hr/objava-osobnih-podataka-umrlih-osoba/
- France, post-mortem directives, art. 85 LIL (CNIL, 31 Oct 2025) — https://www.cnil.fr/fr/mort-numerique-ou-eternite-virtuelle-que-deviennent-vos-donnees-apres-la-mort-0
- AI Act implementation timeline, Art. 50(2) transition to 2 Dec 2026 (AI Act Service Desk) — https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act
- Croatia, GDPR implementation (White & Case) — https://www.whitecase.com/insight-our-thinking/gdpr-guide-national-implementation-croatia
- Article 50 in force since 2 August 2026 (Goodwin) — https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force

Licence: CC BY 4.0 (Creative Commons Attribution 4.0 International), https://creativecommons.org/licenses/by/4.0/. You may share and adapt this paper, including commercially, if you credit the author.
