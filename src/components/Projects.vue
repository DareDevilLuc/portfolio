<script setup>
import ProjectCard from './ProjectCard.vue'
import { projects } from '@/composables/projects';


</script>

<template>
  <section class="projects-section">
    <div class="projects-title">
      Projects
    </div>

    <div class="row g-4 projects-grid d-flex justify-content-center">
      <ProjectCard v-for="project in projects" 
      :key="project.title" 
      :project="project"
      class="col-10 col-md-4"/>

    </div>
  </section>
</template>

<style scoped>


.projects-section {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}


.projects-title {
  color: #C678DD;
  font-size: 5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.projects-grid{
  width: 100%;
  max-width: 1100px;
  gap: 1.5rem;
  align-self: center;
}


</style>
