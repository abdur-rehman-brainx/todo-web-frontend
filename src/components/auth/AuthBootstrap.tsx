import { useEffect } from 'react'
import { initializeAuth } from '@/store/authSlice'
import { useAppDispatch } from '@/store/hooks'

export function AuthBootstrap() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(initializeAuth())
  }, [dispatch])

  return null
}
