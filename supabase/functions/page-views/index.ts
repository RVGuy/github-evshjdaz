import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  try {
    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: 200,
        headers: corsHeaders,
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    if (req.method === "POST") {
      const { page_path } = await req.json();

      if (!page_path) {
        return new Response(
          JSON.stringify({ error: "page_path is required" }),
          {
            status: 400,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      const { data: existing } = await supabase
        .from("page_views")
        .select("id, view_count")
        .eq("page_path", page_path)
        .maybeSingle();

      let newCount: number;

      if (existing) {
        newCount = existing.view_count + 1;
        await supabase
          .from("page_views")
          .update({ view_count: newCount, updated_at: new Date().toISOString() })
          .eq("id", existing.id);
      } else {
        newCount = 1;
        await supabase
          .from("page_views")
          .insert({ page_path, view_count: 1 });
      }

      return new Response(
        JSON.stringify({ view_count: newCount }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    if (req.method === "GET") {
      const url = new URL(req.url);
      const pagePath = url.searchParams.get("page_path");

      if (!pagePath) {
        return new Response(
          JSON.stringify({ error: "page_path query param is required" }),
          {
            status: 400,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      const { data } = await supabase
        .from("page_views")
        .select("view_count")
        .eq("page_path", pagePath)
        .maybeSingle();

      return new Response(
        JSON.stringify({ view_count: data?.view_count ?? 0 }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
