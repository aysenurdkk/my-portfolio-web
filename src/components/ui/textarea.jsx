import React from 'react'

const MetinAlani = React.forwardRef(({ className, ...props }, ref) => {
  return <textarea className={`form-girdi ${className || ''}`} ref={ref} {...props} />
})
MetinAlani.displayName = 'MetinAlani'

export { MetinAlani }
