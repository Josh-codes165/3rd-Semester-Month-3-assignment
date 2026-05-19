<script lang="ts" setup>
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <section class="not-found">
    <div class="bg-glow glow-one"></div>
    <div class="bg-glow glow-two"></div>

    <div class="floating floating-one"></div>
    <div class="floating floating-two"></div>

    <div class="content">
      <span class="badge">
        ERROR • PAGE NOT FOUND
      </span>

      <h1>404</h1>

      <h2>Lost in Space</h2>

      <p>
        The page you're trying to access doesn't exist
      </p>

      <button @click="router.push('/')">
        <span>←</span>
        Go Back Home
      </button>
    </div>
  </section>
</template>

<style scoped>

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}


.not-found {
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

  border: 1px solid rgba(255, 255, 255, 0.08);

  backdrop-filter: blur(12px);

  animation: float 6s ease-in-out infinite;
}

.floating-one {
  width: 120px;
  height: 120px;

  top: 18%;
  left: 12%;

  background: rgba(255, 255, 255, 0.03);
}

.floating-two {
  width: 180px;
  height: 180px;

  bottom: 15%;
  right: 10%;

  background: rgba(255, 255, 255, 0.04);

  animation-delay: 2s;
}

.content {
  position: relative;
  z-index: 10;

  width: 100%;
  max-width: 850px;

  padding: 70px 50px;

  border-radius: 40px;

  text-align: center;

  background: rgba(255, 255, 255, 0.05);

  border: 1px solid rgba(255, 255, 255, 0.08);

  backdrop-filter: blur(18px);

  overflow: hidden;

  box-shadow:
    0 10px 50px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.content::before {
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


.badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;

  padding: 12px 20px;

  border-radius: 999px;

  background: rgba(255, 255, 255, 0.06);

  border: 1px solid rgba(255, 255, 255, 0.08);

  color: #cbd5e1;

  font-size: 12px;
  font-weight: 700;

  letter-spacing: 2px;

  margin-bottom: 30px;

  text-transform: uppercase;
}


.content h1 {
  font-size: 180px;

  line-height: 1;

  font-weight: 900;

  margin-bottom: 10px;

  background: linear-gradient(to right, #ffffff, #94a3b8);

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}


.content h2 {
  font-size: 42px;

  margin-bottom: 22px;

  font-weight: 800;
}


.content p {
  max-width: 600px;

  margin: auto auto 40px;

  color: #94a3b8;

  font-size: 18px;

  line-height: 1.9;
}


.content button {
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


.content button::before {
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

.content button:hover::before {
  opacity: 1;
}

.content button:hover {
  transform: translateY(-5px);

  background: #3b82f6;

  color: white;

  box-shadow:
    0 10px 30px rgba(59, 130, 246, 0.35),
    0 0 40px rgba(59, 130, 246, 0.2);
}

.content button span {
  font-size: 18px;

  transition: 0.4s ease;
}

.content button:hover span {
  transform: translateX(-5px);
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
  .content {
    padding: 60px 35px;
  }

  .content h1 {
    font-size: 140px;
  }

  .content h2 {
    font-size: 34px;
  }
}


@media (max-width: 600px) {
  .content {
    padding: 45px 25px;

    border-radius: 28px;
  }

  .content h1 {
    font-size: 100px;
  }

  .content h2 {
    font-size: 28px;
  }

  .content p {
    font-size: 16px;
  }

  .content button {
    width: 100%;

    justify-content: center;
  }

  .floating-one,
  .floating-two {
    display: none;
  }
}
</style>