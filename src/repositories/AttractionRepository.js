import { supabase } from '../services/supabaseClient'
import Attraction from '../models/Attraction'

const SELECT =
  '*, lgas(name), attraction_categories(name), attraction_images(*)'

export default class AttractionRepository {
  async getApproved() {
    const { data, error } = await supabase
      .from('attractions')
      .select(SELECT)
      .eq('status', 'approved')
      .order('name')
      .order('position', {
        referencedTable: 'attraction_images',
        ascending: true,
      })

    if (error) throw error
    return data.map((row) => new Attraction(row))
  }

  async getBySlug(slug) {
    const { data, error } = await supabase
      .from('attractions')
      .select(SELECT)
      .eq('slug', slug)
      .eq('status', 'approved')
      .order('position', {
        referencedTable: 'attraction_images',
        ascending: true,
      })
      .maybeSingle()

    if (error) throw error
    return data ? new Attraction(data) : null
  }
}