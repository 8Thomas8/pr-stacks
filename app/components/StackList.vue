<script setup lang="ts">
import type { PullRequest } from '#shared/types/pr'
import type { Band, Rel } from '~/utils/stacks'

const { st, lean, prs, visibleBands, forest, matches, visible, between, pulseClass, hoverSeen, submitted, person, setCollapsed, setListSort, toast, blocking, rels } = useStacks()
const { t, fmtFull, rel, stepTip } = useFmt()
const { readPr } = useDesktop()
const needed = computed(() => st.settings?.approvals ?? 1)
const notes = (rs: Rel[]) => (rs.filter(r => r.k === 'link').length > 1 ? rs.filter(r => r.k !== 'link') : rs)

interface Raw { p: PullRequest, step?: number, depth: number, parent?: PullRequest, hid: PullRequest[], pipes: number[], last: boolean, hasKids: boolean }
const solo = (p: PullRequest): Raw => ({ p, depth: 0, hid: [], pipes: [], last: true, hasKids: false })

function rows(b: Band) {
  const out: Raw[] = []
  if (b.kind === 'stack') {
    const walk = (list: PullRequest[], depth: number, prefix: boolean[], from?: PullRequest) => {
      const hids = list.map(c => (from ? between(c, from.id) : []))
      list.forEach((c, idx) => {
        const last = idx === list.length - 1
        const kids = visible(forest.value.kids(c.id))
        const parent = forest.value.parentOf(c)
        const hid = hids[idx]!.filter(q => hids.findIndex(h => h.includes(q)) === idx)
        out.push({ p: c, step: (b.depth[c.id] ?? 0) + 1, depth, parent: parent && b.depth[parent.id] !== undefined ? parent : undefined, hid, pipes: prefix.flatMap((on, k) => (on ? [k] : [])), last, hasKids: kids.length > 0 })
        walk(kids, depth + 1, depth ? [...prefix, !last] : prefix, c)
      })
    }
    walk(visible(b.tops), 0, [])
  }
  else b.items.filter(matches).forEach(p => out.push(solo(p)))
  return decorate(out)
}
function decorate(out: Raw[]) {
  return out.map((r) => {
    const subs = submitted(r.p)
    return { ...r, rels: rels(r.p), fresh: names(subs.filter(x => x.after === 0).map(x => x.by)), stale: names(subs.filter(x => x.after > 0).map(x => x.by)), ok: subs.filter(x => x.after === 0 && x.s === 'APPROVED').length, redo: subs.filter(x => x.after > 0).length }
  })
}
const RANK = { conflict: 0, changes: 1, review: 2, approved: 3, draft: 4 } as const
const rank = (p: PullRequest) => (blocking(p) ? 0 : RANK[p.status])
const newest = (a: PullRequest, b: PullRequest) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
const gapTip = (hid: PullRequest[]) => t('band.gapTip', { n: hid.length, list: hid.map(q => `#${q.num}`).join(', ') }, hid.length)
const names = (logins: string[]) => logins.map(l => person(l).n).join(', ')
const groups = computed(() => {
  if (st.listSort === 'stack') return visibleBands.value.map(band => ({ key: band.key, band, rows: rows(band) }))
  const list = prs.value.filter(matches).sort(st.listSort === 'status' ? (a, b) => rank(a) - rank(b) || newest(a, b) : newest)
  return [{ key: 'flat', band: undefined, rows: decorate(list.map(solo)) }]
})
function focusRow(e: KeyboardEvent, dir: 1 | -1) {
  const all = [...document.querySelectorAll<HTMLElement>('.list .row')].filter(r => r.offsetParent)
  all[all.indexOf(e.currentTarget as HTMLElement) + dir]?.focus()
}
function copyBranch(p: PullRequest) {
  navigator.clipboard.writeText(p.head).then(() => toast(t('drawer.copied'), p.head, 'ok'), () => toast(t('drawer.copyRefused'), p.head, 'error'))
}
function toggle(b: Band, e: MouseEvent) {
  if ((e.target as HTMLElement).closest('a, .mchip')) return
  setCollapsed(b.key, !st.collapsed.has(b.key))
}
</script>

