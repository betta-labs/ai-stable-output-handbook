<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'

const { page } = useData()

// 图片点击放大：正文插图原宽 870，直接缩到手机屏宽后字号不足。
// 点开后在可滚动的浮层里以原始尺寸显示，并支持继续放大；Esc、点空白或切页关闭。
const zoom = ref<{ src: string; alt: string; width: number } | null>(null)
const zoomScale = ref(1)
const ZOOM_MIN = 0.75
const ZOOM_MAX = 3
const ZOOM_STEP = 0.25
const zoomWidth = computed(() => (zoom.value ? Math.round(zoom.value.width * zoomScale.value) : 0))

function openFromEvent(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (!target || target.tagName !== 'IMG' || !target.closest('.vp-doc')) return
  const img = target as HTMLImageElement
  const src = img.currentSrc || img.src
  if (!src) return
  zoom.value = { src, alt: img.alt || '', width: img.naturalWidth || 870 }
  zoomScale.value = 1
  document.documentElement.classList.add('figure-zoom-open')
  // 窄屏上原尺寸图比视口宽，打开时先横向居中，再让读者拖动查看两侧。
  nextTick(() => {
    requestAnimationFrame(() => {
      const stage = document.querySelector<HTMLElement>('.figure-zoom__stage')
      if (stage) stage.scrollLeft = Math.max(0, (stage.scrollWidth - stage.clientWidth) / 2)
    })
  })
}

function closeZoom() {
  zoom.value = null
  document.documentElement.classList.remove('figure-zoom-open')
}

function stepZoom(delta: number) {
  zoomScale.value = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round((zoomScale.value + delta) * 100) / 100))
}

function onKeydown(event: KeyboardEvent) {
  if (!zoom.value) return
  if (event.key === 'Escape') closeZoom()
  else if (event.key === '+' || event.key === '=') stepZoom(ZOOM_STEP)
  else if (event.key === '-') stepZoom(-ZOOM_STEP)
}

onMounted(() => {
  document.addEventListener('click', openFromEvent)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', openFromEvent)
  document.removeEventListener('keydown', onKeydown)
  document.documentElement.classList.remove('figure-zoom-open')
})

watch(() => page.value.relativePath, closeZoom)

const chapterParts = [
  { max: 3, label: 'PART I · 选对问题' },
  { max: 7, label: 'PART II · 做出第一个' },
  { max: 11, label: 'PART III · 扩大与深化' },
  { max: 15, label: 'PART IV · 治理、组织与底线' },
  { max: 16, label: 'PART V · 案例与收束' },
]

const context = computed(() => {
  const source = page.value.relativePath ?? ''
  const title = page.value.title ?? ''
  if (source.startsWith('handbook/')) {
    if (source === 'handbook/preface.md') return { part: 'THE HANDBOOK', label: 'PREFACE · 自序' }
    if (source === 'handbook/afterword.md') return { part: 'THE HANDBOOK', label: 'AFTERWORD · 后记' }
    if (source === 'handbook/ai-strategy-and-alignment.md') return { part: 'PART I · 选对问题', label: 'OPENING · 战略与业务对齐' }
    const chapter = Number(title.match(/第\s*(\d+)\s*章/)?.[1] ?? 0)
    if (chapter) {
      const part = chapterParts.find((item) => chapter <= item.max)?.label ?? 'THE HANDBOOK'
      return { part, label: `CHAPTER ${String(chapter).padStart(2, '0')}` }
    }
    return { part: 'THE HANDBOOK', label: 'FIELD GUIDE' }
  }
  if (source === 'templates.md' || source.startsWith('appendices/')) return { part: 'WORKING ASSETS', label: 'TEMPLATES · METHODS · CONTRACTS' }
  if (/^(cases|evidence|facts)\//.test(source)) return { part: 'RESEARCH INDEX', label: 'CASES & EVIDENCE' }
  if (source.startsWith('learn/')) return { part: 'FIELD NOTES', label: 'TOPIC GUIDE' }
  if (source === 'start.md') return { part: 'READING GUIDE', label: 'START WITH YOUR QUESTION' }
  if (source === 'quickstart.md' || source === 'lightweight-start.md') return { part: 'READING GUIDE', label: 'QUICK START' }
  if (source === 'executive-summary.md') return { part: 'EXECUTIVE BRIEFING', label: 'DECISION SUMMARY' }
  return null
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <div v-if="context" class="doc-context" aria-label="内容分类">
        <span>{{ context.part }}</span>
        <span class="doc-context__separator" aria-hidden="true">/</span>
        <span>{{ context.label }}</span>
      </div>
    </template>
  </DefaultTheme.Layout>
  <Teleport to="body">
    <div
      v-if="zoom"
      class="figure-zoom"
      role="dialog"
      aria-modal="true"
      aria-label="放大查看图片"
      @click.self="closeZoom"
    >
      <div class="figure-zoom__bar">
        <span class="figure-zoom__hint">拖动查看细节，点空白处或按 Esc 关闭</span>
        <div class="figure-zoom__actions">
          <button type="button" aria-label="缩小" :disabled="zoomScale <= ZOOM_MIN" @click="stepZoom(-ZOOM_STEP)">−</button>
          <span class="figure-zoom__scale" aria-live="polite">{{ Math.round(zoomScale * 100) }}%</span>
          <button type="button" aria-label="放大" :disabled="zoomScale >= ZOOM_MAX" @click="stepZoom(ZOOM_STEP)">＋</button>
          <button type="button" class="figure-zoom__close" @click="closeZoom">关闭</button>
        </div>
      </div>
      <div class="figure-zoom__stage" @click.self="closeZoom">
        <img :src="zoom.src" :alt="zoom.alt" :style="{ width: `${zoomWidth}px` }" @click.stop />
      </div>
    </div>
  </Teleport>
</template>
