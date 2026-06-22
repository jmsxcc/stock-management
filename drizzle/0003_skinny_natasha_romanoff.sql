ALTER TABLE "products" ADD COLUMN "buyer_id" text;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "role" text DEFAULT 'user';