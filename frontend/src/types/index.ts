export interface ApiResult<T> {
  code: number
  message: string
  data: T
}

export interface User {
  id: number
  name: string
  email: string
}
