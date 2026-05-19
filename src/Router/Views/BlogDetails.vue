<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

interface Post {
  id: string;
  title: string;
  content: string;
}

const route = useRoute();
const router = useRouter();
const id = route.params.id as string;

const post = ref<Post | null>(null);
const loading = ref(false);
const error = ref<string | null>(null);

onMounted(async () => {
  loading.value = true;

  try {
    const response = await fetch(`https://api.oluwasetemi.dev/posts/${id}`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch post details");
    }

    post.value = data;
  } catch (err: any) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <section class="post-page">
    <div class="bg-glow glow-one"></div>
    <div class="bg-glow glow-two"></div>

    <div v-if="loading" class="loading-container">
      <div class="loader"></div>

      <h2>Loading Article</h2>

      <p>Please wait while we prepare amazing content for you...</p>
    </div>

    <div v-else-if="error" class="error-box">
      <div class="error-icon">!</div>

      <h2>Something went wrong</h2>

      <p>{{ error }}</p>

      <button @click="router.back()">Try Again</button>
    </div>


    <article v-else-if="post" class="post-container">

      <div class="top-bar">
        <button class="back-button" @click="router.back()">
          <span>←</span>
          Back
        </button>

        <div class="post-badge">
          <span></span>
          Blog Article
        </div>
      </div>

      <h1 class="post-title">
        {{ post.title }}
      </h1>

      <div class="divider"></div>

      <div class="post-content">
        {{ post.content }}
      </div>
    </article>
  </section>
</template>

<style scoped>

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}


.post-page {
  position: relative;
  min-height: 100vh;
  padding: 100px 20px;
  overflow: hidden;
  background:
    radial-gradient(circle at top left, #172554 0%, transparent 30%),
    radial-gradient(circle at bottom right, #4c1d95 0%, transparent 30%),
    linear-gradient(135deg, #020617, #0f172a, #111827);

  font-family: Inter, sans-serif;
  color: white;
}


.bg-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.2;
  pointer-events: none;
}

.glow-one {
  width: 400px;
  height: 400px;
  background: #3b82f6;
  top: -120px;
  left: -120px;
}

.glow-two {
  width: 400px;
  height: 400px;
  background: #9333ea;
  bottom: -120px;
  right: -120px;
}


.loading-container {
  position: relative;
  z-index: 10;

  height: 75vh;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  text-align: center;
}

.loader {
  width: 85px;
  height: 85px;

  border-radius: 50%;
  border: 5px solid rgba(255, 255, 255, 0.08);
  border-top-color: white;

  animation: spin 1s linear infinite;

  margin-bottom: 30px;
}

.loading-container h2 {
  font-size: 34px;
  margin-bottom: 12px;
  font-weight: 800;
}

.loading-container p {
  color: #94a3b8;
  font-size: 17px;
  line-height: 1.7;
}


.error-box {
  position: relative;
  z-index: 10;

  max-width: 650px;
  margin: auto;

  padding: 50px;

  border-radius: 35px;

  background: rgba(255, 0, 0, 0.06);

  border: 1px solid rgba(255, 0, 0, 0.15);

  backdrop-filter: blur(18px);

  text-align: center;

  box-shadow:
    0 10px 40px rgba(255, 0, 0, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.error-icon {
  width: 80px;
  height: 80px;

  margin: auto auto 25px;

  border-radius: 50%;

  background: rgba(255, 0, 0, 0.1);

  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 38px;
  font-weight: 900;

  color: #f87171;
}

.error-box h2 {
  font-size: 38px;
  margin-bottom: 18px;
  color: #f87171;
}

.error-box p {
  color: #fecaca;
  line-height: 1.9;
  margin-bottom: 30px;
}

.error-box button {
  border: none;
  outline: none;

  padding: 15px 28px;

  border-radius: 16px;

  background: white;
  color: black;

  font-size: 15px;
  font-weight: 700;

  cursor: pointer;

  transition: 0.4s ease;
}

.error-box button:hover {
  background: #ef4444;
  color: white;
  transform: translateY(-3px);
}


.post-container {
  position: relative;
  z-index: 10;

  max-width: 1000px;
  margin: auto;

  padding: 70px;

  border-radius: 40px;

  background: rgba(255, 255, 255, 0.05);

  border: 1px solid rgba(255, 255, 255, 0.08);

  backdrop-filter: blur(18px);

  overflow: hidden;

  box-shadow:
    0 10px 50px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}


.post-container::before {
  content: "";

  position: absolute;

  width: 350px;
  height: 350px;

  background: rgba(59, 130, 246, 0.12);

  border-radius: 50%;

  top: -140px;
  right: -140px;

  filter: blur(120px);
}


.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;

  margin-bottom: 40px;

  flex-wrap: wrap;
}


.back-button {
  position: relative;

  border: none;
  outline: none;

  display: inline-flex;
  align-items: center;
  gap: 12px;

  padding: 14px 24px;

  border-radius: 18px;

  background: rgba(255, 255, 255, 0.06);

  border: 1px solid rgba(255, 255, 255, 0.08);

  color: white;

  font-size: 15px;
  font-weight: 700;

  cursor: pointer;

  backdrop-filter: blur(14px);

  overflow: hidden;

  transition: 0.4s ease;
}

.back-button::before {
  content: "";

  position: absolute;

  inset: 0;

  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.08),
    rgba(255, 255, 255, 0)
  );

  opacity: 0;

  transition: 0.4s ease;
}

.back-button:hover::before {
  opacity: 1;
}

.back-button:hover {
  transform: translateY(-4px);

  background: white;
  color: #020617;

  box-shadow:
    0 10px 30px rgba(255, 255, 255, 0.15),
    0 0 40px rgba(255, 255, 255, 0.08);
}

.back-button span {
  font-size: 18px;
  transition: 0.4s ease;
}

.back-button:hover span {
  transform: translateX(-4px);
}

.post-badge {
  display: inline-flex;
  align-items: center;
  gap: 12px;

  padding: 12px 20px;

  border-radius: 999px;

  background: rgba(255, 255, 255, 0.07);

  border: 1px solid rgba(255, 255, 255, 0.08);

  color: #cbd5e1;

  font-size: 13px;
  letter-spacing: 2px;
  text-transform: uppercase;


  backdrop-filter: blur(10px);
}

.post-badge span {
  width: 10px;
  height: 10px;

  border-radius: 50%;

  background: #22c55e;

  animation: pulse 1.5s infinite;
}


.post-title {
  position: relative;

  font-size: 72px;
  line-height: 1.08;

  font-weight: 900;

  margin-bottom: 40px;

  background: linear-gradient(to right, #ffffff, #94a3b8);

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}


.divider {
  width: 100%;
  height: 1px;

  background: linear-gradient(
    to right,
    transparent,
    rgba(255, 255, 255, 0.18),
    transparent
  );

  margin-bottom: 45px;
}


.post-content {
  position: relative;

  font-size: 19px;
  line-height: 2.1;

  color: #dbe4f0;

  letter-spacing: 0.2px;

  white-space: pre-line;
}


@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }

  50% {
    transform: scale(1.3);
    opacity: 0.7;
  }

  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@media (max-width: 900px) {
  .post-container {
    padding: 50px;
  }

  .post-title {
    font-size: 52px;
  }

  .post-content {
    font-size: 17px;
  }
}

@media (max-width: 600px) {
  .post-page {
    padding: 70px 15px;
  }

  .post-container {
    padding: 35px 25px;
    border-radius: 28px;
  }

  .post-title {
    font-size: 38px;
    margin-bottom: 28px;
  }

  .post-content {
    font-size: 16px;
    line-height: 2;
  }

  .post-badge {
    font-size: 11px;
    letter-spacing: 1.5px;
  }

  .error-box {
    padding: 35px 25px;
  }

  .error-box h2 {
    font-size: 28px;
  }

  .loading-container h2 {
    font-size: 28px;
  }
}
</style>
