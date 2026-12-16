<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { homeCopy, type Locale } from '~/data/homepage'

const locale = ref<Locale>('en')
const activeAnchor = ref('home')
const syncActiveAnchor = () => { activeAnchor.value = window.location.hash.slice(1) || 'home' }
onMounted(() => { syncActiveAnchor(); window.addEventListener('hashchange', syncActiveAnchor) })
onUnmounted(() => window.removeEventListener('hashchange', syncActiveAnchor))
const copy = computed(() => homeCopy[locale.value])
const sections = computed(() => [
  { id: 'work', title: copy.value.work, note: copy.value.workNote, number: '01' },
  { id: 'experience', title: copy.value.experience, note: copy.value.experienceNote, number: '02' },
  { id: 'about', title: copy.value.about, note: copy.value.aboutNote, number: '03' },
  { id: 'contact', title: copy.value.contact, note: copy.value.contactNote, number: '04' },
])

useHead({ htmlAttrs: { lang: computed(() => locale.value) } })
useSeoMeta({ title: 'Renato Oliveira — Full Stack Developer', description: computed(() => copy.value.subtitle) })
</script>

<template>
  <main class="home">
    <div class="intro-viewport">
    <header class="site-header">
      <BaseContainer>
        <div class="header-inner">
          <div class="header-brand">
            <a class="monogram" href="#home" aria-label="Renato Oliveira — Home">RO<span>.</span></a>
            <div class="header-meta" aria-hidden="true">FULL STACK<br>DEVELOPER</div>
          </div>
          <nav class="site-nav" aria-label="Primary navigation">
            <a v-for="(item, index) in copy.nav" :key="index" :href="index === 0 ? '#home' : `#${['', 'work', 'about', 'contact'][index]}`" :aria-current="activeAnchor === ['home', 'work', 'about', 'contact'][index] ? 'location' : undefined">{{ item }}</a>
          </nav>
          <div class="header-utility">
            <div class="language-switch" aria-label="Language">
              <button type="button" :aria-pressed="locale === 'en'" @click="locale = 'en'">EN</button>
              <span aria-hidden="true">/</span>
              <button type="button" :aria-pressed="locale === 'pt-BR'" @click="locale = 'pt-BR'">PT-BR</button>
            </div>
            <span class="header-motto" aria-hidden="true">INVESTIGATING &amp;<br>SOLVING SYSTEMS</span>
          </div>
        </div>
      </BaseContainer>
    </header>

    <section id="home" class="hero" aria-labelledby="hero-title">
      <BaseContainer class="hero-container">
        <div class="hero-grid">
          <div class="hero-copy">
            <VictorianPlaqueBadge :label="copy.role" variant="hero" />
            <h1 id="hero-title">Renato Oliveira<span>.</span></h1>
            <p class="hero-subtitle">{{ copy.subtitle }}</p>
            <p class="hero-intro">{{ copy.intro }}</p>
            <div class="hero-actions">
              <BaseLink class="hero-primary" to="#work">{{ copy.workCta }} <span aria-hidden="true">↗</span></BaseLink>
              <BaseButton variant="secondary" disabled>{{ copy.cv }}</BaseButton>
            </div>
            <p class="cv-note">{{ copy.cvNote }}</p>
          </div>

          <div class="investigation" aria-hidden="true">
            <div class="investigation-grid" />
            <div class="folio folio-back"><span>01 / SYSTEMS</span><i /><i /><i /></div>
            <div class="folio folio-front">
              <span class="folio-title">{{ copy.architecture }}</span>
              <div class="diagram">
                <div class="diagram-node diagram-top">{{ copy.interface }}</div>
                <div class="diagram-branch"><span /><span /><span /></div>
                <div class="diagram-bottom"><div class="diagram-node">{{ copy.services }}</div><div class="diagram-node">{{ copy.data }}</div></div>
              </div>
              <div class="folio-lines"><i /><i /><i /></div>
            </div>
            <div class="lens"><div class="lens-inner">{ }<br>0 1 0 1</div></div>
            <div class="seal">RO<br><small>SYS</small></div>
          </div>
        </div>
        <div class="hero-meta" role="group" aria-label="Portfolio metadata">
          <VictorianPlaqueBadge label="PORTFOLIO — 2026" variant="compact" />
          <span>RO / SYSTEMS</span>
        </div>
      </BaseContainer>
      <VictorianCornerOrnament position="top-left" />
      <VictorianCornerOrnament position="top-right" />
      <VictorianCornerOrnament position="bottom-left" />
      <VictorianCornerOrnament position="bottom-right" />
    </section>
    </div>

    <BaseContainer>
      <section v-for="section in sections" :id="section.id" :key="section.id" class="home-section" :aria-labelledby="`${section.id}-title`">
        <p class="section-index">{{ section.number }} / {{ copy.pending }}</p>
        <div><h2 :id="`${section.id}-title`">{{ section.title }}</h2><p>{{ section.note }}</p></div>
      </section>
      <footer class="site-footer"><span>RO.</span><span>Renato Oliveira</span></footer>
    </BaseContainer>
  </main>
