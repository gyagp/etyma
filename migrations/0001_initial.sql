CREATE TABLE etymology_families (
  slug TEXT PRIMARY KEY,
  query_word TEXT NOT NULL,
  family_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE etymology_word_lookup (
  word TEXT PRIMARY KEY,
  slug TEXT NOT NULL REFERENCES etymology_families(slug) ON DELETE CASCADE,
  updated_at INTEGER NOT NULL
);

CREATE TABLE etymology_art (
  id TEXT PRIMARY KEY,
  family_slug TEXT NOT NULL,
  word TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  image BLOB NOT NULL,
  prompt TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  UNIQUE(family_slug, word)
);

CREATE TABLE limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  expires INTEGER NOT NULL
);

CREATE INDEX etymology_families_recent ON etymology_families(updated_at DESC);
CREATE INDEX etymology_word_lookup_slug ON etymology_word_lookup(slug);
CREATE INDEX etymology_art_family ON etymology_art(family_slug, word);
CREATE INDEX limits_expires ON limits(expires);
