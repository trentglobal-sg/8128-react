// very common for files that have atoms to be named xxxStore
import { atom } from 'jotai';

// the `atom` function creates a new atom
// the first parameter is the default value of the atom
// it returns an atom object
export const countAtom = atom(0);