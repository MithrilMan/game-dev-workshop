import { useEffect, useState } from 'react'
import { ArrowRight, Route } from 'lucide-react'
import { base, preference, remember } from './catalog'
import { paths, learningPath, type LearningPath } from './learning'

export function savedIds(course: LearningPath) {
  const ids = new Set(
    preference('path.' + course.slug)
      .split(',')
      .map(Number),
  )
  return course.stages.filter((s) => ids.has(s.id)).map((s) => s.id)
}

export function useProgress(course: LearningPath) {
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
