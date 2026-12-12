// ─────────────────────────────────────────────────────────────
// In-memory mock of the subset of supabase-js actually used by this app.
// Powers VITE_DEMO_MODE=true builds — no network, no real backend. Backed
// by the seed data in demoData.js; every read/write operates on in-memory
// JS arrays that live for the lifetime of the page.
// ─────────────────────────────────────────────────────────────
import { createSeedTables, DEMO_USER_ID } from './demoData'

const tables = createSeedTables()

let idCounter = 1000
function nextId(prefix) {
  return `${prefix}-${idCounter++}`
}

function cloneRow(row) {
  return row == null ? row : JSON.parse(JSON.stringify(row))
}

function getTable(name) {
  if (!tables[name]) tables[name] = []
  return tables[name]
}

function coerceValue(raw) {
  if (raw === 'true') return true
  if (raw === 'false') return false
  if (raw === 'null') return null
  if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw)
  return raw
}

function matchIlike(value, pattern) {
  const p = String(pattern).toLowerCase()
  const needle = p.replace(/^%/, '').replace(/%$/, '')
  const hasLead = p.startsWith('%')
  const hasTrail = p.endsWith('%')
  const s = String(value ?? '').toLowerCase()
  if (hasLead && hasTrail) return s.includes(needle)
  if (hasTrail) return s.startsWith(needle)
  if (hasLead) return s.endsWith(needle)
  return s === needle
}

function rowMatchesOp(row, col, op, value) {
  const v = row[col]
  switch (op) {
    case 'eq': return v === value
    case 'neq': return v !== value
    case 'gt': return v > value
    case 'gte': return v >= value
    case 'lt': return v < value
    case 'lte': return v <= value
    case 'is': return v === value
    case 'in': return Array.isArray(value) && value.includes(v)
    case 'ilike': return matchIlike(v, value)
    default: return true
  }
}

function evalOrClause(row, raw) {
  return raw.split(',').some((clause) => {
    const [col, op, ...rest] = clause.split('.')
    const rawValue = rest.join('.')
    if (op === 'is') {
      return rawValue === 'null' ? (row[col] === null || row[col] === undefined) : row[col] === coerceValue(rawValue)
    }
    if (op === 'ilike') return matchIlike(row[col], rawValue)
    return rowMatchesOp(row, col, op, coerceValue(rawValue))
  })
}

function pick(params, ...keys) {
  for (const k of keys) {
    if (params && params[k] !== undefined) return params[k]
  }
  return undefined
}

// Minimal support for PostgREST's embedded-relation select syntax, e.g.
// .select('user_id, role, users(name, avatar_url, avatar_color)') — every
// such embed in this codebase is a belongs-to lookup (a FK column on the
// source row pointing at one row of the named table), resolved here as
// `<singular relation name>_id` (groups -> group_id, users -> user_id,
// posts -> post_id), which matches every call site in this app.
function parseEmbeds(cols) {
  if (!cols || typeof cols !== 'string') return []
  const embeds = []
  const re = /(\w+)\(([^)]*)\)/g
  let m
  while ((m = re.exec(cols)) !== null) {
    const relation = m[1]
    const subCols = m[2].split(',').map((s) => s.trim()).filter(Boolean)
    embeds.push({ relation, cols: subCols })
  }
  return embeds
}

function projectCols(row, cols) {
  if (!row) return null
  if (!cols.length || cols.includes('*')) return cloneRow(row)
  const out = {}
  cols.forEach((c) => { out[c] = row[c] })
  return out
}

function singularize(word) {
  return word.endsWith('s') ? word.slice(0, -1) : word
}

// Mirrors a couple of column DEFAULTs that real Postgres applies silently
// (so app code never sets them explicitly on insert) but that a plain JS
// object literal obviously won't get for free.
function applyTableDefaults(table, row) {
  if (table === 'group_members' && row.status === undefined) {
    row.status = row.role === 'pending' ? null : 'approved'
  }
}

