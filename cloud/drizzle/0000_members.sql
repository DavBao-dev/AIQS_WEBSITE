CREATE TABLE members (
 email TEXT PRIMARY KEY,
 uid TEXT UNIQUE,
 role TEXT NOT NULL CHECK(role IN ('admin','member'))
);
