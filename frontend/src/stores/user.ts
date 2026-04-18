import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { User } from '@/types'
import * as userApi from '@/api/user'

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([])
  const loading = ref(false)

  async function fetchAll() {
    loading.value = true
    try {
      users.value = await userApi.listUsers()
    } finally {
      loading.value = false
    }
  }

  async function add(user: Omit<User, 'id'>) {
    const created = await userApi.createUser(user)
    users.value.push(created)
  }

  async function remove(id: number) {
    await userApi.deleteUser(id)
    users.value = users.value.filter((u) => u.id !== id)
  }

  return { users, loading, fetchAll, add, remove }
})
