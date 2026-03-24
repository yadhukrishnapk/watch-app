import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-primary-600 text-white shadow-lg shadow-primary-600/20 hover:bg-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
  secondary:
    'border border-gray-300 dark:border-surface-border text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-surface-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
  ghost:
    'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-2.5 text-sm',
  lg: 'px-8 py-3 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 ${variants[variant]} ${sizes[size]} ${className}`

  const Component = href ? motion.a : motion.button

  return (
    <Component
      href={href}
      className={classes}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      {...props}
    >
      {children}
    </Component>
  )
}
