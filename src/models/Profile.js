export default class Profile {
  constructor(row, email = '') {
    this.id = row.id
    this.fullName = row.full_name ?? null
    this.avatarUrl = row.avatar_url ?? null
    this.role = row.role
    this.createdAt = row.created_at
    this.updatedAt = row.updated_at
    this.emailPrefix = email.split('@')[0] ?? ''
  }

  get displayName() {
    return this.fullName?.trim() || this.emailPrefix
  }

  get isAdmin() {
    return this.role === 'admin'
  }

  get initials() {
    const initials = this.displayName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join('')
      .toUpperCase()

    return initials || '?'
  }
}
