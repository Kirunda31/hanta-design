export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

type TimestampFields = { created_at: string; updated_at: string }

export type ProjectRow = TimestampFields & {
  id: string
  title: string
  slug: string
  category: string
  location: string
  year: number | null
  size: string | null
  status: 'completed' | 'ongoing'
  summary: string
  description: string | null
  challenge: string | null
  solution: string | null
  cover_image_url: string | null
  is_published: boolean
  is_featured: boolean
  sort_order: number
}

type TableDefinition<Row, Insert, Update, Relationships = []> = {
  Row: Row
  Insert: Insert
  Update: Update
  Relationships: Relationships
}

export type Database = {
  public: {
    Tables: {
      profiles: TableDefinition<TimestampFields & { id: string; full_name: string | null; role: 'admin' | 'staff' }, { id: string; full_name?: string | null; role?: 'admin' | 'staff' }, { id?: string; full_name?: string | null; role?: 'admin' | 'staff' }>
      projects: TableDefinition<ProjectRow, Omit<ProjectRow, keyof TimestampFields | 'id'> & { id?: string; created_at?: string; updated_at?: string }, Partial<ProjectRow>>
      project_images: TableDefinition<TimestampFields & { id: string; project_id: string; image_url: string; caption: string | null; sort_order: number }, { id?: string; project_id: string; image_url: string; caption?: string | null; sort_order?: number; created_at?: string; updated_at?: string }, Partial<TimestampFields & { id: string; project_id: string; image_url: string; caption: string | null; sort_order: number }>, [{ foreignKeyName: 'project_images_project_id_fkey'; columns: ['project_id']; isOneToOne: false; referencedRelation: 'projects'; referencedColumns: ['id'] }]>
      services: TableDefinition<TimestampFields & { id: string; title: string; slug: string; description: string; icon: string | null; image_url: string | null; sort_order: number; is_published: boolean }, { id?: string; title: string; slug: string; description: string; icon?: string | null; image_url?: string | null; sort_order?: number; is_published?: boolean; created_at?: string; updated_at?: string }, Record<string, unknown>>
      testimonials: TableDefinition<TimestampFields & { id: string; client_name: string; role: string | null; message: string; is_published: boolean }, { id?: string; client_name: string; role?: string | null; message: string; is_published?: boolean; created_at?: string; updated_at?: string }, Record<string, unknown>>
      team_members: TableDefinition<TimestampFields & { id: string; name: string; role: string; photo_url: string | null; bio: string | null; sort_order: number; is_published: boolean }, { id?: string; name: string; role: string; photo_url?: string | null; bio?: string | null; sort_order?: number; is_published?: boolean; created_at?: string; updated_at?: string }, Record<string, unknown>>
      enquiries: TableDefinition<TimestampFields & { id: string; full_name: string; phone: string; email: string; service: string; location: string | null; budget_range: string | null; message: string; file_url: string | null; status: 'new' | 'contacted' | 'quote_sent' | 'won' | 'lost'; internal_notes: string | null }, { id?: string; full_name: string; phone: string; email: string; service: string; location?: string | null; budget_range?: string | null; message: string; file_url?: string | null; status?: 'new' | 'contacted' | 'quote_sent' | 'won' | 'lost'; internal_notes?: string | null; created_at?: string; updated_at?: string }, Record<string, unknown>>
      site_settings: TableDefinition<TimestampFields & { key: string; value: Json; is_public: boolean }, { key: string; value?: Json; is_public?: boolean; created_at?: string; updated_at?: string }, Record<string, unknown>>
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: {
      profile_role: 'admin' | 'staff'
      project_status: 'completed' | 'ongoing'
      enquiry_status: 'new' | 'contacted' | 'quote_sent' | 'won' | 'lost'
    }
    CompositeTypes: Record<string, never>
  }
}
