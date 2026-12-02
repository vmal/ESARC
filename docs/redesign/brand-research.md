# Brand research for ESARC

Reviewed 2026-11-02. Ideas only; no assets or copy are reused.

Method note: the fetch tool returned page copy and structure, not rendered
CSS. Colour, type and motion points below marked (inferred) are reasoned from
copy, structure and known public facts, not measured. Verify on the live sites
before treating them as fact.

## Studios

| Studio                       | Source                           | What stands out                                                                                                                                           |
| ---------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| basement.studio              | https://basement.studio          | Irreverent, confident hero line; services grouped by category; co-designed the Geist typeface (stated on site). Motion and 3D are the product (inferred). |
| Evil Martians                | https://evilmartians.com         | Short declarative lines, partnership language ("your repo, your Slack"), proof points in numbers, three-part "how we work".                               |
| Anduril                      | https://www.anduril.com          | Serious, mission tone. Dark steel palette with one restrained accent (inferred).                                                                          |
| Boston Dynamics              | https://bostondynamics.com       | Robot photography is the colour: dark scenes, one yellow product. Plain-spoken, safety-led copy.                                                          |
| Figure                       | https://www.figure.ai            | Sparse stacked sections: headline, one line, one link. Calm, video-led.                                                                                   |
| Linear                       | https://linear.app               | Documentation feel: figure labels ("Fig 0.1"), mono issue IDs, status chips. Craft through restraint.                                                     |
| Vercel                       | https://vercel.com               | Black/white base with one accent for CTAs; copy-ready command block; paired primary/secondary CTA.                                                        |
| thoughtbot                   | https://thoughtbot.com           | Friendly illustration and robot motif, plain outcome language aimed at regulated industries.                                                              |
| Tribe AI, Rare Days, Metalab | see docs/redesign/inspiration.md | Outcome-led hero; type as the main visual; minimal hero copy.                                                                                             |

## Takeaways

1. The memorable studios pair one loud move with strict restraint: a single
   accent, big type, almost no imagery. Generic comes from using blue as one of
   several equal colours.
2. Hardware brands borrow colour from the product (yellow robot, dark scene).
   ESARC has no product photography, so colour plus drawing-sheet markup has
   to carry that role.
3. Technical credibility is shown with documentation devices: figure labels,
   IDs, ruled tables, mono or condensed labels. ESARC's title-block and
   redline motifs are in this lane and ahead of most.
4. Voice is short, declarative and specific; wit sits in small places.

## Contrast checks (WCAG 2.x, scripted)

Computed by `contrast()` in src/app/brand/directions.ts and shown live on /brand.

| Pair                   | Signal     | Phosphor | Warm cobalt | Redline |
| ---------------------- | ---------- | -------- | ----------- | ------- |
| Ink on bg              | 14.87      | 16.89    | 14.87       | 16.94   |
| Muted on bg            | 7.03       | 8.18     | 7.03        | 7.58    |
| Button text on accent  | 5.38       | 14.61    | 6.70        | 5.75    |
| Accent as text on bg   | 2.76 fails | 14.61    | 5.94        | 5.16    |
| Accent 2 as text on bg | 2.74 fails | 3.98     | 2.48 fails  | 16.94   |

Consequence: Signal orange and Cobalt's coral are fills and rules only, never
text on bone. Lime is only used on the dark Phosphor ground.
