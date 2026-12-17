import { useMutation } from '@tanstack/react-query'
import { requireSupabase } from '../lib/supabase'

export type CreateEnquiryInput = {
  full_name: string
  phone: string
  email: string
  service: string
  location: string
  budget_range: string
  message: string
  file?: File
}

export function useCreateEnquiry() {
  return useMutation({
    mutationFn: async ({ file, ...fields }: CreateEnquiryInput) => {
      const client = requireSupabase()
      let filePath: string | null = null

      if (file) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').slice(-100) || 'attachment'
        filePath = `public/${crypto.randomUUID()}-${safeName}`
        const { error: uploadError } = await client.storage.from('enquiry-files').upload(filePath, file, {
          contentType: file.type,
          cacheControl: '3600',
          upsert: false,
        })
        if (uploadError) throw uploadError
      }

      const { error } = await client.from('enquiries').insert({
        ...fields,
        location: fields.location || null,
        budget_range: fields.budget_range || null,
        file_url: filePath,
      })

      if (error) {
        if (filePath) await client.storage.from('enquiry-files').remove([filePath])
        throw error
      }
      return true
    },
  })
}
