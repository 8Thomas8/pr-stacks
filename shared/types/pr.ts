export type ReviewState = 'APPROVED' | 'CHANGES_REQUESTED' | 'COMMENTED' | 'REQUESTED'
export type PrStatus = 'draft' | 'conflict' | 'changes' | 'approved' | 'review'
export type CiState = 'success' | 'failure' | 'running' | 'none'

export interface Review {
  by: string
  s: ReviewState
  after: number
  at?: string
  rerequested?: boolean
}

export interface Thread {
  id: string
  by: string
  f: string
  t: string
  // comments in the thread, and who wrote the latest
  n?: number
  last?: string | null
}

export interface PullRequest {
  id: string
  repo: string
  slug: string
  num: number
  url: string
  author: string
  title: string
  body: string
  draft: boolean
  head: string
  base: string
  headOid: string
  conflict: boolean
  behind: boolean
  mergeable: string
  status: PrStatus
  ci: CiState
  createdAt: string
  updatedAt: string
  labels: string[]
  reviews: Review[]
  commits: [string, string, string][]
  commitCount: number
  threads: Thread[]
  comments: number
  // conversation comments only (outside review threads), and the author of the latest
  talk?: number
  lastComment: string | null
  dependsOn: string[]
  links: LinkedPr[]
}

export interface LinkedPr {
  ref: string
  url: string
  title: string
  state: 'open' | 'draft' | 'merged' | 'closed'
  ci?: CiState
}

export interface Person {
  n: string
  login: string
  avatar: string | null
  team: boolean
}

export interface Label {
  c: string
  d: string
}

export interface RepoInfo {
  key: string
  slug: string
  defaultBranch: string | null
}

export interface Snapshot {
  me: string
  ci: boolean
  prs: PullRequest[]
  people: Record<string, Person>
  labels: Record<string, Label>
  rate: { remaining: number, limit: number, cost: number }
  repos: RepoInfo[]
  cost: number
  at: string
  linkErrors: string[]
  repoErrors: { repo: string, error: string }[]
  settings: SyncSettings
}

export interface SyncSettings {
  repos: string[]
  approvals: number
  fresh: boolean
}

// GitHub notification threads about pull requests (the inbox at github.com/notifications)
export type InboxReason = 'mention' | 'team_mention' | 'state_change' | 'assign' | 'review_requested' | 'comment' | 'author' | 'subscribed'
export interface InboxItem {
  id: string
  reason: InboxReason
  slug: string
  num: number
  title: string
  url: string
  updatedAt: string
  // only for state_change
  state?: 'open' | 'closed' | 'merged'
}
export interface Inbox {
  modified: boolean
  lastModified: string | null
  poll: number
  // PR threads worth showing (reasons we relay)
  items: InboxItem[]
  // every unread thread, whatever its subject or reason, and whether that list was cut
  unread: string[]
  complete: boolean
}

export type GhState = 'ok' | 'missing' | 'unauthenticated' | 'error'
export interface GhStatus {
  state: GhState
  version?: string | null
  login?: string
  host?: string
  detail?: string
}
