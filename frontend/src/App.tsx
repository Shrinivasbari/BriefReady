
import { useEffect, useMemo, useState } from 'react'
import {
  Activity, AlertCircle, ArrowRight, Check, CheckCircle2,
  CircleHelp, ClipboardCheck, Copy, Download, FileJson,
  FileText, Layers3, Lightbulb, ListChecks, LoaderCircle,
  Menu, MessageSquare, Plus, RefreshCw, RotateCcw,
  Sparkles, Target, Trash2, WandSparkles, X
} from 'lucide-react'
import './style.css'
import './workspace.css'

const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')
const STORAGE_KEY = 'briefready-workspace-v1'
const MAX_REQUEST_LENGTH = 10000

type SectionKey =
  | 'confirmed_requirements'
  | 'unclear_requirements'
  | 'missing_information'
  | 'client_questions'
  | 'deliverables'

type AnalysisResult = {
  project_summary: string
  confirmed_requirements: string[]
  unclear_requirements: string[]
  missing_information: string[]
  client_questions: string[]
  deliverables: string[]
}

type Workspace = {
  request: string
  result: AnalysisResult
  completed: boolean[]
}

const sampleRequest =
  'We need a modern website for our clothing business. Customers should be able to browse products, see prices and place orders online. It should work on mobile and desktop. We want an admin panel to manage products. The website should be completed soon. We have not decided the budget, payment gateway or delivery process.'

const sectionInfo: {
  key: SectionKey
  title: string
  description: string
}[] = [
  {
    key: 'confirmed_requirements',
    title: 'Confirmed requirements',
    description: 'Explicitly stated by the client',
  },
  {
    key: 'unclear_requirements',
    title: 'Unclear requirements',
    description: 'Ambiguous, incomplete or contradictory details',
  },
  {
    key: 'missing_information',
    title: 'Missing information',
    description: 'Important details not yet provided',
  },
  {
    key: 'client_questions',
    title: 'Questions for client',
    description: 'Clarifications needed before implementation',
  },
  {
    key: 'deliverables',
    title: 'Suggested deliverables',
    description: 'Proposed outputs requiring client approval',
  },
]

function normalizeList(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value.filter((item): item is string =>
    typeof item === 'string'
  )
}

function normalizeResult(data: unknown): AnalysisResult {
  if (!data || typeof data !== 'object') {
    throw new Error('The AI returned an invalid response.')
  }

  const value = data as Record<string, unknown>

  if (typeof value.project_summary !== 'string') {
    throw new Error('The AI response is missing the project summary.')
  }

  return {
    project_summary: value.project_summary,
    confirmed_requirements: normalizeList(value.confirmed_requirements),
    unclear_requirements: normalizeList(value.unclear_requirements),
    missing_information: normalizeList(value.missing_information),
    client_questions: normalizeList(value.client_questions),
    deliverables: normalizeList(value.deliverables),
  }
}

function downloadFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function App() {
  const [request, setRequest] = useState('')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [completed, setCompleted] = useState<boolean[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [newItems, setNewItems] = useState<Record<SectionKey, string>>({
    confirmed_requirements: '',
    unclear_requirements: '',
    missing_information: '',
    client_questions: '',
    deliverables: '',
  })
  const [notice, setNotice] = useState('')
  const [restored, setRestored] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const workspace = JSON.parse(saved) as Workspace
        if (workspace && typeof workspace.request === 'string' && workspace.result) {
          setRequest(workspace.request)
          setResult(normalizeResult(workspace.result))
          const deliverableCount = normalizeList(workspace.result.deliverables).length
          setCompleted(
            Array.from({ length: deliverableCount }, (_, index) =>
              Boolean(workspace.completed?.[index])
            )
          )
          setRestored(true)
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  useEffect(() => {
    if (!result) return

    const workspace: Workspace = {
      request,
      result,
      completed,
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace))
    } catch {
      setNotice('Browser storage is unavailable. Export your brief to keep a copy.')
    }
  }, [request, result, completed])

  const completedCount = completed.filter(Boolean).length
  const completionPercent = completed.length
    ? Math.round((completedCount / completed.length) * 100)
    : 0

  const totalItems = useMemo(() => {
    if (!result) return 0
    return sectionInfo.reduce((total, section) =>
      total + result[section.key].length, 0
    )
  }, [result])

  const analyzeRequest = async () => {
    const cleanRequest = request.trim()

    if (cleanRequest.length < 20) {
      setError('Please enter at least 20 characters describing the project.')
      return
    }

    if (cleanRequest.length > MAX_REQUEST_LENGTH) {
      setError('Your request exceeds the 10,000 character limit.')
      return
    }

    setLoading(true)
    setError('')
    setNotice('')
    setResult(null)
    setCompleted([])

    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ request_text: cleanRequest }),
      })

      let data: unknown
      try {
        data = await response.json()
      } catch {
        throw new Error('The server returned an unreadable response.')
      }

      if (!response.ok) {
        const detail =
          data && typeof data === 'object' && 'detail' in data
            ? (data as { detail: unknown }).detail
            : null

        throw new Error(
          typeof detail === 'string'
            ? detail
            : `Analysis failed. Server status: ${response.status}`
        )
      }

      const normalized = normalizeResult(data)

      setResult(normalized)
      setCompleted(normalized.deliverables.map(() => false))
      setNotice('Analysis completed. Your workspace is ready to edit.')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to BriefReady AI. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const updateSummary = (value: string) => {
    if (!result) return
    setResult({ ...result, project_summary: value })
  }

  const updateItem = (key: SectionKey, index: number, value: string) => {
    if (!result) return
    const items = [...result[key]]
    items[index] = value
    setResult({ ...result, [key]: items })
  }

  const addItem = (key: SectionKey) => {
    if (!result) return
    const value = newItems[key].trim()
    if (!value) return

    setResult({
      ...result,
      [key]: [...result[key], value],
    })

    if (key === 'deliverables') {
      setCompleted(previous => [...previous, false])
    }

    setNewItems(previous => ({ ...previous, [key]: '' }))
  }

  const removeItem = (key: SectionKey, index: number) => {
    if (!result) return

    setResult({
      ...result,
      [key]: result[key].filter((_, i) => i !== index),
    })

    if (key === 'deliverables') {
      setCompleted(previous => previous.filter((_, i) => i !== index))
    }
  }

  const toggleDeliverable = (index: number) => {
    setCompleted(previous =>
      previous.map((value, i) => i === index ? !value : value)
    )
  }

  const getBriefText = () => {
    if (!result) return ''

    return [
      'BRIEFREADY — PROJECT BRIEF',
      '',
      'ORIGINAL CLIENT REQUEST',
      request,
      '',
      'PROJECT SUMMARY',
      result.project_summary,
      '',
      ...sectionInfo.flatMap(section => [
        section.title.toUpperCase(),
        ...(result[section.key].length
          ? result[section.key].map((item, index) => `${index + 1}. ${item}`)
          : ['No items recorded.']),
        '',
      ]),
      'DELIVERABLE CHECKLIST',
      ...result.deliverables.map((item, index) =>
        `${completed[index] ? '[DONE]' : '[PENDING]'} ${item}`
      ),
      '',
      `COMPLETION: ${completionPercent}%`,
      '',
      'IMPORTANT',
      'Suggested deliverables and AI interpretations must be confirmed with the client before becoming approved project commitments.',
    ].join('\n')
  }

  const copyBrief = async () => {
    if (!result) return
    try {
      await navigator.clipboard.writeText(getBriefText())
      setNotice('Project brief copied to clipboard.')
    } catch {
      setError('Clipboard access failed. Use the download option instead.')
    }
  }

  const exportBrief = () => {
    if (!result) return
    downloadFile(
      'BriefReady_Project_Brief.txt',
      getBriefText(),
      'text/plain;charset=utf-8'
    )
    setNotice('Project brief exported.')
  }

  const exportMarkdown = () => {
    if (!result) return
    downloadFile(
      'BriefReady_Project_Brief.md',
      getBriefText(),
      'text/markdown;charset=utf-8'
    )
    setNotice('Markdown brief exported.')
  }

  const exportJSON = () => {
    if (!result) return
    const output = {
      original_request: request,
      ...result,
      deliverable_status: result.deliverables.map((item, index) => ({
        title: item,
        completed: Boolean(completed[index]),
      })),
      completion_percentage: completionPercent,
      exported_at: new Date().toISOString(),
    }

    downloadFile(
      'BriefReady_Project_Data.json',
      JSON.stringify(output, null, 2),
      'application/json'
    )
    setNotice('Project data exported as JSON.')
  }

  const exportChecklist = () => {
    if (!result) return
    const content = [
      'BRIEFREADY — DELIVERABLES CHECKLIST',
      '',
      ...result.deliverables.map((item, index) =>
        `${completed[index] ? '[DONE]' : '[PENDING]'} ${item}`
      ),
      '',
      `Completion: ${completionPercent}%`,
    ].join('\n')

    downloadFile(
      'BriefReady_Deliverables_Checklist.txt',
      content,
      'text/plain;charset=utf-8'
    )
    setNotice('Deliverables checklist exported.')
  }

  const resetProgress = () => {
    if (!result) return
    setCompleted(result.deliverables.map(() => false))
    setNotice('Checklist progress has been reset.')
  }

  const resetWorkspace = () => {
    if (!window.confirm('Start a new project? Your current local workspace will be cleared. Export your brief first if you need a copy.')) {
      return
    }

    setRequest('')
    setResult(null)
    setCompleted([])
    setError('')
    setNotice('')
    setNewItems({
      confirmed_requirements: '',
      unclear_requirements: '',
      missing_information: '',
      client_questions: '',
      deliverables: '',
    })
    localStorage.removeItem(STORAGE_KEY)
    setRestored(false)
  }

  const sectionIcon = (key: SectionKey) => {
    switch (key) {
      case 'confirmed_requirements': return <CheckCircle2 size={19} />
      case 'unclear_requirements': return <CircleHelp size={19} />
      case 'missing_information': return <AlertCircle size={19} />
      case 'client_questions': return <MessageSquare size={19} />
      case 'deliverables': return <ListChecks size={19} />
    }
  }

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon"><WandSparkles size={22} /></div>
          <div>
            <div className="brand-name">BriefReady</div>
            <div className="brand-caption">AI PROJECT CLARITY</div>
          </div>
          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>
        <button className="nav-item active">
          <Layers3 size={18} /><span>Project analysis</span>
        </button>
        <button className="nav-item" onClick={resetWorkspace}>
          <FileText size={18} /><span>New project brief</span>
        </button>

        <div className="sidebar-divider" />
        <div className="sidebar-label">YOUR WORKFLOW</div>
        {['Client request', 'AI analysis', 'Project brief'].map((item, index) => (
          <div className="workflow-item" key={item}>
            <span className="workflow-number">0{index + 1}</span>
            <span>{item}</span>
          </div>
        ))}

        <div className="sidebar-spacer" />
        <div className="sidebar-bottom">
          <div className="plan-card">
            <div className="plan-icon"><Sparkles size={18} /></div>
            <div>
              <strong>AI-powered clarity</strong>
              <p>Turn vague ideas into structured briefs.</p>
            </div>
          </div>
          <div className="sidebar-footer">
            <span className="status-dot" /> BriefReady MVP
            <span className="version">v2.0</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>
            <div className="breadcrumb">
              Workspace <span>/</span> <strong>Project analysis</strong>
            </div>
          </div>
          <div className="topbar-right">
            <span className="ai-status">
              <span className="status-dot" /> AI engine ready
            </span>
            <div className="avatar">B</div>
          </div>
        </header>

        <div className="content-area">
          <section className="hero">
            <div className="eyebrow">
              <Sparkles size={14} /> INTELLIGENT PROJECT PLANNING
            </div>
            <h1>From vague ideas<br />to <span>clear project briefs.</span></h1>
            <p className="hero-description">
              Give us your client's rough idea. BriefReady identifies what is
              confirmed, what is unclear, what is missing, and what you need
              to ask before development begins.
            </p>
          </section>

          <section className="input-panel">
            <div className="panel-heading">
              <div className="panel-heading-left">
                <div className="heading-icon"><FileText size={19} /></div>
                <div>
                  <h2>Client project request</h2>
                  <p>Paste the original client requirements below.</p>
                </div>
              </div>
              <span className="input-tag">INPUT</span>
            </div>

            <textarea
              value={request}
              onChange={event => {
                setRequest(event.target.value)
                setError('')
              }}
              placeholder="Describe the client's project idea, requirements and expectations..."
              maxLength={MAX_REQUEST_LENGTH}
              disabled={loading}
            />

            <div className="input-meta">
              <span>{request.length.toLocaleString()} / {MAX_REQUEST_LENGTH} characters</span>
              <button
                className="example-button"
                onClick={() => {
                  setRequest(sampleRequest)
                  setError('')
                }}
                disabled={loading}
              >
                <Lightbulb size={14} /> Try example
              </button>
            </div>

            {error && (
              <div className="error-message" role="alert">
                <AlertCircle size={17} /> {error}
              </div>
            )}

            <div className="input-actions">
              <button
                className="reset-button"
                onClick={() => {
                  setRequest('')
                  setError('')
                }}
                disabled={loading}
              >
                <Trash2 size={16} /> Clear input
              </button>
              <button
                className="analyze-button"
                onClick={analyzeRequest}
                disabled={loading || request.trim().length < 20}
              >
                {loading
                  ? <><LoaderCircle className="spin" size={17} /> Analyzing...</>
                  : <><WandSparkles size={17} /> Analyze with AI <ArrowRight size={17} /></>}
              </button>
            </div>
          </section>

          {loading && (
            <div className="loading-panel" aria-live="polite">
              <div className="loading-icon">
                <LoaderCircle className="spin" size={26} />
              </div>
              <div>
                <h3>Analyzing your project request</h3>
                <p>Checking requirements, ambiguities and missing details...</p>
              </div>
            </div>
          )}

          {result && (
            <section className="results-section">
              <div className="results-header">
                <div>
                  <div className="eyebrow results-eyebrow">
                    <CheckCircle2 size={14} /> ANALYSIS COMPLETE
                  </div>
                  <h2>Your project brief</h2>
                  <p>Review, edit and organize your AI-generated analysis.</p>
                </div>
                <div className="result-actions">
                  <button className="secondary-button" onClick={copyBrief}>
                    <Copy size={16} /> Copy brief
                  </button>
                  <button className="secondary-button" onClick={exportBrief}>
                    <Download size={16} /> Export TXT
                  </button>
                  <button className="secondary-button" onClick={exportMarkdown}>
                    <FileText size={16} /> Export MD
                  </button>
                  <button className="secondary-button" onClick={exportJSON}>
                    <FileJson size={16} /> Export JSON
                  </button>
                </div>
              </div>

              {restored && (
                <div className="saved-message">
                  <CheckCircle2 size={15} /> Previous workspace restored from this browser.
                </div>
              )}

              <div className="summary-card">
                <div className="summary-top">
                  <Target size={19} /><span>PROJECT SUMMARY</span>
                </div>
                <textarea
                  className="brief-summary-editor"
                  value={result.project_summary}
                  onChange={event => updateSummary(event.target.value)}
                  aria-label="Edit project summary"
                />
              </div>

              <div className="result-grid">
                {sectionInfo.filter(section => section.key !== 'deliverables').map(section => {
                  const items = result[section.key]
                  const styleClass =
                    section.key === 'confirmed_requirements' ? 'confirmed' :
                    section.key === 'unclear_requirements' ? 'unclear' :
                    section.key === 'missing_information' ? 'missing' : 'questions'

                  return (
                    <article className={`result-card ${styleClass}`} key={section.key}>
                      <div className="result-card-heading">
                        <div className="result-card-icon">
                          {sectionIcon(section.key)}
                        </div>
                        <div>
                          <h3>{section.title}</h3>
                          <p>{section.description}</p>
                        </div>
                        <span className="item-count">{items.length}</span>
                      </div>

                      <div className="editable-list">
                        {items.map((item, index) => (
                          <div className="editable-row" key={`${section.key}-${index}`}>
                            <input
                              value={item}
                              onChange={event =>
                                updateItem(section.key, index, event.target.value)
                              }
                              aria-label={`Edit ${section.title} item ${index + 1}`}
                            />
                            <button
                              className="icon-action danger"
                              onClick={() => removeItem(section.key, index)}
                              aria-label={`Remove ${section.title} item ${index + 1}`}
                              title="Remove item"
                            >
                              <X size={15} />
                            </button>
                          </div>
                        ))}
                        {items.length === 0 && (
                          <div className="empty-result">No items recorded.</div>
                        )}
                      </div>

                      <div className="add-deliverable-row section-add-row">
                        <input
                          value={newItems[section.key]}
                          onChange={event =>
                            setNewItems(previous => ({
                              ...previous,
                              [section.key]: event.target.value,
                            }))
                          }
                          onKeyDown={event => {
                            if (event.key === 'Enter') addItem(section.key)
                          }}
                          placeholder={`Add ${section.title.toLowerCase()}...`}
                          aria-label={`Add ${section.title}`}
                        />
                        <button
                          className="add-deliverable-button"
                          onClick={() => addItem(section.key)}
                          disabled={!newItems[section.key].trim()}
                        >
                          <Plus size={15} /> Add
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>

              <section className="workspace-card">
                <div className="workspace-heading">
                  <div className="workspace-heading-icon">
                    <ListChecks size={20} />
                  </div>
                  <div>
                    <h3>Deliverables workspace</h3>
                    <p>Manage proposed outputs and track completion.</p>
                  </div>
                </div>

                <div className="progress-overview">
                  <div>
                    <span className="progress-label">DELIVERABLE COMPLETION</span>
                    <div className="progress-numbers">
                      {completedCount} of {result.deliverables.length} completed
                    </div>
                  </div>
                  <strong>{completionPercent}%</strong>
                </div>

                <div
                  className="progress-track"
                  role="progressbar"
                  aria-valuenow={completionPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Deliverable completion"
                >
                  <div
                    className="progress-fill"
                    style={{ width: `${completionPercent}%` }}
                  />
                </div>

                <div className="deliverable-editor-list">
                  {result.deliverables.map((item, index) => (
                    <div
                      className={`deliverable-editor-row ${completed[index] ? 'is-complete' : ''}`}
                      key={`deliverable-${index}`}
                    >
                      <label className="deliverable-check">
                        <input
                          type="checkbox"
                          checked={Boolean(completed[index])}
                          onChange={() => toggleDeliverable(index)}
                          aria-label={`Mark ${item} ${completed[index] ? 'incomplete' : 'complete'}`}
                        />
                        <span className="custom-check">
                          {completed[index] && <Check size={13} />}
                        </span>
                      </label>

                      <input
                        className="deliverable-text"
                        value={item}
                        onChange={event =>
                          updateItem('deliverables', index, event.target.value)
                        }
                        aria-label={`Edit deliverable ${index + 1}`}
                      />

                      <button
                        className="icon-action danger"
                        onClick={() => removeItem('deliverables', index)}
                        aria-label={`Remove deliverable ${index + 1}`}
                        title="Remove deliverable"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}

                  {result.deliverables.length === 0 && (
                    <div className="empty-result">
                      No deliverables yet. Add one below.
                    </div>
                  )}
                </div>

                <div className="add-deliverable-row">
                  <input
                    value={newItems.deliverables}
                    onChange={event =>
                      setNewItems(previous => ({
                        ...previous,
                        deliverables: event.target.value,
                      }))
                    }
                    onKeyDown={event => {
                      if (event.key === 'Enter') addItem('deliverables')
                    }}
                    placeholder="Add a new deliverable..."
                    aria-label="New deliverable"
                  />
                  <button
                    className="add-deliverable-button"
                    onClick={() => addItem('deliverables')}
                    disabled={!newItems.deliverables.trim()}
                  >
                    <Plus size={16} /> Add
                  </button>
                </div>

                <div className="workspace-actions">
                  <button className="secondary-button" onClick={exportChecklist}>
                    <Download size={15} /> Export checklist
                  </button>
                  <button className="secondary-button" onClick={resetProgress}>
                    <RotateCcw size={15} /> Reset progress
                  </button>
                </div>
              </section>

              <div className="workspace-stats">
                <div><strong>{totalItems}</strong><span>Analysis items</span></div>
                <div><strong>{result.deliverables.length}</strong><span>Deliverables</span></div>
                <div><strong>{completionPercent}%</strong><span>Completion</span></div>
              </div>

              <div className="notice-card">
                <div className="notice-icon"><Lightbulb size={19} /></div>
                <div>
                  <strong>Validate before committing</strong>
                  <p>
                    AI-generated interpretations and suggested deliverables
                    are not client-approved requirements. Confirm them with
                    the client before treating them as project commitments.
                  </p>
                </div>
              </div>

              {notice && (
                <div className="workspace-notice" role="status">
                  <CheckCircle2 size={16} /> {notice}
                </div>
              )}

              <div className="results-footer">
                <span><Activity size={15} /> Generated using BriefReady AI</span>
                <button onClick={resetWorkspace}>
                  <RefreshCw size={15} /> Start new analysis
                </button>
              </div>
            </section>
          )}

          {!result && !loading && (
            <div className="workflow-hint">
              <div className="hint-icon"><ClipboardCheck size={19} /></div>
              <div>
                <strong>What happens next?</strong>
                <p>
                  BriefReady organizes your client's request into a structured
                  analysis and an editable project brief.
                </p>
              </div>
            </div>
          )}

          <footer className="page-footer">
            <span>© 2026 BriefReady</span>
            <span>Built to make project requirements clearer.</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
