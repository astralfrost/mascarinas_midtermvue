<template>
  <div>
    <h3 class="mb-3">Fetch Data from API</h3>
    <button class="btn btn-outline-primary mb-3" @click="fetchUsers">
      <i class="fas fa-sync-alt"></i> Refresh
    </button>

    <div v-if="loading" class="text-center">
      <div class="spinner-border"></div>
    </div>

    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <div class="row">
      <UserCard v-for="user in users" :key="user.id" :user="user" />
    </div>
  </div>
</template>

<script>
import UserCard from '../components/UserCard.vue';

export default {
  components: { UserCard },
  data() {
    return { users: [], loading: false, error: '' };
  },
  methods: {
    async fetchUsers() {
      this.loading = true;
      this.error = '';
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users`);
        if (!res.ok) throw new Error('Failed to fetch users');
        this.users = await res.json();
      } catch (err) {
        this.error = err.message;
      } finally {
        this.loading = false;
      }
    },
  },
  mounted() {
    this.fetchUsers();
  },
};
</script>
