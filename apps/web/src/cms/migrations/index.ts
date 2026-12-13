import * as migration_20261212_084100_initial from './20261212_084100_initial';
import * as migration_20261212_152350_page_illustrations_and_reading from './20261212_152350_page_illustrations_and_reading';
import * as migration_20261213_124350_disable_user_versions from './20261213_124350_disable_user_versions';

export const migrations = [
  {
    up: migration_20261212_084100_initial.up,
    down: migration_20261212_084100_initial.down,
    name: '20261212_084100_initial',
  },
  {
    up: migration_20261212_152350_page_illustrations_and_reading.up,
    down: migration_20261212_152350_page_illustrations_and_reading.down,
    name: '20261212_152350_page_illustrations_and_reading',
  },
  {
    up: migration_20261213_124350_disable_user_versions.up,
    down: migration_20261213_124350_disable_user_versions.down,
    name: '20261213_124350_disable_user_versions'
  },
];