function applyEmbeds(row, embeds) {
  embeds.forEach(({ relation, cols }) => {
    const fkCol = `${singularize(relation)}_id`
    const related = getTable(relation).find((r) => r.id === row[fkCol])
    row[relation] = related ? projectCols(related, cols) : null
  })
}

class QueryBuilder {
  constructor(table) {
    this.table = table
    this._filters = []
    this._selectOpts = null
    this._order = null
    this._limit = null
    this._single = false
    this._maybeSingle = false
    this._op = 'select'
    this._payload = null
    this._embeds = []
  }

  select(cols, opts) {
    this._selectOpts = opts || this._selectOpts
    this._embeds = parseEmbeds(cols)
    return this
  }
  insert(payload) { this._op = 'insert'; this._payload = payload; return this }
  update(payload) { this._op = 'update'; this._payload = payload; return this }
  upsert(payload, opts) { this._op = 'upsert'; this._payload = payload; this._upsertOpts = opts; return this }
  delete() { this._op = 'delete'; return this }

  eq(col, value) { this._filters.push({ type: 'eq', col, value }); return this }
  neq(col, value) { this._filters.push({ type: 'neq', col, value }); return this }
  gt(col, value) { this._filters.push({ type: 'gt', col, value }); return this }
  gte(col, value) { this._filters.push({ type: 'gte', col, value }); return this }
  lt(col, value) { this._filters.push({ type: 'lt', col, value }); return this }
  lte(col, value) { this._filters.push({ type: 'lte', col, value }); return this }
  is(col, value) { this._filters.push({ type: 'is', col, value }); return this }
  in(col, values) { this._filters.push({ type: 'in', col, value: values }); return this }
  ilike(col, value) { this._filters.push({ type: 'ilike', col, value }); return this }
  match(obj) { Object.entries(obj).forEach(([col, value]) => this._filters.push({ type: 'eq', col, value })); return this }
  or(raw) { this._filters.push({ type: 'or', raw }); return this }

  order(col, opts) { this._order = { col, ascending: opts?.ascending !== false }; return this }
  limit(n) { this._limit = n; return this }
  single() { this._single = true; return this }
  maybeSingle() { this._maybeSingle = true; return this }

  _applyFilters(rows) {
    return rows.filter((row) => this._filters.every((f) => (
      f.type === 'or' ? evalOrClause(row, f.raw) : rowMatchesOp(row, f.col, f.type, f.value)
    )))
  }

