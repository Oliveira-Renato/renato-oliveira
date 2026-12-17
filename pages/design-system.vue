<script setup lang="ts">
const palette = [
  { name: 'Charcoal', hex: '#0D0E10', token: '--brand-paper', use: 'Fundo principal' },
  { name: 'Parchment', hex: '#E8DEC8', token: '--brand-ink', use: 'Texto principal' },
  { name: 'Aged brass', hex: '#C89B54', token: '--brand-navy', use: 'Ações, links e bordas de controle' },
  { name: 'Editorial brass', hex: '#B58945', token: '--brand-copper', use: 'Acentos pontuais' },
  { name: 'Frame', hex: '#5A492E', token: '--brand-stone', use: 'Molduras e linhas finas' },
]

const functionalColors = [
  { name: 'Success', hex: '#8FB99A', token: '--status-success' },
  { name: 'Warning', hex: '#D6AE6C', token: '--status-warning' },
  { name: 'Error', hex: '#E49A91', token: '--status-error' },
]

const spacingSamples = [
  { token: '--space-1', label: '1', value: '4 px' },
  { token: '--space-2', label: '2', value: '8 px' },
  { token: '--space-3', label: '3', value: '12 px' },
  { token: '--space-4', label: '4', value: '16 px' },
  { token: '--space-6', label: '6', value: '24 px' },
  { token: '--space-8', label: '8', value: '32 px' },
]

