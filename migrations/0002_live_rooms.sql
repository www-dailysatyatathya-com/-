CREATE TABLE IF NOT EXISTS live_rooms (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  room_name TEXT NOT NULL UNIQUE,
  invite_code TEXT NOT NULL UNIQUE,
  host_name TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('active', 'ended', 'expired')),
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS live_rooms_status_expires_at_idx
  ON live_rooms(status, expires_at);
