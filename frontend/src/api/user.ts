import http from './request'
import type { ApiResult, User } from '@/types'

export const listUsers = () =>
  http.get<ApiResult<User[]>>('/users').then((r) => r.data.data)

export const getUser = (id: number) =>
  http.get<ApiResult<User>>(`/users/${id}`).then((r) => r.data.data)

export const createUser = (user: Omit<User, 'id'>) =>
  http.post<ApiResult<User>>('/users', user).then((r) => r.data.data)

export const updateUser = (id: number, user: Omit<User, 'id'>) =>
  http.put<ApiResult<User>>(`/users/${id}`, user).then((r) => r.data.data)

export const deleteUser = (id: number) =>
  http.delete<ApiResult<boolean>>(`/users/${id}`).then((r) => r.data.data)
