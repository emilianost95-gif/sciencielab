import { lab01 } from './lab01';
import { lab02 } from './lab02';
import { lab03 } from './lab03';
import { lab04 } from './lab04';
import { lab05 } from './lab05';
import type { Lab } from './types';

export const LABS: Lab[] = [lab01, lab02, lab03, lab04, lab05];

export const getLab = (id: string | undefined) => LABS.find((l) => l.id === id);
