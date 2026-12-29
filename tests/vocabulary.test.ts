import {readFileSync} from 'node:fs';
import {Parser, Store} from 'n3';
import * as motion from '../src/ontologies/motion';

const NS = 'https://linked.cm/ont/motion/';
const FORMER = 'https://vocab.linked.cm/motion#';
const DCTERMS = 'http://purl.org/dc/terms/';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const RDFS = 'http://www.w3.org/2000/01/rdf-schema#';

const turtle = readFileSync(new URL('../src/data/motion.ttl', import.meta.url), 'utf8');
const store = new Store(new Parser().parse(turtle));

describe('the motion ontology', () => {
  it('defines every class and property under https://linked.cm/ont/motion/ with a label, plain definition, and dcterms:replaces', () => {
    const terms = [
      ...store.getSubjects(RDF + 'type', RDFS + 'Class', null),
      ...store.getSubjects(RDF + 'type', RDF + 'Property', null),
    ].map((t) => t.value);
    expect(terms.length).toBe(136);
    for (const iri of terms) {
      expect(iri.startsWith(NS), iri).toBe(true);
      const local = iri.slice(NS.length);
      expect(store.getObjects(iri, RDFS + 'label', null).length, iri).toBeGreaterThanOrEqual(1);
      expect(store.getObjects(iri, RDFS + 'comment', null).length, iri).toBeGreaterThanOrEqual(1);
      expect(store.getObjects(iri, DCTERMS + 'replaces', null).map((o) => o.value), iri).toEqual([FORMER + local]);
      expect((motion as Record<string, {id: string}>)[local]?.id, local).toBe(iri);
    }
  });

  it('contains no legacy app namespace or motion:formerIri term', () => {
    expect(turtle).not.toContain('formerIri');
    expect(turtle).not.toContain('legacy:');
    expect(turtle).not.toContain('formerdecl:');
  });
});
