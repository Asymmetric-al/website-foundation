import * as migration_20261212_084100_initial from './20261212_084100_initial';

export const migrations = [
  {
    up: migration_20261212_084100_initial.up,
    down: migration_20261212_084100_initial.down,
    name: '20261212_084100_initial'
  },
];
