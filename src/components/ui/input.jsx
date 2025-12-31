import React from 'react'

const Girdi = React.forwardRef(({ className, type, ...props }, ref) => {
  return <input type={type} className={`form-girdi ${className || ''}`} ref={ref} {...props} />
})
Girdi.displayName = 'Girdi'

export { Girdi }