useSeoMeta({
  title: 'Design System — Renato Oliveira',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <main class="showcase-page">
    <BaseContainer>
      <header class="showcase-header">
        <div class="showcase-header__topline">
          <span class="showcase-label">Renato Oliveira</span>
          <span class="showcase-label">UI reference / 01</span>
        </div>
        <p class="showcase-overline">Brand system</p>
        <h1 class="showcase-title">Victorian Deduction</h1>
        <p class="showcase-intro">
          A visual reference for the brand palette, typography and foundational interface components.
        </p>
      </header>

      <nav class="showcase-index" aria-label="Sections in this design system reference">
        <a href="#brand">01 / Brand</a>
        <a href="#type">02 / Typography</a>
        <a href="#buttons">03 / Buttons</a>
        <a href="#links">04 / Links</a>
        <a href="#cards">05 / Cards</a>
        <a href="#forms">06 / Forms</a>
        <a href="#layout">07 / Layout</a>
        <a href="#plaques">08 / Plaques</a>
        <a href="#book-home">09 / Book home</a>
      </nav>

      <section id="brand" class="showcase-section" aria-labelledby="brand-heading">
        <div class="showcase-section__heading">
          <p class="showcase-overline">01 / Identity</p>
          <h2 id="brand-heading" class="showcase-section__title">Color, with purpose.</h2>
          <p class="showcase-description">
            Charcoal sets the scene, parchment carries the reading, and aged brass marks interaction.
          </p>
        </div>

        <div class="showcase-section__content">
          <h3 class="showcase-subheading">Primary and secondary palette</h3>
          <ul class="palette-grid">
            <li v-for="color in palette" :key="color.name" class="palette-item">
              <span
                class="palette-item__swatch"
                :style="{ backgroundColor: `var(${color.token})` }"
                aria-hidden="true"
              />
              <div class="palette-item__details">
                <div class="palette-item__name-row">
                  <span class="palette-item__name">{{ color.name }}</span>
                  <code>{{ color.hex }}</code>
                </div>
                <p>{{ color.use }}</p>
              </div>
            </li>
          </ul>

          <h3 class="showcase-subheading showcase-subheading--spaced">Functional colors</h3>
          <ul class="functional-list">
            <li v-for="color in functionalColors" :key="color.name" class="functional-item">
              <span
                class="functional-item__swatch"
                :style="{ backgroundColor: `var(${color.token})` }"
                aria-hidden="true"
              />
              <span class="functional-item__name">{{ color.name }}</span>
              <code>{{ color.hex }}</code>
            </li>
          </ul>
          <p class="showcase-note">
            Status color is paired with a label. Dark brass is reserved for accents, not essential small text.
          </p>
        </div>
      </section>

      <section id="book-home" class="showcase-section" aria-labelledby="book-home-heading">
        <div class="showcase-section__heading">
          <p class="showcase-overline">09 / Home composition</p>
          <h2 id="book-home-heading" class="showcase-section__title">The open book.</h2>
          <p class="showcase-description">Warm paper carries the introduction on the left; the architecture dossier occupies the right page. Content remains HTML and the illustration is decorative.</p>
        </div>
        <div class="showcase-section__content">
          <div class="book-preview" aria-label="Open book home composition preview">
            <div class="book-preview__copy"><span>FULL STACK DEVELOPER</span><strong>Renato Oliveira.</strong><small>Thoughtful software, built from end to end.</small></div>
            <img src="/images/system-dossier.png" alt="" loading="lazy" width="1493" height="1024">
          </div>
          <p class="showcase-note">Home colors: ink #211C16, supporting text #4D4338, action #4B3725, paper #F7EFD9. The layout stacks on narrow screens.</p>
        </div>
      </section>

      <section id="type" class="showcase-section" aria-labelledby="type-heading">
        <div class="showcase-section__heading">
          <p class="showcase-overline">02 / Typography</p>
          <h2 id="type-heading" class="showcase-section__title">Three voices. One hierarchy.</h2>
          <p class="showcase-description">
            Libre Baskerville sets editorial emphasis, Geist keeps interfaces readable, and IBM Plex Mono labels technical detail.
          </p>
        </div>

        <div class="showcase-section__content type-samples">
          <div class="type-sample">
            <p class="showcase-label">Display / Libre Baskerville 400</p>
            <p class="type-sample__display">Thoughtful by design.</p>
          </div>
          <div class="type-sample type-sample--hierarchy">
            <p class="showcase-label">Heading hierarchy / Libre Baskerville</p>
            <p class="type-sample__h1">Heading one</p>
            <p class="type-sample__h2">Heading two</p>
            <p class="type-sample__h3">Heading three</p>
          </div>
          <div class="type-sample">
            <p class="showcase-label">Body / Geist Sans 400</p>
            <p class="type-sample__body">
              Clear, comfortable text for longer reading. Use regular weight for paragraphs and stronger weights only when hierarchy needs them.
            </p>
          </div>
          <div class="type-sample">
            <p class="showcase-label">Secondary / Geist Sans 400</p>
            <p class="type-sample__secondary">
              Supporting information remains legible on the dark surface, with hierarchy created through size and placement.
            </p>
          </div>
          <div class="type-sample">
            <p class="showcase-label">Technical label / IBM Plex Mono 500</p>
            <p class="type-sample__technical">BUILD STATUS&nbsp;&nbsp;·&nbsp;&nbsp;STABLE</p>
            <p class="type-sample__metadata">Nuxt 3 / Vue 3 / TypeScript</p>
          </div>
        </div>
      </section>

      <section id="buttons" class="showcase-section" aria-labelledby="buttons-heading">
        <div class="showcase-section__heading">
          <p class="showcase-overline">03 / Buttons</p>
          <h2 id="buttons-heading" class="showcase-section__title">Clear actions.</h2>
          <p class="showcase-description">
            Action buttons and action links share the ornate frame. Primary and secondary variants keep their states and keyboard focus visible.
          </p>
        </div>

        <div class="showcase-section__content">
          <div class="component-samples ornate-samples">
            <div class="component-sample">
              <p class="showcase-label">Primary</p>
              <OrnateButton>Primary action</OrnateButton>
            </div>
            <div class="component-sample">
              <p class="showcase-label">Secondary</p>
              <OrnateButton variant="secondary">Secondary action</OrnateButton>
            </div>
            <div class="component-sample">
              <p class="showcase-label">Action link</p>
              <OrnateButton to="#links">View links <AppIcon name="arrow-up-right" :size="14" /></OrnateButton>
            </div>
            <div class="component-sample">
              <p class="showcase-label">Parchment action</p>
              <ParchmentButton to="#links">Explore work <AppIcon name="arrow-up-right" :size="14" /></ParchmentButton>
            </div>
            <div class="component-sample">
              <p class="showcase-label">Parchment unavailable</p>
              <ParchmentButton variant="secondary" disabled>CV PDF coming soon</ParchmentButton>
            </div>
            <div class="component-sample">
              <p class="showcase-label">Disabled</p>
              <OrnateButton variant="secondary" disabled>Unavailable</OrnateButton>
            </div>
          </div>
          <p class="showcase-note">Tab to a button to inspect its focus ring. Hover over enabled buttons to see their pointer state.</p>
        </div>
      </section>

      <section id="links" class="showcase-section" aria-labelledby="links-heading">
        <div class="showcase-section__heading">
          <p class="showcase-overline">04 / Links</p>
          <h2 id="links-heading" class="showcase-section__title">Underlined by default.</h2>
          <p class="showcase-description">
            Underlines preserve link recognition without relying on color alone. External destinations stay in the current tab.
          </p>
        </div>

        <div class="showcase-section__content link-samples">
          <p><BaseLink to="#type">Default internal link</BaseLink></p>
          <p><BaseLink to="#links">Hover or focus this link</BaseLink></p>
          <p>
            <BaseLink to="https://example.com" external>
              External link example <span aria-hidden="true">↗</span>
            </BaseLink>
          </p>
        </div>
      </section>

      <section id="cards" class="showcase-section" aria-labelledby="cards-heading">
        <div class="showcase-section__heading">
          <p class="showcase-overline">05 / Cards</p>
          <h2 id="cards-heading" class="showcase-section__title">Quiet structure.</h2>
          <p class="showcase-description">
            Raised charcoal surfaces use a fine frame line and a small radius. Elevation is not applied by default.
          </p>
        </div>

        <div class="showcase-section__content card-samples">
          <BaseCard>
            <p class="showcase-label">Standard card</p>
            <h3 class="card-sample__title">A simple content surface</h3>
            <p class="card-sample__body">The existing BaseCard provides structure without adding a visual treatment of its own.</p>
          </BaseCard>

          <BaseCard>
            <p class="showcase-label">Technical metadata</p>
            <h3 class="card-sample__title">System details</h3>
            <dl class="metadata-list">
              <div><dt>Framework</dt><dd>Nuxt 3</dd></div>
              <div><dt>Interface</dt><dd>Vue 3</dd></div>
              <div><dt>Language</dt><dd>TypeScript</dd></div>
            </dl>
          </BaseCard>

          <p class="showcase-note card-samples__note">
            BaseCard is not clickable by design. Place a BaseLink or BaseButton inside it when an action is needed.
          </p>
        </div>
      </section>

      <section id="forms" class="showcase-section" aria-labelledby="forms-heading">
        <div class="showcase-section__heading">
          <p class="showcase-overline">06 / Forms</p>
          <h2 id="forms-heading" class="showcase-section__title">Labels first.</h2>
          <p class="showcase-description">
            Native controls use associated labels, a discernible brass border and the shared focus ring. Placeholder text supplements its label.
          </p>
        </div>

        <div class="showcase-section__content form-samples">
          <div class="form-sample">
            <label class="form-label" for="showcase-name">Text input</label>
            <input
              id="showcase-name"
              class="form-control"
              name="name"
              type="text"
              placeholder="A short example"
            >
          </div>
          <div class="form-sample">
            <label class="form-label" for="showcase-message">Textarea</label>
            <textarea
              id="showcase-message"
              class="form-control"
              name="message"
              placeholder="Write a few words…"
            />
          </div>
          <div class="form-sample">
            <label class="form-label" for="showcase-disabled">Disabled field</label>
            <input
              id="showcase-disabled"
              class="form-control"
              type="text"
              value="Unavailable in this example"
              disabled
            >
          </div>
          <p class="showcase-note">Use Tab to inspect focus treatment. The visible label remains present when placeholder text disappears.</p>
        </div>
      </section>

      <section id="layout" class="showcase-section" aria-labelledby="layout-heading">
        <div class="showcase-section__heading">
          <p class="showcase-overline">07 / Layout</p>
          <h2 id="layout-heading" class="showcase-section__title">Space to read.</h2>
          <p class="showcase-description">
            Content widths and spacing come from shared layout tokens. Fluid gutters keep the same structure comfortable on smaller screens.
          </p>
        </div>

        <div class="showcase-section__content layout-samples">
          <div class="container-samples">
            <div class="container-sample container-sample--reading">
              <span>Reading measure</span>
              <code>46 rem</code>
            </div>
            <div class="container-sample container-sample--wide">
              <span>Wide container</span>
              <code>76 rem</code>
            </div>
          </div>

          <div class="spacing-samples">
            <div v-for="sample in spacingSamples" :key="sample.token" class="spacing-sample">
              <code>{{ sample.token }}</code>
              <span class="spacing-sample__bar" :style="{ width: `var(${sample.token})` }" aria-hidden="true" />
              <span>{{ sample.value }}</span>
            </div>
          </div>

          <div class="border-samples">
            <div class="border-sample">
              <span>Subtle divider</span>
              <hr>
            </div>
            <div class="border-sample">
              <span>Control boundary</span>
              <div class="border-sample__control">Brass / 1 px</div>
            </div>
          </div>
        </div>
      </section>

      <section id="plaques" class="showcase-section" aria-labelledby="plaques-heading">
        <div class="showcase-section__heading">
          <p class="showcase-overline">08 / Ornament</p>
          <h2 id="plaques-heading" class="showcase-section__title">Plaques with real text.</h2>
          <p class="showcase-description">
            The PNG supplies the ornamental frame; the label remains selectable HTML text. Both variants follow their content width.
          </p>
        </div>
        <div class="showcase-section__content plaque-examples">
          <div>
            <p class="showcase-label">Hero / EN</p>
            <VictorianPlaqueBadge label="FULL STACK DEVELOPER" variant="hero" />
          </div>
          <div>
            <p class="showcase-label">Hero / PT-BR</p>
            <VictorianPlaqueBadge label="DESENVOLVEDOR FULL STACK" variant="hero" lang="pt-BR" />
          </div>
          <div>
            <p class="showcase-label">Compact / metadata</p>
            <VictorianPlaqueBadge label="PORTFOLIO — 2026" variant="compact" />
          </div>
        </div>
      </section>

      <footer class="showcase-footer">
        <span class="showcase-label">End of reference</span>
        <span class="showcase-label">Victorian Deduction / Renato Oliveira</span>
      </footer>
    </BaseContainer>
  </main>
</template>

<style scoped>
.plaque-examples {
  display: grid;
  justify-items: start;
  gap: var(--space-6);
}

.plaque-examples .showcase-label {
  display: block;
  margin-block-end: var(--space-2);
}

.showcase-page {
  padding-block: var(--space-8) var(--space-24);
}

.showcase-header {
  padding-block-end: var(--space-12);
}

.showcase-header__topline,
.showcase-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2) var(--space-6);
  border-block-end: var(--border-width-standard) solid var(--border-subtle);
  padding-block-end: var(--space-3);
}

