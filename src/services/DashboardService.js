import AttractionRepository from '../repositories/AttractionRepository'
import DashboardSummary from '../models/DashboardSummary'

export default class DashboardService {
  constructor(repository = new AttractionRepository()) {
    this.repository = repository
  }

  async getSummary() {
    const attractions = await this.repository.getApproved()
    const featured = attractions
      .filter((attraction) => attraction.images.length > 0)
      .sort((a, b) => a.name.localeCompare(b.name))
      .slice(0, 4)

    return new DashboardSummary({
      totalAttractions: attractions.length,
      lgasCovered: new Set(attractions.map((attraction) => attraction.lga).filter(Boolean))
        .size,
      categoriesCovered: new Set(
        attractions.map((attraction) => attraction.category).filter(Boolean)
      ).size,
      featured,
    })
  }
}
