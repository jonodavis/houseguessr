CREATE TABLE `house_images` (
	`id` integer PRIMARY KEY NOT NULL,
	`house_id` integer NOT NULL,
	`image_url` text NOT NULL,
	`image_order` integer DEFAULT 0 NOT NULL,
	`alt_text` text,
	FOREIGN KEY (`house_id`) REFERENCES `houses`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `houses` (
	`id` integer PRIMARY KEY NOT NULL,
	`address` text NOT NULL,
	`suburb` text NOT NULL,
	`city` text NOT NULL,
	`region` text NOT NULL,
	`price` integer NOT NULL,
	`bedrooms` integer,
	`bathrooms` integer,
	`land_size` integer,
	`floor_area` integer,
	`property_type` text NOT NULL,
	`year_built` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