.showcase-overline,
.showcase-label {
  color: var(--content-primary);
  font-family: var(--font-family-mono);
  font-size: var(--type-label);
  font-weight: var(--weight-medium);
  letter-spacing: var(--tracking-label);
  line-height: var(--line-height-label);
  text-transform: uppercase;
}

.showcase-overline {
  margin-block-start: var(--space-12);
  margin-block-end: var(--space-3);
}

.showcase-title {
  max-width: 16ch;
  color: var(--content-primary);
  font-family: var(--font-family-display);
  font-size: var(--type-display);
  font-weight: var(--weight-regular);
  line-height: var(--line-height-display);
}

.showcase-intro {
  max-width: var(--size-container-reading);
  margin-block-start: var(--space-4);
  color: var(--content-primary);
  font-size: var(--type-body-large);
  line-height: var(--line-height-body);
}

.showcase-index {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-6);
  border-block: var(--border-width-standard) solid var(--border-subtle);
  padding-block: var(--space-4);
}

.showcase-index a {
  color: var(--action-primary);
  font-family: var(--font-family-mono);
  font-size: var(--type-label);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.showcase-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
  gap: var(--space-8);
  border-block-end: var(--border-width-standard) solid var(--border-subtle);
  padding-block: var(--space-16);
  scroll-margin-block-start: var(--space-8);
}

