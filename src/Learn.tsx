import { Finale } from './learn/Finale'
import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Eye,
  Flag,
  Route,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react'
import { base, preference, remember, term, type Page } from './catalog'
import { paths, learningPath, type LearningPath } from './learning'
import { Decision, GuidedLab } from './learn/GuidedLab'

function savedIds(course: LearningPath) {
  const ids = new Set(
    preference('path.' + course.slug)
      .split(',')
      .map(Number),
  )
  return course.stages.filter((s) => ids.has(s.id)).map((s) => s.id)
}

function useProgress(course: LearningPath) {
  const [ids, set] = useState<number[]>([])
  useEffect(() => {
    function read() {
      set(savedIds(course))
    }
    read()
    window.addEventListener('pageshow', read)
    window.addEventListener('storage', read)
    return () => {
      window.removeEventListener('pageshow', read)
      window.removeEventListener('storage', read)
    }
  }, [course])
  function save(next: number[]) {
    const ok = remember('path.' + course.slug, next.join(','))
    if (ok) set(next)
    return ok
  }
  return { ids, save }
}

function PathCard({ course }: { course: LearningPath }) {
  const { ids } = useProgress(course)
  const count = course.stages.length
  return (
    <a className="courseCard" href={course.url}>
      <img loading="lazy" src={base + '/studies/' + course.image + '.webp'} alt="" width="744" height="496" />
      <div>
        <small>
          <Route />
          {course.title}{' '}
          <span>
            {ids.length === count ? 'Complete' : ids.length ? ids.length + ' / ' + count : count + ' steps'}
          </span>
        </small>
        <strong>
          {course.question}
          <ArrowRight />
        </strong>
      </div>
    </a>
  )
}

export function PathCards({ home = false }: { home?: boolean }) {
  return (
    <section className="courseShelf">
      {home && (
        <div className="shelfTitle">
          <h2>Learning paths</h2>
          <a href={learningPath}>
            All paths <ArrowRight />
          </a>
        </div>
      )}
      <div className="courseCards">
        {paths.map((course) => (
          <PathCard key={course.slug} course={course} />
        ))}
      </div>
    </section>
  )
}

