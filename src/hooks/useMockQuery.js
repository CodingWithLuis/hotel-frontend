import { useEffect, useState } from 'react'

export function useMockQuery(loader, initialValue = []) {
  const [data, setData] = useState(initialValue)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    loader().then((result) => {
      if (active) {
        setData(result)
        setLoading(false)
      }
    })
    return () => { active = false }
  }, [loader])

  return { data, loading }
}