.showcase-section__heading {
  max-width: var(--size-container-reading);
}

.showcase-section__heading .showcase-overline {
  margin-block: 0 var(--space-3);
}

.showcase-section__title {
  max-width: 16ch;
  color: var(--content-primary);
  font-family: var(--font-family-display);
  font-size: var(--type-h2);
  font-weight: var(--weight-regular);
  line-height: var(--line-height-heading);
}

.showcase-description {
  max-width: 42ch;
  margin-block-start: var(--space-4);
  color: var(--content-primary);
  font-size: var(--type-body);
  line-height: var(--line-height-body);
}

.showcase-section__content {
  min-width: 0;
}

.showcase-subheading {
  margin-block-end: var(--space-4);
  color: var(--content-primary);
  font-family: var(--font-family-sans);
  font-size: var(--type-small);
  font-weight: var(--weight-semibold);
}

.showcase-subheading--spaced {
  margin-block-start: var(--space-8);
}

.palette-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.palette-item {
  min-width: 0;
}

.palette-item__swatch {
  display: block;
  min-height: 3rem;
  border: var(--border-width-standard) solid var(--border-subtle);
  border-radius: var(--shape-radius-sm);
}

.palette-item__details {
  padding-block-start: var(--space-2);
}

.palette-item__name-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-1) var(--space-2);
}

