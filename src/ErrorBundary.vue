<script setup lang="ts">
import { onErrorCaptured, ref } from "vue";

const error = ref<string | null>(null);

onErrorCaptured((err: any) => {
  error.value = err.message || "An unexpected error occurred.";

  return false;
});

const reloadPage = () => {
  window.location.reload();
};
</script>

<template>
  <div v-if="error" class="error-page">
    <div class="bg-glow glow-one"></div>
    <div class="bg-glow glow-two"></div>

    <div class="floating floating-one"></div>
    <div class="floating floating-two"></div>

    <div class="error-boundary">
      <div class="error-icon">⚠</div>

      <div class="error-badge">SYSTEM ERROR</div>

      <h2>Something went wrong</h2>

      <p>
        {{ error }}
      </p>

      <div class="actions">
        <button class="primary-btn" @click="reloadPage">
          <span>↻</span>
          Reload Page
        </button>
      </div>
    </div>
  </div>

  <slot v-else></slot>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.error-page {
  position: relative;

  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 20px;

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

.floating {
  position: absolute;

  border-radius: 50%;

  background: rgba(255, 255, 255, 0.03);

  border: 1px solid rgba(255, 255, 255, 0.05);

  backdrop-filter: blur(12px);

  animation: float 6s ease-in-out infinite;
}

.floating-one {
  width: 130px;
  height: 130px;

  top: 15%;
  left: 12%;
}

.floating-two {
  width: 180px;
  height: 180px;

  bottom: 10%;
  right: 8%;

  animation-delay: 2s;
}

.error-boundary {
  position: relative;
  z-index: 10;

  width: 100%;
  max-width: 720px;

  padding: 70px 50px;

  border-radius: 40px;

  text-align: center;

  background: rgba(255, 255, 255, 0.05);

  border: 1px solid rgba(255, 255, 255, 0.08);

  backdrop-filter: blur(18px);

  overflow: hidden;

  box-shadow:
    0 10px 50px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.error-boundary::before {
  content: "";

  position: absolute;

  width: 320px;
  height: 320px;

  background: rgba(239, 68, 68, 0.15);

  border-radius: 50%;

  top: -120px;
  right: -120px;

  filter: blur(120px);
}

.error-icon {
  width: 100px;
  height: 100px;

  margin: auto auto 30px;

  border-radius: 50%;

  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 42px;
  font-weight: 900;

  background: rgba(239, 68, 68, 0.1);

  border: 1px solid rgba(239, 68, 68, 0.15);

  color: #f87171;

  box-shadow: 0 0 40px rgba(239, 68, 68, 0.15);
}

.error-badge {
  display: inline-flex;

  padding: 12px 22px;

  border-radius: 999px;

  background: rgba(255, 255, 255, 0.06);

  border: 1px solid rgba(255, 255, 255, 0.08);

  color: #cbd5e1;

  font-size: 12px;
  font-weight: 700;

  letter-spacing: 2px;

  margin-bottom: 28px;
}

.error-boundary h2 {
  font-size: 48px;

  line-height: 1.2;

  margin-bottom: 20px;

  font-weight: 900;

  background: linear-gradient(to right, #ffffff, #94a3b8);

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.error-boundary p {
  max-width: 560px;

  margin: auto auto 38px;

  color: #94a3b8;

  font-size: 17px;

  line-height: 1.9;
}

.actions {
  display: flex;
  justify-content: center;
}

.primary-btn {
  position: relative;

  border: none;
  outline: none;

  display: inline-flex;
  align-items: center;
  gap: 12px;

  padding: 16px 30px;

  border-radius: 18px;

  background: white;

  color: #020617;

  font-size: 15px;
  font-weight: 800;

  cursor: pointer;

  overflow: hidden;

  transition: 0.4s ease;
}

.primary-btn::before {
  content: "";

  position: absolute;

  inset: 0;

  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.3),
    rgba(255, 255, 255, 0)
  );

  opacity: 0;

  transition: 0.4s ease;
}

.primary-btn:hover::before {
  opacity: 1;
}

.primary-btn:hover {
  transform: translateY(-5px);

  background: #ef4444;

  color: white;

  box-shadow:
    0 10px 30px rgba(239, 68, 68, 0.35),
    0 0 40px rgba(239, 68, 68, 0.15);
}

.primary-btn span {
  font-size: 18px;

  transition: 0.4s ease;
}

.primary-btn:hover span {
  transform: rotate(180deg);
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
  .error-boundary {
    padding: 55px 35px;
  }

  .error-boundary h2 {
    font-size: 38px;
  }
}

@media (max-width: 600px) {
  .error-boundary {
    padding: 40px 25px;

    border-radius: 28px;
  }

  .error-boundary h2 {
    font-size: 30px;
  }

  .error-boundary p {
    font-size: 15px;
  }

  .primary-btn {
    width: 100%;

    justify-content: center;
  }

  .floating-one,
  .floating-two {
    display: none;
  }
}
</style>
