export interface Product {
  id: string
  name: string
  slug: string
  price: number
  discountPrice?: number
  discountPercent?: number
  categorySlug: string
  brandId: string
  color: string
  images: string[]
  stock: number
  lowStock: boolean
  rating: number
  description: string
  isFeatured: boolean
  isNew: boolean
  campaignBadge?: string
  sourceUrl?: string
  fabric?: string
  usage?: string
  wrinkle?: string
  slip?: string
  season?: string
  stance?: string
  pattern?: string
  patternDensity?: string
  texture?: string
  fabricContent?: string
  thickness?: string
  fabricType?: string
  fabricStructure?: string
  productType?: string
}

export interface Category {
  id: string
  name: string
  slug: string
  parentSlug?: string
  description?: string
}

export interface Brand {
  id: string
  name: string
  slug: string
  description?: string
}

export interface Banner {
  id: string
  title: string
  subtitle?: string
  slug: string
  image: string
  link: string
}

export interface Campaign {
  id: string
  title: string
  slug: string
  description?: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}