.palette-item__name,
.functional-item__name {
  color: var(--content-primary);
  font-size: var(--type-small);
  font-weight: var(--weight-semibold);
}

.palette-item code,
.functional-item code,
.container-sample code,
.spacing-sample code {
  color: var(--content-primary);
  font-family: var(--font-family-mono);
  font-size: var(--type-label);
}

.palette-item__details p {
  margin-block-start: var(--space-1);
  color: var(--content-primary);
  font-size: var(--type-small);
  line-height: var(--line-height-label);
}

.functional-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr));
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}

.functional-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.functional-item__swatch {
  width: var(--space-4);
  height: var(--space-4);
  flex: 0 0 auto;
  border: var(--border-width-standard) solid var(--border-subtle);
  border-radius: var(--shape-radius-sm);
}

.showcase-note {
  margin-block-start: var(--space-4);
  color: var(--content-primary);
  font-size: var(--type-small);
  line-height: var(--line-height-body);
}

.type-samples,
.component-samples,
.card-samples,
.form-samples,
.layout-samples {
  display: grid;
  gap: var(--space-6);
}

.type-sample {
  min-width: 0;
}

.type-sample > .showcase-label {
  display: block;
  margin-block-end: var(--space-2);
}

.type-sample__display,
.type-sample__h1,
.type-sample__h2,
.type-sample__h3 {
  color: var(--content-primary);
  font-family: var(--font-family-display);
  font-weight: var(--weight-regular);
  line-height: var(--line-height-heading);
}

.type-sample__display {
  font-size: var(--type-display);
  line-height: var(--line-height-display);
}

.type-sample__h1 {
  font-size: var(--type-h1);
}

.type-sample__h2 {
  font-size: var(--type-h2);
}

.type-sample__h3 {
  font-size: var(--type-h3);
}

.type-sample__body {
  max-width: 58ch;
  color: var(--content-primary);
  font-size: var(--type-body);
  line-height: var(--line-height-body);
}

.type-sample__secondary {
  max-width: 58ch;
  color: var(--content-primary);
  font-size: var(--type-small);
  line-height: var(--line-height-body);
}

.type-sample__technical,
.type-sample__metadata {
  color: var(--content-primary);
  font-family: var(--font-family-mono);
}

