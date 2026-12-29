import {readFileSync} from 'node:fs';
import {MOTION_ONTOLOGY_TTL} from '../src/turtle';

describe('src/turtle.ts', () => {
  it('matches src/data/motion.ttl byte-for-byte', () => {
    const disk = readFileSync(new URL('../src/data/motion.ttl', import.meta.url), 'utf8');
    expect(MOTION_ONTOLOGY_TTL).toBe(disk);
  });
});
