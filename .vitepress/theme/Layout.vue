<script setup lang="ts">
import { computed } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'

const { page } = useData()

const chapterParts = [
  { max: 3, label: 'PART I · 认知与诊断' },
  { max: 5, label: 'PART II · 方法与基础' },
  { max: 8, label: 'PART III · 执行与落地' },
  { max: 10, label: 'PART IV · 进阶决策' },
  { max: 15, label: 'PART V · 度量与治理' },
  { max: 16, label: 'PART VI · 案例与收束' },
]

const context = computed(() => {
  const source = page.value.relativePath ?? ''
  const title = page.value.title ?? ''
  if (source.startsWith('handbook/')) {
    if (source === 'handbook/preface.md') return { part: 'THE HANDBOOK', label: 'PREFACE · 自序' }
    if (source === 'handbook/afterword.md') return { part: 'THE HANDBOOK', label: 'AFTERWORD · 后记' }
    if (source === 'handbook/ai-strategy-and-alignment.md') return { part: 'PART I · 认知与诊断', label: 'OPENING · 战略与业务对齐' }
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
</template>
