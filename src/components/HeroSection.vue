<script setup lang="ts">
</script>


<template>
  <section class="hero-section container-fluid justify-content-center">
    <div class="row align-items-center justify-content-evenly">

      <!-- Hero Text -->
      <div class="hero-content col-12 col-md-6">
        <p class="intro">An aspiring Software Engineer</p>

        <h1>
          Hello, I am
          <span>Kyle</span>
          <span>Casirayan</span>
        </h1>

        <p class="description">
          3rd Year BSCS Student @ University of the Philippines Cebu | Philippines
        </p>
      </div>

      <!-- Hero Image -->
      <div class="hero-image-wrapper col-10 col-md-5">
        <img
          src="/images/me.jpg"
          class="hero-image"
          alt="Kyle Casirayan"
        >
      </div>

    </div>
  </section>
</template>

<style scoped>
.hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  animation: fadeInUp 1s ease-in-out;
  overflow-x: clip;
}

.hero-content {
  display: flex;
  flex-direction: column;
}

.hero-content h1 {
  font-size: clamp(2.5rem, 5vw, 6rem);
  color: white;
  margin: 0;
}

.hero-content span {
  display: block;
  color: #C678DD;
}

.intro {
  color: white;
  font-size: 1.2rem;
  margin: 0;
}

.description {
  color: #aaa;
  font-size: 1rem;
  margin-top: 1rem;
}

.hero-image-wrapper {
  position: relative;
  aspect-ratio: 1 / 1;
  max-width: 30rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-inline: auto;
}

.hero-image {
  width: 93%;
  height: 93%;
  border-radius: 50%;
  object-fit: cover;
}

.hero-image-wrapper::before {
  content: "";
  position: absolute;
  inset: -8px;
  border-radius: 50%;

  border: 3px solid transparent;
  border-top-color: #C678DD;

  box-shadow: 0 0 15px #8c549d;

  animation: rotate 3s linear infinite;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile adjustments */
@media (max-width: 767.98px) {
  .hero-section {
    padding-top: 5rem;
    padding-bottom: 2rem;
  }

  .hero-content {
    text-align: center;
    align-items: center;
  }

  .hero-content h1 {
    font-size: 3rem;
  }

  .intro {
    font-size: 1rem;
  }

  .description {
    font-size: 0.9rem;
  }

  .hero-image-wrapper {
    margin-top: 1rem;
    width: 80%;
  }
}
</style>

