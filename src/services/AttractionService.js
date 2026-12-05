import AttractionRepository from '../repositories/AttractionRepository'

export default class AttractionService {
  constructor(repository = new AttractionRepository()) {
    this.repository = repository
  }

  async getAll() {
    return this.repository.getApproved()
  }

  async getBySlug(slug) {
    return this.repository.getBySlug(slug)
  }

  filter(attractions, { search = '', lga = '', category = '' } = {}) {
    const term = search.trim().toLowerCase()

    return attractions.filter((a) => {
      const matchesSearch =
        !term ||
        a.name.toLowerCase().includes(term) ||
        (a.lga ?? '').toLowerCase().includes(term)
      const matchesLga = !lga || a.lga === lga
      const matchesCategory = !category || a.category === category
      return matchesSearch && matchesLga && matchesCategory
    })
  }

  uniqueValues(attractions, field) {
    return [...new Set(attractions.map((a) => a[field]).filter(Boolean))].sort()
  }
}