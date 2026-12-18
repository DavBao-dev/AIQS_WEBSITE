ALTER TABLE members ADD COLUMN google_uid TEXT;
--> statement-breakpoint
CREATE UNIQUE INDEX members_google_uid ON members(google_uid);
