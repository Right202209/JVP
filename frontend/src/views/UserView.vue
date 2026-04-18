<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user'

const store = useUserStore()
const { users, loading } = storeToRefs(store)

const form = reactive({ name: '', email: '' })

async function onAdd() {
  if (!form.name || !form.email) return
  await store.add({ name: form.name, email: form.email })
  form.name = ''
  form.email = ''
}

onMounted(() => store.fetchAll())
</script>

<template>
  <section>
    <h2>Users</h2>
    <form class="form" @submit.prevent="onAdd">
      <input v-model="form.name" placeholder="name" />
      <input v-model="form.email" placeholder="email" />
      <button type="submit">Add</button>
    </form>

    <p v-if="loading">Loading…</p>
    <table v-else class="tbl">
      <thead>
        <tr><th>ID</th><th>Name</th><th>Email</th><th></th></tr>
      </thead>
      <tbody>
        <tr v-for="u in users" :key="u.id">
          <td>{{ u.id }}</td>
          <td>{{ u.name }}</td>
          <td>{{ u.email }}</td>
          <td><button @click="store.remove(u.id)">delete</button></td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<style scoped>
.form { display: flex; gap: 8px; margin-bottom: 16px; }
.form input { padding: 6px 10px; border: 1px solid #ccc; border-radius: 4px; }
.form button { padding: 6px 14px; background: #42b883; color: #fff; border: 0; border-radius: 4px; cursor: pointer; }
.tbl { width: 100%; border-collapse: collapse; }
.tbl th, .tbl td { padding: 8px 12px; border-bottom: 1px solid #eee; text-align: left; }
</style>
