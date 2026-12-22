const Logo = ({
  iconOnly = false,
  showTagline = false,
  size = 40,
  variant = 'default',
  className = '',
  iconClassName = '',
  nameClassName = '',
  textClassName = '',
  taglineClassName = '',
}) => {
  const textColor = variant === 'inverse' ? 'text-white' : 'text-[#701F32]'

  return (
    <span
      role="img"
      aria-label={showTagline ? 'Campus Connect. Connect. Learn. Grow.' : 'Campus Connect'}
      className={`inline-flex min-w-0 items-center gap-3 ${className}`}
    >
      <img
        src="/logo.svg.png"
        alt=""
        aria-hidden="true"
        className={`block max-w-none shrink-0 object-contain ${iconClassName}`}
        style={{ height: size, width: 'auto' }}
      />
      {!iconOnly && (
        <span className={`min-w-0 leading-tight ${nameClassName}`}>
          <span className={`block truncate font-semibold tracking-wide ${textColor} ${textClassName}`}>
            Campus Connect
          </span>
          {showTagline && (
            <span className={`mt-1 block truncate text-xs ${variant === 'inverse' ? 'text-white/75' : 'text-[#716B63]'} ${taglineClassName}`}>
              Connect. Learn. Grow.
            </span>
          )}
        </span>
      )}
    </span>
  )
}

export default Logo
