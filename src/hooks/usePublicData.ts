import { useQuery } from '@tanstack/react-query'
import { requireSupabase } from '../lib/supabase'
import type { Json, ProjectRow } from '../lib/database.types'
import type { Project } from '../lib/content'

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80'

export type ServiceRecord = {
  id: string
  title: string
  slug: string
  description: string
  icon: string | null
  image_url: string | null
  sort_order: number
}

export type TestimonialRecord = { id: string; name: string; role: string; message: string }
export type TeamRecord = { id: string; name: string; role: string; bio: string; image: string }
export type ProjectImageRecord = { id: string; image_url: string; caption: string | null; sort_order: number }
export type ProjectDetailRecord = ProjectRow & { images: ProjectImageRecord[] }
export type SiteSettingRecord = Record<string, Record<string, unknown>>

export function mapProject(row: ProjectRow, images: ProjectImageRecord[] = []): Project {
  return {
    title: row.title,
    slug: row.slug,
    category: row.category as Project['category'],
    location: row.location,
    year: row.year ?? new Date(row.created_at).getFullYear(),
    size: row.size ?? 'Details on request',
    status: row.status === 'ongoing' ? 'Ongoing' : 'Completed',
    image: row.cover_image_url || FALLBACK_IMAGE,
    imageAlt: `${row.title} in ${row.location}`,
    summary: row.summary,
    overview: row.description || row.summary,
    challenge: row.challenge || 'Every project begins with a careful review of its site, brief, and constraints.',
    solution: row.solution || 'Our design and construction teams work together to deliver a practical, enduring result.',
    gallery: images.map(image => ({ src: image.image_url, alt: image.caption || row.title, caption: image.caption || row.title })),
  }
}

function asRecord(value: Json): Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value) ? value : {}
}

export function useSiteSettings(keys: string[]) {
  return useQuery({
    queryKey: ['site-settings', ...keys],
    queryFn: async () => {
      const { data, error } = await requireSupabase().from('site_settings').select('key,value').in('key', keys)
      if (error) throw error
      return Object.fromEntries((data ?? []).map(row => [row.key, asRecord(row.value)])) as SiteSettingRecord
    },
    staleTime: 60_000,
  })
}

export function useFeaturedProjects(limit = 3) {
  return useQuery({
    queryKey: ['featured-projects', limit],
    queryFn: async () => {
      const { data, error } = await requireSupabase().from('projects').select('*').eq('is_published', true).eq('is_featured', true).order('sort_order').order('created_at', { ascending: false }).limit(limit)
      if (error) throw error
      return (data ?? []).map(row => mapProject(row))
    },
    staleTime: 60_000,
  })
}

export function useProjects(filter: string, page: number, pageSize: number) {
  return useQuery({
    queryKey: ['projects', filter, page, pageSize],
    queryFn: async () => {
      let query = requireSupabase().from('projects').select('*', { count: 'exact' }).eq('is_published', true)
      if (filter === 'Ongoing') query = query.eq('status', 'ongoing')
      else if (filter !== 'All') query = query.eq('category', filter)
      const { data, error, count } = await query.order('sort_order').order('created_at', { ascending: false }).range((page - 1) * pageSize, page * pageSize - 1)
      if (error) throw error
      return { items: (data ?? []).map(row => mapProject(row)), total: count ?? 0 }
    },
    staleTime: 60_000,
  })
}

export function useProjectBySlug(slug: string | undefined) {
  return useQuery({
    queryKey: ['project', slug],
    enabled: Boolean(slug),
    queryFn: async () => {
      const client = requireSupabase()
      const { data: row, error } = await client.from('projects').select('*').eq('slug', slug!).eq('is_published', true).maybeSingle()
      if (error) throw error
      if (!row) return null
      const { data: images, error: imageError } = await client.from('project_images').select('id,image_url,caption,sort_order').eq('project_id', row.id).order('sort_order').order('created_at')
      if (imageError) throw imageError
      return mapProject(row, images ?? [])
    },
    staleTime: 60_000,
  })
}

export function useServices() {
  return useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const { data, error } = await requireSupabase().from('services').select('id,title,slug,description,icon,image_url,sort_order').eq('is_published', true).order('sort_order').order('created_at')
      if (error) throw error
      return (data ?? []) as ServiceRecord[]
    },
    staleTime: 60_000,
  })
}

export function useTestimonials() {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: async () => {
      const { data, error } = await requireSupabase().from('testimonials').select('id,client_name,role,message').eq('is_published', true).order('created_at', { ascending: false })
      if (error) throw error
      return (data ?? []).map(row => ({ id: row.id, name: row.client_name, role: row.role || 'Hanta client', message: row.message })) as TestimonialRecord[]
    },
    staleTime: 60_000,
  })
}

export function useTeamMembers() {
  return useQuery({
    queryKey: ['team-members'],
    queryFn: async () => {
      const { data, error } = await requireSupabase().from('team_members').select('id,name,role,bio,photo_url').eq('is_published', true).order('sort_order').order('created_at')
      if (error) throw error
      return (data ?? []).map(row => ({ id: row.id, name: row.name, role: row.role, bio: row.bio || '', image: row.photo_url || FALLBACK_IMAGE })) as TeamRecord[]
    },
    staleTime: 60_000,
  })
}
