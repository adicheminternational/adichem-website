export type PostStatus = "draft" | "published" | "scheduled" | "archived";

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

type TableDef<Row, Insert = Row, Update = Partial<Row>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      cms_admins: TableDef<
        { user_id: string; created_at: string },
        { user_id: string; created_at?: string }
      >;
      blog_categories: TableDef<
        {
          id: string;
          slug: string;
          name_id: string;
          name_en: string;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          slug: string;
          name_id: string;
          name_en: string;
          created_at?: string;
          updated_at?: string;
        }
      >;
      blog_tags: TableDef<
        {
          id: string;
          slug: string;
          name_id: string;
          name_en: string;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          slug: string;
          name_id: string;
          name_en: string;
          created_at?: string;
          updated_at?: string;
        }
      >;
      posts: TableDef<
        {
          id: string;
          slug: string;
          title: string;
          excerpt: string;
          status: PostStatus;
          featured: boolean;
          cover_image_path: string | null;
          cover_image_url: string | null;
          body_json: Json;
          body_html: string;
          read_time_minutes: number;
          category_id: string | null;
          published_at: string | null;
          scheduled_at: string | null;
          created_at: string;
          updated_at: string;
          created_by: string | null;
          updated_by: string | null;
        },
        {
          id?: string;
          slug: string;
          title?: string;
          excerpt?: string;
          status?: PostStatus;
          featured?: boolean;
          cover_image_path?: string | null;
          cover_image_url?: string | null;
          body_json?: Json;
          body_html?: string;
          read_time_minutes?: number;
          category_id?: string | null;
          published_at?: string | null;
          scheduled_at?: string | null;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
          updated_by?: string | null;
        }
      >;
      post_tags: TableDef<
        { post_id: string; tag_id: string },
        { post_id: string; tag_id: string }
      >;
      home_floating_whatsapp_settings: TableDef<
        {
          web_id: string;
          is_enabled: boolean;
          phone_digits: string | null;
          prefill_message: string;
          updated_at: string;
        },
        {
          web_id: string;
          is_enabled?: boolean;
          phone_digits?: string | null;
          prefill_message?: string;
          updated_at?: string;
        }
      >;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type PostRow = Database["public"]["Tables"]["posts"]["Row"];
export type CategoryRow = Database["public"]["Tables"]["blog_categories"]["Row"];
export type TagRow = Database["public"]["Tables"]["blog_tags"]["Row"];
