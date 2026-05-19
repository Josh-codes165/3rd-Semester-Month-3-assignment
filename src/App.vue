<script setup lang="ts">
import ErrorBundary from "./ErrorBundary.vue";
</script>

<template>
  <ErrorBundary>
    <Suspense>
      <template #default>
        <router-view />
      </template>

      <template #fallback>
        <section class="loading-screen">
          <div class="bg-glow glow-one"></div>
          <div class="bg-glow glow-two"></div>

          <div class="floating floating-one"></div>
          <div class="floating floating-two"></div>

          <div class="loading-container">
            <div class="loader-wrapper">
              <div class="loader"></div>
            </div>

            <h2>Loading Experience</h2>

            <p>
              Please wait while we prepare amazing contents for you...
            </p>
          </div>
        </section>
      </template>
    </Suspense>
  </ErrorBundary>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.loading-screen {
  position: relative;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  padding: 20px;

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

.floating {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  animation: float 6s ease-in-out infinite;
}

.floating-one {
  width: 130px;
  height: 130px;
  top: 15%;
  left: 10%;
}

.floating-two {
  width: 180px;
  height: 180px;
  bottom: 12%;
  right: 10%;
  animation-delay: 2s;
}

.loading-container {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 650px;
  padding: 70px 50px;
  border-radius: 40px;
  text-align: center;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(18px);
  overflow: hidden;

  box-shadow:
    0 10px 50px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.loading-container::before {
  content: "";
  position: absolute;
  width: 320px;
  height: 320px;
  background: rgba(59, 130, 246, 0.14);
  border-radius: 50%;
  top: -120px;
  right: -120px;
  filter: blur(120px);
}

.loader-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 35px;
}

.loader {
  position: relative;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  border: 5px solid rgba(255, 255, 255, 0.08);
  border-top-color: white;
  animation: spin 1s linear infinite;
}

.loader::before {
  content: "";
  position: absolute;
  inset: 12px;
  border-radius: 50%;
  border: 4px solid transparent;
  border-top-color: rgba(255, 255, 255, 0.5);
  animation: spinReverse 1.5s linear infinite;
}

.loading-container h2 {
  font-size: 42px;
  line-height: 1.2;
  margin-bottom: 16px;
  font-weight: 900;

  background: linear-gradient(to right, #ffffff, #94a3b8);

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.loading-container p {
  max-width: 520px;
  margin: auto;
  color: #94a3b8;
  font-size: 17px;
  line-height: 1.9;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes spinReverse {
  to {
    transform: rotate(-360deg);
  }
}

@keyframes float {
  0% {
    transform: translateY(0px);
  }

  50% {
    transform: translateY(-18px);
  }

  100% {
    transform: translateY(0px);
  }
}

@media (max-width: 900px) {
  .loading-container {
    padding: 55px 35px;
  }

  .loading-container h2 {
    font-size: 34px;
  }
}

@media (max-width: 600px) {
  .loading-container {
    padding: 40px 25px;
    border-radius: 28px;
  }

  .loading-container h2 {
    font-size: 28px;
  }

  .loading-container p {
    font-size: 15px;
  }

  .floating-one,
  .floating-two {
    display: none;
  }
}
</style>