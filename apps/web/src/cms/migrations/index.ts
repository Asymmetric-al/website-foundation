import * as migration_20261212_084100_initial from './20261212_084100_initial';
import * as migration_20261212_152350_page_illustrations_and_reading from './20261212_152350_page_illustrations_and_reading';

export const migrations = [
  {
    up: migration_20261212_084100_initial.up,
    down: migration_20261212_084100_initial.down,
    name: '20261212_084100_initial',
  },
  {
    up: migration_20261212_152350_page_illustrations_and_reading.up,
    down: migration_20261212_152350_page_illustrations_and_reading.down,
    name: '20261212_152350_page_illustrations_and_reading'
  },
];
