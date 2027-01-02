```vue
<template>
  <section class="contact-section">
    <div class="contact-content">
      <div class="contact-title">
        Let's Talk
      </div>

      <div class="contact-links">
        <a
          href="mailto:kylesolcas@gmail.com"
          class="contact-link email"
        >
          <i class="devicon-google-plain"></i>
          Email
        </a>

        <a
          href="https://github.com/DareDevilLuc"
          target="_blank"
          rel="noopener noreferrer"
          class="contact-link github"
        >
          <i class="devicon-github-original"></i>
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/kyle-casirayan-a5777341b"
          target="_blank"
          rel="noopener noreferrer"
          class="contact-link linkedin"
        >
          <i class="devicon-linkedin-plain"></i>
          LinkedIn
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  margin-top: 2rem;
  padding-bottom: 3rem;
}

.contact-content {
  display: flex;
  flex-direction: column;
  gap: 3rem;
  align-items: center;
}

.contact-title {
  color: #C678DD;
  font-size: 5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.contact-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}

.contact-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  padding: 0.85rem 1.75rem;
  border-radius: 999px;
  color: white;
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid transparent;
  transition: transform 0.2s, filter 0.2s;
}

.contact-link i {
  font-size: 1.3rem;
}

.contact-link:hover {
  transform: translateY(-3px);
  filter: brightness(1.2);
}

.contact-link:focus-visible {
  outline: 3px solid #C678DD;
  outline-offset: 4px;
}

/* Individual platform colors */
.contact-link.email {
  background-color: #7c3aed;
}

.contact-link.github {
  background-color: #24292F;
}

.contact-link.linkedin {
  background-color: #0A66C2;
}

@media (max-width: 767.98px) {
  .contact-title {
    font-size: 3.5rem;
  }

  .contact-links {
    gap: 0.75rem;
  }

  .contact-link {
    font-size: 1rem;
    padding: 0.75rem 1.5rem;
  }
}
</style>
