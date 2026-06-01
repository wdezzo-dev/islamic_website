export interface Prophet {
  id: string
  name: string
  nameAr: string
  nameEn: string
  description: string
  father?: string
  children?: string[]
  lifespan?: string
  miracles?: string[]
  location?: string
  imageUrl?: string
}

export interface Story {
  id: string
  title: string
  titleAr: string
  prophetId: string
  summary: string
  content: string
  audioUrl?: string
  duration?: string
  imageUrl?: string
  category: string
}

export interface TimelineEvent {
  year: string
  title: string
  titleAr: string
  description: string
  prophetId?: string
}

export interface MapLocation {
  id: string
  name: string
  nameAr: string
  lat: number
  lng: number
  prophetIds: string[]
  description: string
}

export interface NavItem {
  label: string
  labelAr: string
  href: string
  icon: string
}

export interface SearchResult {
  id: string
  title: string
  titleAr: string
  type: 'story' | 'prophet' | 'location'
  snippet: string
  url: string
}