<template>
  <div v-if="visibleBands.length" class="list-wrap">
    <div class="list">
      <div class="l-head" role="group" :aria-label="t('list.sortLabel')">
        <Tip :text="t('list.sortStackTip')">
          <button class="l-hc l-hmain" :aria-pressed="st.listSort === 'stack'" @click="setListSort('stack')">{{ t('list.cols.pr') }}</button>
        </Tip>
        <div class="l-side">
          <Tip :text="t('list.sortStatusTip')">
            <button class="l-hc l-st" :aria-pressed="st.listSort === 'status'" @click="setListSort('status')">{{ t('list.cols.status') }}</button>
          </Tip>
          <span class="l-hc l-rv">{{ t('list.cols.reviews') }}</span>
          <span class="l-hc l-ac">{{ t('list.cols.activity') }}</span>
          <Tip :text="t('list.sortUpdatedTip')">
            <button class="l-hc l-upd" :aria-pressed="st.listSort === 'updated'" @click="setListSort('updated')">{{ t('list.cols.updated') }}</button>
          </Tip>
        </div>
      </div>
      <section v-for="g in groups" :key="g.key" class="grp" :class="{ collapsed: g.band && st.collapsed.has(g.band.key) }">
        <header v-if="g.band" class="grp-row" data-fold-area @click="toggle(g.band, $event)">
          <FoldButton :open="!st.collapsed.has(g.band.key)" />
          <BandBadges :band="g.band" />
          <span class="grp-mini"><MiniChips :band="g.band" /></span>
        </header>
        <header v-else class="grp-row"><b>{{ t('quick.all.l') }}</b><span class="grp-n">{{ g.rows.length }}</span></header>
        <article
          v-for="{ p, step, depth, parent, hid, pipes, last, hasKids, rels: pRels, fresh, stale, ok, redo } in g.rows"
          :key="p.id"
          class="row"
          :class="[{ 'root': !depth, 'conflict': blocking(p), 'draft': p.draft, 'draft-conflict': p.draft && p.conflict, 'flash': st.changed.has(p.id), 'sel': st.sel === p.id }, pulseClass(p)]"
          :style="{ '--d': depth }"
          tabindex="0"
          :aria-labelledby="`l-${p.id}`"
          @click="st.sel = p.id"
          @keydown.enter.self="st.sel = p.id"
          @keydown.down.self.prevent="focusRow($event, 1)"
          @keydown.up.self.prevent="focusRow($event, -1)"
          @pointermove="hoverSeen(p.id, $event)"
        >
          <span v-if="step" class="l-tree" aria-hidden="true">
            <i v-for="k in pipes" :key="k" :style="{ '--k': k }"></i>
            <i v-if="depth && !last" :style="{ '--k': depth - 1 }"></i>
            <i v-if="depth" class="elbow" :style="{ '--k': depth - 1 }"></i>
            <i v-if="hasKids" class="down" :style="{ '--k': depth }"></i>
            <Tip v-if="hid.length" :text="gapTip(hid)">
              <span class="edge-gap" :style="{ '--k': depth - 1 }">+{{ hid.length }}</span>
            </Tip>
            <Tip :text="stepTip(step, parent)">
              <span class="lstep" :class="{ draft: p.status === 'draft' }" :style="{ '--c': STATUS_COLOR[p.status] }">{{ step }}</span>
            </Tip>
          </span>
          <div class="l-main">
            <div class="l-title">
              <h3 :id="`l-${p.id}`">{{ p.title }}<span v-if="step" class="sr-only"> · {{ stepTip(step, parent) }}<template v-if="hid.length"> · {{ gapTip(hid) }}</template></span></h3>
              <LabelPill v-for="l in p.labels" :key="l" :name="l" />
              <ForMeTag :pr="p" />
              <ConflictTip v-if="blocking(p)" :pr="p"><span class="conf-tag"><Icon name="conflict" />{{ t('card.conflict') }}</span></ConflictTip>
              <Tip v-else-if="p.conflict" :text="t('card.draftConflictTip')"><span class="conf-tag"><Icon name="conflict" />{{ t('card.draftConflict') }}</span></Tip>
              <Tip v-if="st.changed.has(p.id)" :text="t('card.updatedTip')"><span class="newtag">{{ t('card.updated') }}</span></Tip>
            </div>
            <div class="l-meta">
              <AuthorChip :login="p.author" />
              <PrRef :pr="p" />
            </div>
            <div class="l-extra">
              <RelFlag v-if="lean && pRels.length" :rels="pRels" :pr="p" :parent="parent" />
              <template v-else-if="!lean">
                <RelNote v-for="r in notes(pRels)" :key="relKey(r)" :rel="r" :pr="p" :parent="parent" />
                <MentionsNote :rels="pRels" :pr="p" :parent="parent" />
              </template>
            </div>
          </div>
          <div class="l-side">
            <div class="l-stc"><StatusPill :status="p.status" /></div>
            <div class="l-revs">
              <Tip v-if="!p.draft" :text="fresh || stale ? undefined : t('card.noReviewer')">
                <div class="l-rn" :class="{ done: ok >= needed }">
                  <span>{{ ok }}/{{ needed }}</span><span v-if="redo" class="warn" :aria-label="t('list.redo', { names: stale })">↻</span>
                </div>
                <template v-if="fresh || stale" #content>
                  <span v-if="fresh">{{ t('list.fresh', { names: fresh }) }}</span><br v-if="fresh && stale" />
                  <span v-if="stale">{{ t('list.redo', { names: stale }) }}</span>
                </template>
              </Tip>
              <span v-else class="no-rev">—</span>
              <div class="revs">
                <ReviewChip v-for="r in p.reviews" :key="r.by" :review="r" :pop="st.popAv.has(p.id + r.by)" />
              </div>
            </div>
            <PrMetas :pr="p" total />
            <div class="l-upd">
              <Tip :text="`${t('dates.created', { at: fmtFull(p.createdAt) })} · ${t('dates.updated', { at: fmtFull(p.updatedAt) })}`">
                <time :datetime="p.updatedAt">{{ rel(p.updatedAt, st.now) }}</time>
              </Tip>
              <span class="l-acts">
                <Tip :text="t('link.open')"><a class="l-act" :href="p.url" target="_blank" rel="noopener" :aria-label="t('link.open')" @click.stop="readPr(p)"><Icon name="ext" /></a></Tip>
                <Tip :text="t('drawer.copyTip')"><button class="l-act" :aria-label="t('drawer.copy')" @click.stop="copyBranch(p)"><Icon name="copy" /></button></Tip>
              </span>
            </div>
          </div>
        </article>
      </section>
    </div>
  </div>
  <ViewStatus v-else />
</template>
