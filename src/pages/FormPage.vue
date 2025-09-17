<template>
  <div class="card p-4 shadow-sm">
    <h3 class="mb-3">Form with Validation</h3>
    <form @submit.prevent="submitForm">
 
      <div class="mb-3">
        <label class="form-label">Name</label>
        <input
          v-model="form.name"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': errors.name }"
        />
        <div class="invalid-feedback">{{ errors.name }}</div>
      </div>

 
      <div class="mb-3">
        <label class="form-label">Email</label>
        <input
          v-model="form.email"
          type="email"
          class="form-control"
          :class="{ 'is-invalid': errors.email }"
        />
        <div class="invalid-feedback">{{ errors.email }}</div>
      </div>

      <button class="btn btn-primary" :disabled="loading">
        <span v-if="loading" class="spinner-border spinner-border-sm"></span>
        Submit
      </button>
    </form>

    <div v-if="success" class="alert alert-success mt-3">
      Form submitted successfully 🎉
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      form: { name: '', email: '' },
      errors: {},
      loading: false,
      success: false,
      allowedDomains: ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'],
    };
  },
  methods: {
    validateEmail(email) {
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(email)) return false;

      const domain = email.split('@')[1];
      return this.allowedDomains.includes(domain.toLowerCase());
    },
    async submitForm() {
      this.errors = {};
      this.success = false;

      if (!this.form.name) {
        this.errors.name = 'Name is required';
      }

      if (!this.form.email) {
        this.errors.email = 'Email is required';
      } else if (!this.validateEmail(this.form.email)) {
        this.errors.email = `Only ${this.allowedDomains.join(', ')} are allowed`;
      }

      if (Object.keys(this.errors).length) return;

      this.loading = true;
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500)); 
        this.success = true;
        this.form = { name: '', email: '' }; 
      } catch {
        alert('Something went wrong!');
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