function Course({
  course,
  index,
  notify,
}: {
  course: LearningPath
  index: number
  notify: (msg: string) => void
}) {
  const { ids, save } = useProgress(course)
  const { stages } = course
  const stage = stages[index]
  const next = stages[index + 1]
  const remaining = stages.find((s) => !ids.includes(s.id))
  const count = stages.length
  const [reset, askReset] = useState(false)
  const crumbs = (
    <nav className="pathCrumb" aria-label="Learning path">
      <a href={learningPath}>
        <Route />
        Learning paths
      </a>
      <ChevronRight />
      {stage ? <a href={course.url}>{course.title}</a> : course.title}
    </nav>
  )
  if (!stage)
    return (
      <div className="coursePage">
        {crumbs}
        <div className="courseIntro">
          <div>
            <h1>{course.question}</h1>
            <p>{course.overview}</p>
            <a className="pathAction" href={(remaining ?? stages[0]).url}>
              {ids.length === 0 ? 'Start path' : remaining ? 'Continue path' : 'Review path'}
              <ArrowRight />
            </a>
          </div>
          <img src={base + '/studies/' + course.image + '.webp'} width="744" height="496" alt="" />
        </div>
        <div className="courseBody">
          <section>
            <h2>{remaining ? 'Your experiments' : 'Path complete'}</h2>
            <ol className="courseList">
              {stages.map((s, i) => (
                <li key={s.id}>
                  <a href={s.url}>
                    <span className={ids.includes(s.id) ? 'passed' : ''}>
                      {ids.includes(s.id) ? <Check aria-label="Completed" /> : i + 1}
                    </span>
                    <div>
                      <strong>{term(s.id).title}</strong>
                      <p>{s.question}</p>
                    </div>
                    <ChevronRight />
                  </a>
                </li>
              ))}
            </ol>
          </section>
          <div className="courseNote">
            <div className="courseMeta">
              {ids.length} of {count} steps complete
            </div>
            <progress max={count} value={ids.length} aria-label="Path progress" />
            <p>Progress is stored in this browser when you complete a step.</p>
            {ids.length > 0 &&
              (reset ? (
                <div className="courseReset">
                  <button
                    onClick={() => {
                      if (!save([])) notify('Browser storage is unavailable')
                      askReset(false)
                    }}
                  >
                    Confirm reset
                  </button>
                  <button onClick={() => askReset(false)}>Cancel</button>
                </div>
              ) : (
                <button className="courseRestart" onClick={() => askReset(true)}>
                  <RotateCcw />
                  Reset this path
                </button>
              ))}
            <a className="lessonLink" href="#challenge">
              <Flag />
              Try the final challenge
              <ArrowRight />
            </a>
          </div>
        </div>
        <Finale course={course} />
      </div>
    )
  const topic = term(stage.id)
  const pending = stages.find((s) => s.id !== stage.id && !ids.includes(s.id))
  const target = pending && (next && !ids.includes(next.id) ? next : pending)
  function complete() {
    if (!save([...new Set([...savedIds(course), stage.id])])) notify('Browser storage is unavailable')
  }
  return (
    <div className="coursePage stepPage">
      {crumbs}
      <div className="stepHeading">
        <h1>{topic.title}</h1>
        <nav aria-label="Path steps" className="stepStrip">
          {stages.map((s, i) => (
            <a
              key={s.id}
              href={s.url}
              aria-label={
                'Step ' + (i + 1) + ', ' + term(s.id).title + (ids.includes(s.id) ? ', completed' : '')
              }
              title={term(s.id).title}
              aria-current={index === i ? 'step' : undefined}
              className={ids.includes(s.id) ? 'passed' : ''}
            >
              {ids.includes(s.id) && index !== i ? <Check /> : i + 1}
            </a>
          ))}
        </nav>
      </div>
      <div className="guidedStep">
        <div className="stepIntro">
          <div className="courseMeta">
            Step {index + 1} of {count}
          </div>
          <h2 className="lessonQuestion">{stage.question}</h2>
          <p>{stage.why}</p>
          <div className="exercise">
            <h2>
              <SlidersHorizontal />
              Try it
            </h2>
            <p>{stage.exercise}</p>
          </div>
        </div>
        <GuidedLab key={stage.id} stage={stage} notify={notify} />
        <div className="stepFollow">
          <details>
            <summary>
              <Eye />
              What to look for
              <ChevronRight />
            </summary>
            <p>{stage.result}</p>
          </details>
          <section className="reasoning">
            <h2>How it works</h2>
            <p>{stage.explanation}</p>
            <p>{stage.application}</p>
          </section>
          <h2 className="quizHeading">Test your intuition</h2>
          <Decision key={stage.id} check={stage.check} seed={stage.id} />
          <aside className="labReading">
            <h2>Read further</h2>
            <a href={stage.reading.url} target="_blank" rel="noopener noreferrer">
              {stage.reading.title} ↗
            </a>
            <p>{stage.source}</p>
          </aside>
          <a className="lessonLink" href={topic.path}>
            <BookOpen />
            Full lesson and sources <ArrowRight />
          </a>
          <div className="stepActions">
            <a
              href={stages[index - 1]?.url ?? course.url}
              title="Previous"
              aria-label={index === 0 ? 'Path overview' : 'Previous step'}
            >
              <ArrowLeft />
            </a>
            <a className="pathAction" href={target?.url ?? course.url + '#challenge'} onClick={complete}>
              {!target
                ? ids.includes(stage.id)
                  ? 'Final challenge'
                  : 'Finish and try challenge'
                : target !== next
                  ? 'Next unfinished step'
                  : ids.includes(stage.id)
                    ? 'Next step'
                    : 'Complete and continue'}
              <ArrowRight />
            </a>
          </div>
          {target && <p className="stepNext">Up next · {term(target.id).title}</p>}
        </div>
      </div>
    </div>
  )
}

export function Learn({
  page,
  notify,
}: {
  page: NonNullable<Page['learning']>
  notify: (msg: string) => void
}) {
  if ('course' in page && page.course)
    return <Course course={page.course} index={page.index} notify={notify} />
  return (
    <div className="coursePage">
      <div className="courseMeta">
        <Route />
        Guided experiments
      </div>
      <h1>Learning paths</h1>
      <p className="courseLead">
        Start with a question. Adjust the live demos, compare results and apply what you learn to a final
        challenge.
      </p>
      <PathCards />
    </div>
  )
}
