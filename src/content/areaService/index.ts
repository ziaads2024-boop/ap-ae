import type { AreaServiceNote } from './types';
import { notesA } from './notes-a';
import { notesB } from './notes-b';
import { notesC } from './notes-c';
import { notesD } from './notes-d';
import { notesE } from './notes-e';

export type { AreaServiceNote } from './types';

const all: AreaServiceNote[] = [...notesA, ...notesB, ...notesC, ...notesD, ...notesE];
const byKey = new Map(all.map((n) => [`${n.area}/${n.service}`, n]));

export const areaServiceNote = (area: string, service: string): AreaServiceNote | undefined => byKey.get(`${area}/${service}`);
export const areaServiceNotes = all;
