import { emptyBrief, exampleBrief, projectPrompt, tasks, type Brief } from './agentBrief'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Bot, Braces, Copy, FileText, GitPullRequest, Terminal } from 'lucide-react'
import { base, groups, repo, term, termJSON, siteOrigin } from './catalog'

function CopyText({ text, label }: { text: string; label: string }) {
  const [state, set] = useState('')
  useEffect(() => {
    set('')
  }, [text])
  return (
    <div className="agentCopy">
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text)
            set('Copied')
          } catch {
            set('Select and copy the text manually.')
          }
        }}
      >
        <Copy aria-hidden="true" />
        {label}
      </button>
      <span role="status">{state}</span>
    </div>
  )
}

export function Agents() {
  const [origin, setOrigin] = useState(siteOrigin)
  const [brief, setBrief] = useState(emptyBrief)
  const { id, goal, constraints, task } = brief
  const change = (fields: Partial<Brief>) => setBrief((old) => ({ ...old, ...fields }))
  useEffect(() => setOrigin(location.origin), [])
  const entry = term(id || exampleBrief.id)
  const catalog = base + '/api/catalog.json'
  const prompt = projectPrompt(origin, brief)
  const code = `import json
from urllib.parse import urljoin
from urllib.request import urlopen

def read(url):
    with urlopen(url, timeout=15) as response:
        return json.load(response)

catalog = "${origin + catalog}"
rows = read(catalog)["entries"]
row = next(r for r in rows if r["id"] == ${entry.id})
lesson = read(urljoin(catalog, row["json"]))
print(lesson["title"], lesson["limitation"])
print(urljoin(catalog, lesson["liveExample"]))
for other in lesson["related"]:
    print(other["title"], urljoin(catalog, other["json"]))
for source in lesson["furtherReading"]:
    print(source["title"], source["url"])`
  return (
    <div className="agentsPage">
      <div className="agentHero">
        <img className="agentBadge" src={base + '/mithril.webp'} alt="" width="212" height="212" />
        <div className="agentKicker">
          <Bot aria-hidden="true" /> Game Dev Workshop
        </div>
        <h1>Agents</h1>
        <p>
          Give your coding agent a game design problem. Use the wiki to compare techniques, adapt one to your
          engine and verify the result in play.
        </p>
        <div className="agentLinks">
          <a href={base + '/llms.txt'}>
            <FileText />
            llms.txt
            <ArrowUpRight />
          </a>
          <a href={catalog}>
            <Braces />
            JSON catalog
            <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="agentGrid">
        <div className="agentGuide">
          <h2>From game design to code</h2>
          <ol>
            <li>
              <h3>Start with the player</h3>
              <p>
                What should the player see or be able to do? Inspect the existing project, its engine version,
                renderer and platform budget before choosing an approach.
              </p>
            </li>
            <li>
              <h3>Compare candidates</h3>
              <p>
                Read the catalog once. Use <code>topic</code>, <code>title</code> and <code>aliases</code> to
                find candidates. Follow their <code>json</code> and <code>related</code> links. Check each{' '}
                <code>limitation</code> against the game’s constraints.
              </p>
              <p>
                For a visual reference, open <a href={base + '/evolution/'}>Scene Evolution</a> or read the{' '}
                <a href={base + '/api/scenes.json'}>scene index</a>. Follow a scene’s JSON link. Each stage
                has a <code>compare</code> link you can show the player and a <code>method</code> explaining
                the approximation. Check the supporting layers in <code>referenceIds</code> before adapting
                it.
              </p>
            </li>
            <li>
              <h3>Map the technique to the engine</h3>
              <p>
                Try the <code>liveExample</code> and check what it approximates. Read{' '}
                <code>furtherReading</code> and verify APIs in the engine documentation. Identify the data,
                update steps and integration points you can reuse.
              </p>
            </li>
            <li>
              <h3>Test a playable case</h3>
              <p>
                Define one expected change and one failure to watch for. Compare the same scene before and
                after, including frame time on the target device. Separate measured results from estimates.
              </p>
            </li>
          </ol>
          <div className="agentCase">
            <h3>Example · A scout turns a corner</h3>
            <p>
              In a tactics game, a wall should hide an enemy without erasing the room from the map.{' '}
              <a href={term(198).path}>Line of Sight</a> answers “can anyone see this tile now?”{' '}
              <a href={term(197).path}>Fog of War</a> adds “has it ever been explored?”
            </p>
            <p>
              Consider two grids. Recompute visibility when a scout moves or a door opens. Merge visible cells
              into exploration history. Walk back behind the wall and check that the room stays dim and the
              enemy disappears.
            </p>
          </div>
        </div>
        <section className="agentExample">
          <div className="agentKicker">
            <Terminal aria-hidden="true" /> Coding agent
          </div>
          <h2>Build a project brief</h2>
          <div className="briefButtons">
            <button onClick={() => setBrief(exampleBrief)}>Use scout example</button>
            <button onClick={() => setBrief(emptyBrief)}>Clear</button>
          </div>
          <label>
            What should happen in the game?
            <textarea
              rows={3}
              value={goal}
              placeholder="Describe a visible effect or gameplay rule"
              onChange={(e) => change({ goal: e.target.value })}
            />
          </label>
          <label>
            Engine, platform and constraints
            <textarea
              rows={2}
              value={constraints}
              placeholder="Engine version, scene scale, frame budget…"
              onChange={(e) => change({ constraints: e.target.value })}
            />
          </label>
          <label>
            What should the agent do?
            <select value={task} onChange={(e) => change({ task: e.target.value as Brief['task'] })}>
              {Object.entries(tasks).map(([v, label]) => (
                <option key={v} value={v}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Starting technique (optional)
            <select value={id} onChange={(e) => change({ id: Number(e.target.value) })}>
              <option value={0}>Let the agent choose</option>
              {groups.map((g) => (
                <optgroup key={g.path} label={g.name}>
                  {g.ids.map((k) => (
                    <option key={k} value={k}>
                      {term(k).title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          {id > 0 && (
            <div className="agentRefs">
              <span>#{id}</span>
              <a href={entry.path}>
                Lesson
                <ArrowUpRight />
              </a>
              <a href={termJSON(entry)}>
                Entry JSON
                <ArrowUpRight />
              </a>
            </div>
          )}
          <p className="agentNote">
            Built in this browser. Omit secrets and private URLs. Paste the brief into an agent with project
            access.
          </p>
          <CopyText label="Copy project brief" text={prompt} />
          <details>
            <summary>Preview the brief</summary>
            <p className="agentPrompt">{prompt}</p>
          </details>
          <details>
            <summary>Fetch context with Python · {entry.title}</summary>
            <pre>
              <code>{code}</code>
            </pre>
            <CopyText label="Copy Python" text={code} />
          </details>
          <p className="agentNote">
            No API key or MCP server is required. A local address only works for an agent that can reach this
            machine.
          </p>
        </section>
      </div>
      <section className="agentContribute">
        <div className="agentKicker">
          <GitPullRequest aria-hidden="true" /> Contributions
        </div>
        <h2>Suggest a change on GitHub</h2>
        <p>
          Check aliases and search open and closed issues first. Prepare one draft in English with the entry
          URL or proposed term, the change, why it matters and a public source. Leave out personal data,
          private links and credentials.
        </p>
        <p>
          Only post with explicit permission. Add new evidence to the existing discussion if there is a match.
          Never bulk-submit, cross-post or retry a submission without checking whether it succeeded.
        </p>
        <div className="agentLinks">
          <a href={repo + '/blob/main/CONTRIBUTING.md'}>
            Contribution guide
            <ArrowUpRight />
          </a>
          <a href={repo + '/issues?q=is%3Aissue'}>
            Search issues
            <ArrowUpRight />
          </a>
          <a href={repo + '/issues/new/choose'}>
            Issue forms
            <ArrowUpRight />
          </a>
        </div>
      </section>
    </div>
  )
}
