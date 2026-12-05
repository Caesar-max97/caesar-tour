import AttractionImage from './AttractionImage'

export default class Attraction {
  constructor(row) {
    this.id = row.id
    this.name = row.name
    this.slug = row.slug
    this.description = row.description ?? null
    this.lga = row.lgas?.name ?? null
    this.category = row.attraction_categories?.name ?? null
    this.locationText = row.location_text ?? null
    this.latitude = row.latitude ?? null
    this.longitude = row.longitude ?? null
    this.entryFee = row.entry_fee ?? null
    this.openingHours = row.opening_hours ?? null
    this.imageUrl = row.main_image_url ?? null
    this.images = (row.attraction_images ?? [])
      .map((image) => new AttractionImage(image))
      .sort((a, b) => a.position - b.position)
  }

  get coverImage() {
    return (
      this.images.find((image) => image.position === 1)?.url ??
      this.images[0]?.url ??
      this.imageUrl ??
      null
    )
  }

  get hasCoordinates() {
    return this.latitude !== null && this.longitude !== null
  }

  get hasVerifiedDetails() {
    return Boolean(this.entryFee || this.openingHours)
  }
}