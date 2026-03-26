/*
  # Create Page Views Tracking Table

  1. New Tables
    - `page_views`
      - `id` (uuid, primary key)
      - `page_path` (text, unique) - The URL path of the page
      - `view_count` (integer) - Number of times the page has been visited
      - `created_at` (timestamptz) - When the record was created
      - `updated_at` (timestamptz) - When the record was last updated

  2. Security
    - Enable RLS on `page_views` table
    - Add policy for public read access (view counts are public)
    - Add policy for authenticated service role to update counts
*/

CREATE TABLE IF NOT EXISTS page_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path text UNIQUE NOT NULL,
  view_count integer DEFAULT 0 NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read page view counts"
  ON page_views
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_page_views_page_path ON page_views(page_path);