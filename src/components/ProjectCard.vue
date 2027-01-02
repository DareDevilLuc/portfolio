<script setup lang="ts">
import type { Project } from '@/composables/projects'

defineProps<{
  project: Project
}>()

</script>

<template>
  <article class="projects-card">
    <img :src="project.image" class="project-image">
    <div class="project-body">
      <h3 class="project-title">{{project.title}}</h3>
      <p class="project-description">{{project.description}}</p>
      <div class="project-tags-links">

        <div class="project-tags">

          <li v-for="tag in project.tags" :key="tag.name" class="tag">
            <i :class="tag.icon"></i>
          </li>

        </div>

        <div class="project-links">
          <a v-if="project.link.github" :href="project.link.github" target="_blank" style="text-decoration: none; color: inherit;">
            <div class="link-github" >
              <i class="devicon-github-original"></i> <span>Github</span>
            </div>
          </a>
          <a  v-if="project.link.vercel" :href="project.link.vercel" target="_blank" style="text-decoration: none; color: inherit;">
            <div class="link-vercel">
              <i class="devicon-vercel-original"></i> <span>Vercel</span>
            </div>
          </a>
          <a v-if="project.link.itch" :href="project.link.itch" target="_blank" style="text-decoration: none; color: inherit;">
            <div class="link-itch">
              <span>Play the game</span>
            </div>
          </a>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.projects-card {
  display: flex;
  flex-direction: column;
  border: 1px solid #C678DD;
  border-radius: 16px;
  min-height: 25rem;
  padding: 0.5rem;
  box-shadow: rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.projects-card:hover{
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.project-links{
  display: flex;
  gap: 1rem;
  width: fit-content;
}

.link-itch {
  background-color: #985caa;
  padding: 0.5rem;
  border-radius: 25px;
  border-color: gray;
  border-style: solid;
  border-width: 1px;
  cursor: pointer;
  transition: 0.25s ease;
}

.link-github{
  background-color: #24292F;
  padding: 0.5rem;
  border-radius: 25px;
  border-color: gray;
  border-style: solid;
  border-width: 1px;
  cursor: pointer;
  transition: 0.25s ease;
}

.link-vercel{
  background-color: #171717;
  padding: 0.5rem;
  border-radius: 25px;
  border-color: gray;
  border-style: solid;
  border-width: 1px;
  cursor: pointer;
  transition: 0.25s ease;
}

.link-github:hover , .link-vercel:hover, .link-itch:hover{
  background-color: #A78BFA;
}

.tag{
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  border-color: gray;
  border-style: solid;
  border-width: 1px;
  background: black;
}

.tag + .tag {
  margin-left: -1rem;
}

.tag i{
  font-size: 1.5rem;
}

.project-title {
  font-size: 1.9rem;
  margin: 0;
}

.project-description {
  margin-top: 0.5rem;
  font-size: 1rem;
  color: #9ea1ba;
}

.project-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  color: white;
  padding: 1rem;
}

.project-tags-links {
  display: flex;
  list-style: none;
  flex: 1;
  margin-top: auto;
  gap: 1rem;
  align-items: flex-end;
  justify-content: space-between;
}

.project-tags {
  display: flex;
  list-style: none;
  margin: 0;
}

.project-image{
  width: 100%;
  min-height: 15rem;
  max-height: 15rem;
  border-radius: 16px;
  display: block;
}
</style>
