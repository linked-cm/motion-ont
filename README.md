# @linked.cm/motion-ont

The vocabulary of motion for Linked apps (`https://linked.cm/ont/motion/`, prefix `motion:`).

One ontology, no shapes, no runtime. It defines the classes and properties for authored motion records (timelines, tracks, keyframes, segments, stagger sets, trigger details), closed record lists, the CSS-first rung ladder, capabilities, runtimes, runtime settings, and motion sites.

Earlier Linked IRIs (`https://vocab.linked.cm/motion#<term>`) are linked directly with standard `dcterms:replaces`. Shapes, declared lists, readers, the Web Animations runtime, and adapters live in `@linked.cm/motion`.

The vocabulary names no app, no person, and no internal tool or store.

## Develop

```sh
npm install
npx linked generate-ontology   # after changing src/data/motion.ttl
npm run generate:turtle        # writes src/turtle.ts
npm run build
npm test
npm run check:pack && npm run check:boundaries
```
