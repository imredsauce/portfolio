<script setup>
import { ref, watch } from "vue";
import Landscape from "./Landscape.vue";
import Projects from "./Projects.vue";
const dark = ref(false);
try {
  dark.value = localStorage.theme === "dark";
} catch {}
watch(
  dark,
  (value) => {
    document.body.classList.toggle("dark", value);
    try {
      localStorage.theme = value ? "dark" : "light";
    } catch {}
  },
  { immediate: true },
);
</script>
<template>
  <svg class="defs" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="alien" viewBox="0 0 13 11">
      <path
        fill="currentColor"
        fill-rule="evenodd"
        d="M2 0h1v1H2zm8 0h1v1h-1zM3 1h1v1H3zm6 0h1v1H9zM2 3h2V2h5v1h2v1h1v1h1v4h-2V7h-1v2H3V7H2v2H0V5h1V4h1zm1 2v2h2V5zm5 0v2h2V5zM2 9h1v1h2v1H2zm8 0h1v2H8v-1h2z"
      />
    </symbol>
    <symbol id="mail" viewBox="0 0 24 24">
      <rect x="2" y="4.5" width="20" height="15" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </symbol>
    <symbol id="arrow" viewBox="0 0 24 24">
      <path d="M5 19 19 5M5 5h14v14" />
    </symbol>
  </svg>
  <main>
    <section id="home">
      <Landscape :night="dark" />
      <header class="wrap">
        <a class="brand" href="#home"
          ><svg><use href="#alien" /></svg>Red<span>.dev</span></a
        >
        <nav aria-label="Main">
          <a href="#home" aria-current="location">Home</a
          ><a href="#projects">Projects</a><a href="#about">About</a
          ><a href="#contact">Contact</a>
        </nav>
        <button
          id="theme"
          @click="dark = !dark"
          :aria-label="dark ? 'Switch to light theme' : 'Switch to dark theme'"
        >
          <svg v-if="dark" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
            />
          </svg>
          <svg v-else viewBox="0 0 24 24">
            <path d="M21 14A9.5 9.5 0 0 1 10 3 9.5 9.5 0 1 0 21 14Z" />
          </svg>
        </button>
      </header>
      <div class="wrap intro">
        <h1>Hi, I’m <span>Red</span><i aria-hidden="true">!</i></h1>
        <h2>Senior Web Developer</h2>
        <p>
          I build apps with <b>Vue.js</b>, <b>PHP</b>, and <b>Laravel</b>.
          I also design and integrate <b>REST APIs</b>.
        </p>
        <div class="actions">
          <a class="primary" href="#projects"
            >View projects
            <svg viewBox="0 0 24 24"><path d="M12 3v17m-7-7 7 7 7-7" /></svg></a
          ><a href="#contact"
            ><svg><use href="#mail" /></svg>Get in touch</a
          >
        </div>
      </div>
    </section>
    <Projects />
    <section class="wrap block" id="about">
      <div>
        <h2><span aria-hidden="true">02 /</span> About me</h2>
        <p>
          I’m Red, a senior web developer with experience building financial
          software, merchant tools, and hotel booking systems.
        </p>
        <h3>Finance experience</h3>
        <p>
          I’ve worked on core banking, loan management, and rates management
          systems. I’m currently building a payment aggregator that connects
          applications like Pay Parking to payment services through REST APIs.
        </p>
      </div>
      <dl>
        <div>
          <dt>Frontend</dt>
          <dd>Vue.js · Vuetify · Inertia</dd>
        </div>
        <div>
          <dt>Backend</dt>
          <dd>Laravel · PHP · MySQL</dd>
        </div>
        <div>
          <dt>Infrastructure &amp; tools</dt>
          <dd>Docker · Linux CLI · AWS (basic)</dd>
        </div>
        <div>
          <dt>REST APIs</dt>
          <dd>Design · Development · Integration</dd>
        </div>
        <div>
          <dt>API integrations</dt>
          <dd class="providers">
            I’ve integrated APIs from UnionBank, AllBank, Maya, Xendit,
            PayMongo, GCash, and Starpay.
          </dd>
        </div>
      </dl>
    </section>
    <section id="contact">
      <div class="wrap block">
        <h2><span aria-hidden="true">03 /</span> Get in touch</h2>
        <a href="mailto:imredabiera@gmail.com"
          >imredabiera@gmail.com <svg><use href="#arrow" /></svg
        ></a>
        <a href="tel:+639167608196"
          >+63 916 760 8196 <svg><use href="#arrow" /></svg
        ></a>
      </div>
    </section>
  </main>
  <footer class="wrap">
    <a class="brand" href="#home"
      ><svg><use href="#alien" /></svg>Red<span>.dev</span></a
    ><a href="#home">Back to top ↑</a>
  </footer>
</template>