</template>

<style scoped>
.home{background:var(--surface-page);color:var(--content-primary)}
.intro-viewport{min-height:100svh;display:grid;grid-template-rows:auto minmax(0,1fr)}
.site-header{border-top:1px solid var(--border-subtle);border-bottom:1px solid var(--brand-stone);background:var(--surface-raised)}
.header-inner{min-height:78px;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:var(--space-6)}
.header-brand,.header-utility{display:flex;align-items:center;min-width:0}
.header-brand{gap:var(--space-4)}
.header-utility{justify-self:end;gap:var(--space-6)}
.monogram{font:400 2.25rem/1 var(--font-family-display);color:var(--action-primary);text-decoration:none;white-space:nowrap}.monogram span,h1 span{color:var(--action-primary)}
.header-meta,.header-motto,.language-switch,.section-index,.cv-note,.folio,.seal{font-family:var(--font-family-mono)}
.header-meta{font-size:var(--type-label);line-height:1.3;color:var(--content-secondary);border-left:1px solid var(--border-subtle);padding-left:var(--space-3)}
.site-nav{display:flex;align-items:center;gap:var(--space-6)}.site-nav a{position:relative;display:inline-flex;align-items:center;min-height:44px;color:var(--content-primary);font-family:var(--font-family-display);font-size:1.05rem;text-decoration:none;white-space:nowrap}.site-nav a:not(:last-child)::after{content:"·";position:absolute;right:calc(-1 * var(--space-3) - 2px);color:var(--brand-stone);pointer-events:none}.site-nav a[aria-current],.site-nav a:hover{color:var(--content-primary)}.site-nav a[aria-current]::before,.site-nav a:hover::before{content:"";position:absolute;right:0;bottom:2px;left:0;height:1px;background:var(--action-primary)}
.language-switch{display:flex;align-items:center;gap:var(--space-1);color:var(--content-secondary);font-size:var(--type-label);white-space:nowrap}.language-switch button{min-width:44px;min-height:44px;color:var(--content-secondary);cursor:pointer}.language-switch button[aria-pressed=true]{color:var(--content-primary);text-decoration:underline;text-decoration-color:var(--action-primary);text-underline-offset:6px}
.header-motto{position:relative;min-width:9.75rem;padding:var(--space-2) var(--space-3);color:var(--content-secondary);font-size:var(--type-label);line-height:1.3}.header-motto::before,.header-motto::after{content:"";position:absolute;top:0;bottom:0;width:5px;border-block:1px solid var(--brand-stone)}.header-motto::before{left:0;border-left:1px solid var(--brand-stone)}.header-motto::after{right:0;border-right:1px solid var(--brand-stone)}
.hero{position:relative;display:flex;overflow:hidden;background:radial-gradient(circle at 88% 45%,color-mix(in srgb,var(--brand-stone) 14%,transparent),transparent 36%),var(--surface-page)}
.hero-container{display:flex;flex-direction:column;align-self:stretch;min-width:0;padding-block:var(--space-8) calc(var(--space-8) + 3rem)}
.hero-grid{position:relative;z-index:1;display:grid;flex:1;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:var(--space-8);min-width:0;padding-block:var(--space-8)}
.hero-meta{position:relative;z-index:1;display:flex;flex-direction:row-reverse;align-items:center;justify-content:space-between;gap:var(--space-4);color:var(--content-secondary);font-family:var(--font-family-mono);font-size:var(--type-label);letter-spacing:var(--tracking-label)}
.hero-copy{max-width:620px;min-width:0}
h1{margin-block:var(--space-6) var(--space-2);font-family:var(--font-family-display);font-size:clamp(3.25rem,4.1vw,4.25rem);font-weight:400;line-height:1;letter-spacing:-.035em;white-space:nowrap}.hero-subtitle{font-family:var(--font-family-display);font-style:italic;font-size:clamp(1.4rem,1.85vw,1.8rem);line-height:1.2}.hero-intro{max-width:45ch;margin-top:var(--space-4);color:var(--content-secondary);font-size:var(--type-body);line-height:var(--line-height-body)}
.hero-actions{display:flex;flex-wrap:wrap;gap:var(--space-3);margin-top:var(--space-8)}.hero-primary{display:inline-flex;align-items:center;justify-content:center;gap:var(--space-3);min-height:44px;padding:var(--space-3) var(--space-4);border:1px solid var(--action-primary);background:var(--action-primary);color:var(--action-on-primary);font-size:var(--type-small);font-weight:500;text-decoration:none}.hero-primary:hover{background:var(--action-primary-hover);color:var(--action-on-primary)}.cv-note{margin-top:var(--space-3);color:var(--content-secondary);font-size:var(--type-label)}
.investigation{position:relative;width:100%;aspect-ratio:1.1;max-height:520px}.investigation-grid{position:absolute;inset:7%;background-image:linear-gradient(to right,var(--border-subtle) 1px,transparent 1px),linear-gradient(to bottom,var(--border-subtle) 1px,transparent 1px);background-size:38px 38px;mask-image:radial-gradient(circle,black 30%,transparent 75%)}
.folio{position:absolute;border:1px solid var(--brand-stone);background:var(--surface-raised);box-shadow:0 18px 42px color-mix(in srgb,var(--brand-paper) 70%,transparent)}.folio-back{inset:16% 9% 19% 20%;transform:rotate(5deg);padding:var(--space-4);color:var(--content-secondary);font-size:var(--type-label)}.folio-back i,.folio-lines i{display:block;height:1px;background:var(--brand-stone);margin-top:var(--space-4)}.folio-back i:nth-child(2),.folio-lines i:nth-child(2){width:75%}.folio-back i:nth-child(3),.folio-lines i:nth-child(3){width:55%}.folio-front{inset:19% 15% 18% 13%;padding:var(--space-6);outline:1px solid var(--brand-stone);outline-offset:-7px}.folio-title{color:var(--content-secondary);font-size:var(--type-label);letter-spacing:var(--tracking-label);text-transform:uppercase}.diagram{margin:var(--space-8) auto var(--space-4);max-width:300px;text-align:center}.diagram-node{border:1px solid var(--action-primary);padding:var(--space-2);font-size:var(--type-label);color:var(--content-primary);text-transform:uppercase}.diagram-top{max-width:140px;margin:auto}.diagram-branch{display:flex;justify-content:center;height:48px}.diagram-branch span{width:1px;background:var(--brand-stone)}.diagram-branch span:first-child{transform:rotate(35deg);transform-origin:top}.diagram-branch span:last-child{transform:rotate(-35deg);transform-origin:top}.diagram-bottom{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-4)}.lens{position:absolute;left:0;bottom:13%;width:138px;aspect-ratio:1;border:8px solid var(--brand-stone);border-radius:50%;background:radial-gradient(circle,var(--surface-raised),var(--surface-page));box-shadow:0 0 0 2px var(--action-primary);transform:rotate(-22deg)}.lens::after{content:'';position:absolute;top:100%;left:50%;width:16px;height:85px;background:var(--brand-stone);border:2px solid var(--action-primary);transform:translateX(-50%)}.lens-inner{display:grid;place-items:center;height:100%;font-size:var(--type-caption);color:var(--action-primary);text-align:center}.seal{position:absolute;top:8%;right:4%;display:grid;place-items:center;width:76px;aspect-ratio:1;border:2px double var(--action-primary);border-radius:50%;color:var(--action-primary);font-size:var(--type-small);text-align:center;transform:rotate(12deg)}.seal small{font-size:var(--type-label)}.home-section{display:grid;grid-template-columns:minmax(150px,1fr) minmax(0,2fr);gap:var(--space-8);border-bottom:1px solid var(--border-subtle);padding-block:var(--space-16)}.section-index{color:var(--action-primary);font-size:var(--type-label);letter-spacing:var(--tracking-label);text-transform:uppercase}.home-section h2{font:400 var(--type-h2)/var(--line-height-heading) var(--font-family-display)}.home-section p:last-child{margin-top:var(--space-3);color:var(--content-secondary)}.site-footer{display:flex;justify-content:space-between;padding-block:var(--space-8);color:var(--content-secondary);font-family:var(--font-family-mono);font-size:var(--type-label)}
@media(min-width:901px) and (max-height:780px){.hero-container{padding-block:var(--space-4) calc(var(--space-4) + 3rem)}.hero-grid{padding-block:var(--space-2)}.investigation{max-height:min(52svh,400px)}}
@media(max-width:1100px){.header-motto{display:none}}
@media(max-width:900px){.header-meta{display:none}.hero-grid{grid-template-columns:1fr;gap:var(--space-6)}.investigation{max-width:600px;margin:auto}.hero-copy{max-width:700px}h1{white-space:normal}}
@media(max-width:600px){.header-inner{grid-template-columns:1fr auto;gap:0}.site-nav{grid-column:1/-1;grid-row:2;justify-content:space-between;gap:var(--space-2);border-top:1px solid var(--border-subtle)}.site-nav a{font-size:.95rem}.site-nav a:not(:last-child)::after{right:calc(-1 * var(--space-2) - 2px)}.header-utility{grid-column:2;grid-row:1}.hero-container{padding-block:var(--space-6)}.hero-grid{padding-block:var(--space-6);gap:var(--space-4)}h1{font-size:clamp(2.3rem,9.3vw,3.4rem);overflow-wrap:anywhere}.hero-actions{flex-direction:column;align-items:stretch}.hero-actions>*{width:100%}.investigation{aspect-ratio:1;max-height:380px}.lens{width:90px}.folio-front{padding:var(--space-4)}.folio-title{font-size:.55rem}.diagram{margin:var(--space-4) auto}.diagram-branch{height:32px}.hero-meta{flex-direction:column;align-items:center;text-align:center}.home-section{grid-template-columns:1fr;gap:var(--space-3);padding-block:var(--space-12)}}
@media(prefers-reduced-motion:reduce){.hero-primary,.site-nav a{scroll-behavior:auto}}
</style>