.type-sample__technical {
  font-size: var(--type-label);
  font-weight: var(--weight-medium);
  letter-spacing: var(--tracking-label);
}

.type-sample__metadata {
  margin-block-start: var(--space-2);
  font-size: var(--type-small);
}

.component-samples {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr));
  align-items: start;
}

.component-sample {
  display: grid;
  justify-items: start;
  gap: var(--space-3);
}

.link-samples {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: var(--space-4);
  padding-block: var(--space-2);
}

.card-samples {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  align-items: start;
}

.card-sample__title {
  margin-block-start: var(--space-3);
  color: var(--content-primary);
  font-family: var(--font-family-display);
  font-size: var(--type-h3);
  font-weight: var(--weight-regular);
  line-height: var(--line-height-heading);
}

.card-sample__body {
  margin-block-start: var(--space-3);
  color: var(--content-primary);
  font-size: var(--type-small);
  line-height: var(--line-height-body);
}

.metadata-list {
  display: grid;
  gap: var(--space-2);
  margin-block-start: var(--space-4);
}

.metadata-list > div {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2);
  border-block-end: var(--border-width-standard) solid var(--border-subtle);
  padding-block-end: var(--space-2);
}

.metadata-list dt,
.metadata-list dd {
  margin: 0;
  color: var(--content-primary);
  font-family: var(--font-family-mono);
  font-size: var(--type-small);
}

.card-samples__note {
  grid-column: 1 / -1;
}

.form-samples {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  align-items: start;
}

.form-sample {
  min-width: 0;
}

.form-samples > .showcase-note {
  grid-column: 1 / -1;
}

.container-samples {
  display: grid;
  gap: var(--space-3);
}

.container-sample {
  display: flex;
  min-height: 3rem;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  border: var(--border-width-standard) solid var(--border-subtle);
  padding: var(--space-3) var(--space-4);
  color: var(--content-primary);
  font-size: var(--type-small);
}

.container-sample--reading {
  width: min(100%, var(--size-container-reading));
}

.container-sample--wide {
  width: min(100%, var(--size-container-wide));
}

.spacing-samples {
  display: grid;
  gap: var(--space-2);
}

.spacing-sample {
  display: grid;
  grid-template-columns: minmax(6rem, auto) minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--space-3);
  color: var(--content-primary);
  font-size: var(--type-small);
}

.spacing-sample__bar {
  display: block;
  height: var(--space-2);
  min-width: var(--space-1);
  background: var(--action-primary);
}

.border-samples {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: var(--space-6);
}

.border-sample {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  color: var(--content-primary);
  font-size: var(--type-small);
}

.border-sample hr {
  width: 100%;
  margin: 0;
  border: 0;
  border-block-start: var(--border-width-standard) solid var(--border-subtle);
}

.border-sample__control {
  min-height: 2.75rem;
  border: var(--border-width-standard) solid var(--border-control);
  border-radius: var(--shape-radius-sm);
  padding: var(--space-3) var(--space-4);
}

.showcase-footer {
  margin-block-start: var(--space-12);
  border-block-start: var(--border-width-standard) solid var(--border-subtle);
  border-block-end: 0;
  padding-block-start: var(--space-3);
}
.ornate-samples{padding:var(--space-6);background:#f4e8ce}.ornate-samples .showcase-label{color:#4d4338}
.book-preview{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:var(--space-8);min-height:18rem;padding:var(--space-8);background:#efe3c5 url("/images/book-spread.png") center/100% 100%;color:#211c16}
.book-preview__copy{display:grid;gap:var(--space-4)}.book-preview__copy span{font:500 var(--type-label) var(--font-family-mono)}.book-preview__copy strong{font:400 clamp(1.5rem,3vw,2.5rem) var(--font-family-display)}.book-preview__copy small{font:italic 1rem var(--font-family-display)}.book-preview img{width:100%;height:auto;mix-blend-mode:multiply}
@media(max-width:600px){.book-preview{grid-template-columns:1fr;background-size:auto 100%}}
</style>