  async _execute() {
    const table = getTable(this.table)
    try {
      if (this._op === 'select') {
        let rows = this._applyFilters(table)
        if (this._order) {
          const { col, ascending } = this._order
          rows = [...rows].sort((a, b) => {
            const av = a[col], bv = b[col]
            if (av === bv) return 0
            return (av > bv ? 1 : -1) * (ascending ? 1 : -1)
          })
        }
        const totalCount = rows.length
        if (this._selectOpts?.count === 'exact' && this._selectOpts?.head) {
          return { data: null, error: null, count: totalCount }
        }
        if (this._limit != null) rows = rows.slice(0, this._limit)
        const data = rows.map(cloneRow)
        if (this._embeds?.length) data.forEach((row) => applyEmbeds(row, this._embeds))
        if (this._single) {
          return data.length === 1
            ? { data: data[0], error: null }
            : { data: null, error: { message: data.length === 0 ? 'No rows found' : 'Multiple rows found' } }
        }
        if (this._maybeSingle) return { data: data[0] ?? null, error: null }
        const result = { data, error: null }
        if (this._selectOpts?.count === 'exact') result.count = totalCount
        return result
      }

      if (this._op === 'insert') {
        const items = Array.isArray(this._payload) ? this._payload : [this._payload]
        const inserted = items.map((item) => {
          const row = { id: nextId(this.table), created_at: new Date().toISOString(), ...item }
          applyTableDefaults(this.table, row)
          table.push(row)
          return cloneRow(row)
        })
        if (this._single || this._maybeSingle) return { data: inserted[0] ?? null, error: null }
        return { data: inserted, error: null }
      }

      if (this._op === 'update') {
        const matched = this._applyFilters(table)
        matched.forEach((row) => Object.assign(row, this._payload))
        const data = matched.map(cloneRow)
        if (this._single) {
          return data.length === 1 ? { data: data[0], error: null } : { data: null, error: { message: 'No rows found' } }
        }
        if (this._maybeSingle) return { data: data[0] ?? null, error: null }
        return { data, error: null }
      }

      if (this._op === 'upsert') {
        const items = Array.isArray(this._payload) ? this._payload : [this._payload]
        const conflictCols = (this._upsertOpts?.onConflict || 'id').split(',').map((s) => s.trim())
        const results = items.map((item) => {
          const existing = table.find((row) => conflictCols.every((c) => row[c] === item[c]))
          if (existing) { Object.assign(existing, item); return cloneRow(existing) }
          const row = { id: nextId(this.table), created_at: new Date().toISOString(), ...item }
          applyTableDefaults(this.table, row)
          table.push(row)
          return cloneRow(row)
        })
        if (this._single || this._maybeSingle) return { data: results[0] ?? null, error: null }
        return { data: results, error: null }
      }

      if (this._op === 'delete') {
        const matched = this._applyFilters(table)
        const matchedSet = new Set(matched)
        tables[this.table] = table.filter((row) => !matchedSet.has(row))
        return { data: matched.map(cloneRow), error: null }
      }

      return { data: null, error: { message: `Unsupported op ${this._op}` } }
    } catch (err) {
      return { data: null, error: { message: err.message } }
    }
  }

  then(resolve, reject) {
    return this._execute().then(resolve, reject)
  }
  catch(reject) {
    return this._execute().catch(reject)
  }
}

// ── storage ─────────────────────────────────────────────
const storageFiles = new Map()

const storage = {
  from(bucket) {
    return {
      async upload(path, file) {
        try {
          const url = URL.createObjectURL(file)
          storageFiles.set(`${bucket}/${path}`, url)
          return { data: { path }, error: null }
        } catch (err) {
          return { data: null, error: { message: err.message } }
        }
      },
      getPublicUrl(path) {
        return { data: { publicUrl: storageFiles.get(`${bucket}/${path}`) || '' } }
      },
      async remove(paths) {
        (paths || []).forEach((p) => storageFiles.delete(`${bucket}/${p}`))
        return { data: null, error: null }
      },
    }
  },
}

// ── realtime (no-op — single demo session, nothing to sync with) ──
function channel() {
  const ch = {
    on() { return ch },
    subscribe(cb) { if (cb) cb('SUBSCRIBED'); return ch },
  }
  return ch
}
function removeChannel() {}

// ── RPCs ─────────────────────────────────────────────
const WEEK_WEIGHTS = [0.08, 0.10, 0.12, 0.15, 0.20, 0.18, 0.17]

