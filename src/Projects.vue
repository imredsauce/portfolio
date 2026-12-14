<script setup>
import { ref, nextTick } from "vue";
import { projects } from "./projects.js";
import ProjectArt from "./ProjectArt.vue";

const modal = ref(null);
const selected = ref(null);
async function open(project) {
  selected.value = project;
  await nextTick();
  modal.value.showModal();
}
</script>
<template>
  <section class="wrap block" id="projects">
    <h2><span aria-hidden="true">01 /</span> Selected projects</h2>
    <div id="cards">
      <button
        v-for="(project, index) in projects"
        :key="project.name"
        class="card"
        aria-haspopup="dialog"
        @click="open(project)"
      >
        <ProjectArt :index="index" />
        <span class="row"
          >{{ project.name }}<svg><use href="#arrow" /></svg
        ></span>
        <span class="stack">{{ project.stack }}</span>
      </button>
    </div>
    <dialog ref="modal" aria-labelledby="title" @click.self="modal.close()">
      <button aria-label="Close project" id="close" @click="modal.close()">
        ×
      </button>
      <article v-if="selected">
        <img
          class="art"
          :src="selected.art"
          :alt="selected.name + ' interface illustration'"
        />
        <h2 id="title">{{ selected.name }}</h2>
        <div class="stack">{{ selected.stack }}</div>
        <p>{{ selected.summary }}</p>
        <p>{{ selected.detail }}</p>
      </article>
    </dialog>
  </section>
</template>
