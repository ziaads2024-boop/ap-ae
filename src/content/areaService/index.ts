import type { AreaServiceNote } from './types';
import { notesA } from './notes-a';
import { notesB } from './notes-b';
import { notesC } from './notes-c';
import { notesD } from './notes-d';

export type { AreaServiceNote } from './types';

const all: AreaServiceNote[] = [...notesA, ...notesB, ...notesC, ...notesD];
const byKey = new Map(all.map((n) => [`${n.area}/${n.service}`, n]));

export const areaServiceNote = (area: string, service: string): AreaServiceNote | undefined => byKey.get(`${area}/${service}`);
export const areaServiceNotes = all;
