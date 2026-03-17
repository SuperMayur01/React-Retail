// Generic card wrapper for reusability
import { ReactNode } from 'react'
import { cn } from '../../utils/cn'

interface CardProps {
  children: ReactNode
  className?: string
  header?: ReactNode
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  header
}) => {
  return (
    <div className={cn('beautiful-card', className)}>
      {header && (
        <div className="beautiful-card-header">
          {header}
        </div>
      )}
      <div className="beautiful-card-content">
        {children}
      </div>
    </div>
  )
}
