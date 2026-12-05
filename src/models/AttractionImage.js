export default class AttractionImage {
  constructor(row) {
    this.id = row.id
    this.attractionId = row.attraction_id
    this.url = row.url
    this.altText = row.alt_text
    this.position = row.position
    this.sourceUrl = row.source_url
    this.author = row.author ?? null
    this.license = row.license
    this.createdAt = row.created_at
  }

  get credit() {
    return this.author ? `Photo: ${this.author} (${this.license})` : this.license
  }
}
