<template>
  <div class="min-h-screen flex">

    <!-- Left: Login Form -->
    <div class="flex-1 flex flex-col justify-center px-10 lg:px-20 max-w-xl rounded-r-2xl">

      <!-- Brand -->
      <div class="mb-10 flex items-center gap-0.5">
        <div class="w-9 h-9 rounded-xl flex items-center justify-center">
          <Icon name="lucide:wallet" class="text-primary" size="24" />
        </div>
        <span class="text-xl font-semibold tracking-tight text-primary">FiiWallet</span>
      </div>

      <!-- Heading -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-foreground">Welcome back</h1>
        <p class="mt-1.5 text-muted-foreground text-sm">Sign in to your account to continue</p>
      </div>

      <!-- Form -->
      <form class="space-y-5" @submit.prevent="handleLogin">

        <!-- Email -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-foreground" for="email">Email</label>
          <input 
          id="email" v-model="form.email" type="email" placeholder="you@example.com" required class="w-full h-10 px-3 rounded-md border border-input bg-background text-sm
                   placeholder:text-muted-foreground
                   focus:outline-none focus:ring-2 focus:ring-ring transition-shadow" />
        </div>

        <!-- Password -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-foreground" for="password">Password</label>
          <div class="relative">
            <input 
            id="password" v-model="form.password" :type="showPassword ? 'text' : 'password'"
              placeholder="wallet@12345678" required class="w-full h-10 px-3 pr-10 rounded-md border border-input bg-background text-sm
                     placeholder:text-muted-foreground
                     focus:outline-none focus:ring-2 focus:ring-ring transition-shadow" />
            <button 
            type="button"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              @click="showPassword = !showPassword">
              <Icon :name="showPassword ? 'lucide:eye-off' : 'lucide:eye'" class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- Forgot Password -->
        <div class="flex justify-end">
          <NuxtLink to="/auth/forgot-password" class="text-sm text-primary hover:underline underline-offset-4">
            Forgot password?
          </NuxtLink>
        </div>

        <!-- Error -->
        <p v-if="error" class="text-sm text-destructive">{{ error }}</p>

        <!-- Submit -->
        <Button type="submit" class="w-full h-10" :disabled="loading">
          <Icon v-if="loading" name="lucide:loader-circle" class="w-4 h-4 mr-2 animate-spin" />
          {{ loading ? 'Signing in...' : 'Sign In' }}
        </Button>

      </form>

      <!-- Register link -->
      <p class="mt-8 text-sm text-center text-muted-foreground">
        Don't have an account?
        <NuxtLink to="/auth/register" class="text-primary font-medium hover:underline underline-offset-4">
          Create one
        </NuxtLink>
      </p>
    </div>

    <!-- Right: Illustration Panel -->
    <div
      class="hidden lg:flex flex-1 relative overflow-hidden items-center justify-center bg-linear-to-br from-[#1a0533] via-[#2d0a5e] to-[#0f0020]">
      <!-- Decorative glow circles -->
      <div class="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-600/20 blur-3xl" />
      <div class="absolute -bottom-32 -left-20 w-md h-112 rounded-full bg-violet-500/15 blur-3xl" />
      <div class="absolute top-1/3 left-1/3 w-64 h-64 rounded-full bg-purple-400/10 blur-2xl" />

      <!-- 3D Illustration â€” drop your file at public/images/ewallet-3d.png -->
      <div class="relative z-10 flex flex-col items-center gap-6 px-12">
        <img 
        src="/images/ewallet-3d.png" alt="E-Wallet Illustration"
          class="w-80 xl:w-96 h-auto drop-shadow-2xl select-none rounded-xl" draggable="false" />
        <div class="text-center">
          <p class="text-white text-xl font-semibold">Your money, managed smartly.</p>
          <p class="text-white/60 text-sm mt-1">Send, receive, and track all in one place.</p>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
  import { Button } from '~/components/ui/button'

  definePageMeta({ layout: false })

  const { login, loading, error } = useAuth()

  const form = reactive({
    email: '',
    password: '',
  })

  const showPassword = ref(false)

  async function handleLogin() {
    await login({ email: form.email, password: form.password })
  }
</script>