const rpcHandlers = {
  archive_expired_events: () => ({ data: null, error: null }),

  cast_post_vote: (params) => {
    const postId = pick(params, 'p_post_id', 'post_id')
    const optIdx = pick(params, 'p_opt_idx', 'opt_idx')
    const post = getTable('posts').find((p) => p.id === postId)
    if (post && Array.isArray(post.poll_options)) {
      const opt = post.poll_options[optIdx]
      post.poll_votes = post.poll_votes || {}
      post.poll_votes[opt] = (post.poll_votes[opt] || 0) + 1
      post.poll_voter_ids = Array.from(new Set([...(post.poll_voter_ids || []), DEMO_USER_ID]))
    }
    return { data: null, error: null }
  },

  check_in_ticket: (params) => {
    const ticketId = pick(params, 'p_ticket_id', 'ticket_id')
    const ticket = getTable('tickets').find((t) => t.id === ticketId)
    if (!ticket) return { data: [], error: null }
    ticket.status = 'USED'
    ticket.checked_in_at = new Date().toISOString()
    const user = getTable('users').find((u) => u.id === ticket.user_id)
    return { data: [{ user_name: user ? user.name : 'Guest', access: ticket.access }], error: null }
  },

  create_admin_thread: (params) => {
    const groupId = pick(params, 'p_group_id', 'group_id')
    const chats = getTable('chats')
    const existing = chats.find((c) => c.group_id === groupId)
    if (existing) return { data: existing.id, error: null }
    const group = getTable('groups').find((g) => g.id === groupId)
    const id = nextId('chat')
    chats.push({
      id, name: 'UMSU Support', initial: 'U', color: 'linear-gradient(135deg,#19BFFF,#0098F0)',
      group_id: groupId, last_message: null, last_message_at: new Date().toISOString(), last_message_sender_id: null,
    })
    getTable('chat_participants').push({ chat_id: id, user_id: DEMO_USER_ID, last_read_at: new Date().toISOString(), muted: false })
    getTable('chat_participants').push({ chat_id: id, user_id: 'support-1', last_read_at: null, muted: false })
    void group
    return { data: id, error: null }
  },

  create_direct_chat: (params) => {
    const otherId = pick(params, 'p_other_user_id', 'other_user_id', 'p_user_id', 'user_id')
    const participants = getTable('chat_participants')
    const myChatIds = participants.filter((p) => p.user_id === DEMO_USER_ID).map((p) => p.chat_id)
    const existing = myChatIds.find((chatId) => participants.some((p) => p.chat_id === chatId && p.user_id === otherId))
    if (existing) return { data: existing, error: null }
    const id = nextId('chat')
    getTable('chats').push({
      id, name: null, initial: null, color: null, group_id: null,
      last_message: null, last_message_at: new Date().toISOString(), last_message_sender_id: null,
    })
    participants.push({ chat_id: id, user_id: DEMO_USER_ID, last_read_at: new Date().toISOString(), muted: false })
    participants.push({ chat_id: id, user_id: otherId, last_read_at: null, muted: false })
    return { data: id, error: null }
  },

  get_event_ticket_totals: (params) => {
    const eventId = pick(params, 'event_id_arg', 'p_event_id')
    const rows = getTable('tickets').filter((t) => t.event_id === eventId)
    const revenue = rows.reduce((sum, t) => sum + (Number(t.amount_paid) || 0), 0)
    const checked_in_qty = rows.filter((t) => t.checked_in).length
    return { data: [{ revenue, total_qty: rows.length, checked_in_qty }], error: null }
  },

  get_event_view_week_buckets: (params) => {
    const eventId = pick(params, 'event_id_arg', 'p_event_id')
    const event = getTable('events').find((e) => e.id === eventId)
    const total = event?.views_count || 0
    const data = WEEK_WEIGHTS.map((w, day_index) => ({ day_index, view_count: Math.round(total * w) }))
    return { data, error: null }
  },

  get_group_unread_post_counts: () => {
    const myGroups = getTable('group_members').filter((m) => m.user_id === DEMO_USER_ID && m.role !== 'pending')
    const posts = getTable('posts')
    const data = myGroups.map((m) => {
      const since = m.last_post_read_at || '1970-01-01T00:00:00.000Z'
      const unread_count = posts.filter((p) => p.group_id === m.group_id && p.status === 'published' && p.created_at > since && p.user_id !== DEMO_USER_ID).length
      return { group_id: m.group_id, unread_count }
    })
    return { data, error: null }
  },

  get_latest_group_posts: () => {
    const myGroups = getTable('group_members').filter((m) => m.user_id === DEMO_USER_ID && m.role !== 'pending')
    const posts = getTable('posts')
    const data = myGroups.map((m) => {
      const groupPosts = posts.filter((p) => p.group_id === m.group_id && p.status === 'published').sort((a, b) => (a.created_at > b.created_at ? -1 : 1))
      const latest = groupPosts[0]
      if (!latest) return null
      return { group_id: m.group_id, content: latest.content, text: latest.text, author_name: latest.author_name, created_at: latest.created_at }
    }).filter(Boolean)
    return { data, error: null }
  },

  get_unread_chat_counts: () => {
    const myParticipation = getTable('chat_participants').filter((p) => p.user_id === DEMO_USER_ID)
    const messages = getTable('messages')
    const data = myParticipation.map((p) => {
      const since = p.last_read_at || '1970-01-01T00:00:00.000Z'
      const unread_count = messages.filter((m) => m.chat_id === p.chat_id && m.created_at > since && m.sender_id !== DEMO_USER_ID).length
      return { chat_id: p.chat_id, unread_count }
    })
    return { data, error: null }
  },

  increment_comment_count: (params) => {
    const postId = pick(params, 'post_id_arg', 'p_post_id')
    const post = getTable('posts').find((p) => p.id === postId)
    if (post) post.comment_count = (post.comment_count || 0) + 1
    return { data: null, error: null }
  },

  increment_comment_likes: (params) => {
    const commentId = pick(params, 'comment_id_arg', 'p_comment_id')
    const comment = getTable('post_comments').find((c) => c.id === commentId)
    if (comment) comment.likes_count = (comment.likes_count || 0) + 1
    return { data: null, error: null }
  },

  increment_event_views: (params) => {
    const eventId = pick(params, 'event_id_arg', 'p_event_id')
    const event = getTable('events').find((e) => e.id === eventId)
    if (event) event.views_count = (event.views_count || 0) + 1
    return { data: null, error: null }
  },

  increment_group_event_count: (params) => {
    const groupId = pick(params, 'p_group_id', 'group_id')
    const group = getTable('groups').find((g) => g.id === groupId)
    if (group) group.event_count = (group.event_count || 0) + 1
    return { data: null, error: null }
  },

  increment_group_post_count: (params) => {
    const groupId = pick(params, 'gid', 'p_group_id', 'group_id')
    const group = getTable('groups').find((g) => g.id === groupId)
    if (group) group.post_count = (group.post_count || 0) + 1
    return { data: null, error: null }
  },

  notify_event_change: () => ({ data: null, error: null }),

  notify_membership_decision: (params) => {
    const groupId = pick(params, 'p_group_id', 'group_id')
    const targetUserId = pick(params, 'p_target_user_id', 'target_user_id')
    const accepted = pick(params, 'p_accepted', 'accepted')
    const members = getTable('group_members')
    const idx = members.findIndex((m) => m.group_id === groupId && m.user_id === targetUserId && m.role === 'pending')
    if (idx >= 0) {
      if (accepted) { members[idx].role = 'member'; members[idx].status = 'approved' }
      else members.splice(idx, 1)
    }
    getTable('notifications').push({
      id: nextId('notif'), user_id: targetUserId, type: 'group',
      title: accepted ? 'Your group request was approved' : 'Your group request was declined',
      body: '', read: false, created_at: new Date().toISOString(),
    })
    return { data: null, error: null }
  },

  notify_ticket_purchase: () => ({ data: null, error: null }),

  add_fcm_token: () => ({ data: null, error: null }),
}

async function callRpc(name, params = {}) {
  const handler = rpcHandlers[name]
  if (!handler) return { data: null, error: null }
  try {
    return handler(params)
  } catch (err) {
    return { data: null, error: { message: err.message } }
  }
}

export const mockSupabase = {
  from(table) { return new QueryBuilder(table) },
  rpc(name, params) { return callRpc(name, params) },
  channel,
  removeChannel,
  storage,
}
