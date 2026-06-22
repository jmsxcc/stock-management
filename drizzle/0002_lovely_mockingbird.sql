CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" varchar(100) NOT NULL,
	"password" varchar(255) NOT NULL,
	"buyer_id" varchar(5) NOT NULL,
	CONSTRAINT "users_username_unique" UNIQUE("username")
);
