<script setup lang="ts">
import { DropdownMenuContent, DropdownMenuItemIndicator, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuRoot, DropdownMenuTrigger } from 'reka-ui'

const { st, snap, repos, every, refresh, setMode, setAutoS, setView, openPrefs } = useStacks()
const { t } = useI18n()
const search = ref<HTMLInputElement>()
defineExpose({ focusSearch: () => search.value?.focus() })

const view = computed({ get: () => st.view, set: setView })
const syncChoice = computed(() => (st.mode === 'auto' ? String(st.autoS) : 'manual'))
function pickSync(v: unknown) {
  if (typeof v !== 'string') return
  if (v === 'manual') return setMode('manual')
  if (Number(v) !== st.autoS) setAutoS(Number(v))
  if (st.mode !== 'auto') setMode('auto', true)
}
const ago = computed(() => {
  if (!st.lastSync) return t('toolbar.loading')
  const s = Math.max(0, Math.round((st.now - st.lastSync) / 1000))
  return s < 60 ? t('toolbar.agoS', { n: s }) : t('toolbar.agoM', { n: Math.floor(s / 60) })
})
const syncProblem = computed(() => {
  if (st.loadError && st.lastSync) return st.loadError
  return snap.value?.repoErrors.map(e => e.error).join('\n') || ''
})
const bar = ref<HTMLElement>()
let ro: ResizeObserver | undefined
onMounted(() => {
  ro = new ResizeObserver(() => document.documentElement.style.setProperty('--bar-h', `${bar.value!.getBoundingClientRect().bottom}px`))
  ro.observe(bar.value!, { box: 'border-box' })
})
onBeforeUnmount(() => ro?.disconnect())
const sub = computed(() => (st.mode === 'auto' ? t('toolbar.next', { n: `${Math.floor(st.countdown / 60)}:${String(st.countdown % 60).padStart(2, '0')}` }) : t('toolbar.sub', { repos: t('n.repos', repos.value.length) })))
</script>

<template>
  <div class="progress" :class="{ on: st.refreshing }"></div>
  <header ref="bar" class="bar">
    <div class="brand">
      <svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
        <rect x="24" y="4" width="34" height="26" rx="7" style="fill:var(--ink)" fill-opacity=".22" />
        <rect x="15" y="17" width="34" height="26" rx="7" style="fill:var(--ink)" fill-opacity=".5" />
        <rect x="6" y="30" width="34" height="26" rx="7" style="fill:var(--accent)" />
        <rect x="12" y="37" width="14" height="4" rx="2" style="fill:var(--on-solid)" />
        <rect x="12" y="45" width="22" height="4" rx="2" style="fill:var(--on-solid)" fill-opacity=".6" />
      </svg>
      <span class="brand-name"><span>PR</span> Stacks</span>
    </div>
    <Tip v-if="syncProblem" :text="syncProblem">
      <span class="example">{{ t('toolbar.syncError') }}</span>
    </Tip>
    <SegToggle
      v-model="view"
      :label="t('toolbar.views')"
      :options="[
        { value: 'graph', label: t('toolbar.graph'), icon: 'graph', tip: t('toolbar.graphTip') },
        { value: 'list', label: t('toolbar.list'), icon: 'list', tip: t('toolbar.listTip') },
      ]"
    />
    <label class="search">
      <Icon name="search" />
      <input ref="search" v-model.trim="st.q" type="text" :placeholder="t('toolbar.search')" autocomplete="off" />
      <Tip :text="t('toolbar.searchTip')"><kbd>/</kbd></Tip>
    </label>
    <div class="spacer"></div>
    <GhBadge />
    <div class="split" :class="{ auto: st.mode === 'auto' }">
      <Tip :text="`${t('toolbar.refreshTip')} ${sub}`">
        <button class="split-main" :class="{ spin: st.refreshing }" :aria-label="t('toolbar.refresh')" @click="refresh()">
          <Icon name="refresh" /><span class="split-t"><span class="live-dot"></span>{{ ago }}</span>
        </button>
      </Tip>
      <DropdownMenuRoot>
        <DropdownMenuTrigger class="split-menu" :aria-label="t('toolbar.syncMode')">
          {{ st.mode === 'auto' ? t('toolbar.auto', { every: every(st.autoS) }) : t('toolbar.manual') }}<Icon name="chev" />
        </DropdownMenuTrigger>
        <DropdownMenuPortal>
          <DropdownMenuContent class="menu" align="end" :side-offset="6">
            <DropdownMenuRadioGroup :model-value="syncChoice" @update:model-value="pickSync">
              <DropdownMenuRadioItem value="manual" class="menu-i"><span class="menu-t"><span>{{ t('toolbar.manual') }}</span><small>{{ t('toolbar.manualTip') }}</small></span><DropdownMenuItemIndicator class="menu-ck"><Icon name="check" /></DropdownMenuItemIndicator></DropdownMenuRadioItem>
              <DropdownMenuRadioItem v-for="s in AUTO_CHOICES" :key="s" :value="String(s)" class="menu-i"><span class="menu-t"><span>{{ t('toolbar.auto', { every: every(s) }) }}</span></span><DropdownMenuItemIndicator class="menu-ck"><Icon name="check" /></DropdownMenuItemIndicator></DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenuPortal>
      </DropdownMenuRoot>
      <i class="split-bar" :style="{ transform: `scaleX(${st.mode === 'auto' ? st.countdown / st.autoS : 0})` }"></i>
    </div>
    <NotifyCenter />
    <Tip :text="t('prefs.tip')" side="bottom">
      <button class="theme-btn" :aria-label="t('prefs.title')" @click="openPrefs()"><Icon name="options" /></button>
    </Tip>
  </header>
</template>
