import { defineStore } from 'pinia'
import axios from 'axios'

// Types
interface User {
  id: number
  firstName: string
  lastName: string
  [key: string]: unknown
}

interface UsersState {
  users: User[]
}

const API_URL = 'https://dummyjson.com/users'

export const useUsersStore = defineStore('users', {
  state: (): UsersState => ({
    users: []
  }),

  actions: {
    /** Fetch users from API */
    async fetchUsers(): Promise<void> {
      const response = await axios.get(API_URL)
      this.users = response.data.users
    }
  }
})
