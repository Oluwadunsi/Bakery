export type Product = {
  id: number
  name: string
  description: string
  ingredients: string[]
  price: number
  image: string
}

export type SeasonalProduct = {
  id: number
  name: string
  description: string
  perks: string[]
  badge: string
  image: string
}