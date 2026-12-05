import { supabase } from '../services/supabaseClient'
import Profile from '../models/Profile'

const PROFILE_COLUMNS = 'id, full_name, avatar_url, role, created_at, updated_at'

export default class ProfileRepository {
  async getById(id, email = '') {
    const { data, error } = await supabase
      .from('profiles')
      .select(PROFILE_COLUMNS)
      .eq('id', id)
      .maybeSingle()

    if (error) throw error
    return data ? new Profile(data, email) : null
  }

  async updateOwn(id, { fullName }, email = '') {
    const { data, error } = await supabase
      .from('profiles')
      .update({ full_name: fullName })
      .eq('id', id)
      .select(PROFILE_COLUMNS)
      .single()

    if (error) throw error
    return new Profile(data, email)
  }
}
