<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { RouterLink } from "vue-router";

interface Post {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
}

const posts = ref<Post[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
  

onMounted(async () => {
  loading.value = true;

  try {
    const response = await fetch("https://api.oluwasetemi.dev/posts?limit=20");

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch posts");
    }

    posts.value = data.data;
  } catch (err: any) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <section class="blog-section">
    <div class="bg-glow glow-1"></div>
    <div class="bg-glow glow-2"></div>

    <Header class="header">
      <span class="badge">LATEST ARTICLES</span>

      <h1>Latest Posts</h1>

      <p>
        Explore modern articles, coding tutorials, insights, and amazing
        developer stories with a premium blog experience.
      </p>
    </Header>

    <main>
      <div v-if="loading" class="loading-container">
        <div class="loader"></div>
        <p>Loading amazing contents...</p>
      </div>

      <section v-else-if="error" class="error-box">
        <h2>Something went wrong</h2>
        <p>{{ error }}</p>
      </section>

      <section v-else class="posts-grid">
        <article v-for="post in posts" :key="post.id" class="post-card">
          <div class="card-top">
            <span>ARTICLE</span>
          </div>

          <h2>{{ post.title }}</h2>

          <p>
            {{ post.excerpt }}
          </p>

          <RouterLink :to="`/post/${post.id}`">
            Read Article
            <span>→</span>
          </RouterLink>

          <div class="card-blur"></div>
        </article>
      </section>
    </main>
  </section>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.blog-section {
  position: relative;
  min-height: 100vh;
  padding: 100px 40px;
  background: linear-gradient(135deg, #07111f, #0f172a, #020617);
  overflow: hidden;
  font-family: Inter, sans-serif;
  color: white;
}

.bg-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.25;
  z-index: 0;
}

.glow-1 {
  width: 350px;
  height: 350px;
  background: #3b82f6;
  top: -100px;
  left: -100px;
}

.glow-2 {
  width: 350px;
  height: 350px;
  background: #9333ea;
  bottom: -100px;
  right: -100px;
}

.header {
  position: relative;
  z-index: 2;
  max-width: 800px;
  margin: auto;
  text-align: center;
  margin-bottom: 80px;
}

.badge {
  display: inline-block;
  padding: 10px 18px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 13px;
  letter-spacing: 2px;
  margin-bottom: 25px;
  backdrop-filter: blur(10px);
}

.header h1 {
  font-size: 72px;
  line-height: 1.1;
  font-weight: 900;
  background: linear-gradient(to right, #ffffff, #94a3b8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 25px;
}

.header p {
  font-size: 18px;
  color: #94a3b8;
  line-height: 1.8;
}

.posts-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 35px;
  max-width: 1400px;
  margin: auto;
}

.post-card {
  position: relative;
  overflow: hidden;
  padding: 35px;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(18px);
  transition: 0.5s ease;
  cursor: pointer;
}

.post-card:hover {
  transform: translateY(-12px);
  border-color: rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.08);
}

.card-blur {
  position: absolute;
  width: 200px;
  height: 200px;
  background: rgba(59, 130, 246, 0.15);
  border-radius: 50%;
  filter: blur(90px);
  top: -60px;
  right: -60px;
}

.card-top {
  margin-bottom: 22px;
}

.card-top span {
  display: inline-block;
  padding: 8px 15px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  font-size: 11px;
  letter-spacing: 2px;
  color: #cbd5e1;
}

.post-card h2 {
  font-size: 28px;
  line-height: 1.4;
  margin-bottom: 20px;
  font-weight: 800;
  transition: 0.3s ease;
}

.post-card:hover h2 {
  color: #60a5fa;
}

.post-card p {
  color: #94a3b8;
  line-height: 1.9;
  margin-bottom: 35px;
  font-size: 15px;
}

.post-card a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  padding: 14px 22px;
  border-radius: 16px;
  background: white;
  color: black;
  font-weight: 700;
  transition: 0.4s ease;
}

.post-card a:hover {
  background: #3b82f6;
  color: white;
  gap: 18px;
}

.loading-container {
  position: relative;
  z-index: 2;
  height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 25px;
}

.loader {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  border: 5px solid rgba(255, 255, 255, 0.1);
  border-top-color: white;
  animation: spin 1s linear infinite;
}

.loading-container p {
  color: #94a3b8;
  font-size: 18px;
}

.error-box {
  position: relative;
  z-index: 2;
  max-width: 600px;
  margin: auto;
  padding: 40px;
  border-radius: 24px;
  background: rgba(255, 0, 0, 0.08);
  border: 1px solid rgba(255, 0, 0, 0.15);
  text-align: center;
}

.error-box h2 {
  color: #f87171;
  margin-bottom: 15px;
}

.error-box p {
  color: #fecaca;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .blog-section {
    padding: 80px 20px;
  }

  .header h1 {
    font-size: 48px;
  }

  .header p {
    font-size: 16px;
  }

  .post-card {
    padding: 28px;
  }

  .post-card h2 {
    font-size: 24px;
  }
}
</style>
