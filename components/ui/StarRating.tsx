import { Star } from 'lucide-react'
import { cn } from '@/utils'

interface StarRatingProps {
  rating: number
  size?: number
  className?: string
}

export default function StarRating({ rating, size = 14, className }: StarRatingProps) {
  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          size={size}
          className={star <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}
        />
      ))}
    </div>
  )
}
