import * as migration_20251110_223933_migration from "./20251110_223933_migration";

export const migrations = [
  {
    up: migration_20251110_223933_migration.up,
    down: migration_20251110_223933_migration.down,
    name: "20251110_223933_migration",
  },
];
