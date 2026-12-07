type Logo = {
  src: string
  alt: string
  width: number
  height: number
}

export function LogoCloud({ logos }: { logos: readonly Logo[] }) {
  return (
    <div className="logo-cloud mx-auto max-w-3xl">
      <div className="logo-cloud__viewport border-y border-line">
        <div className="logo-cloud__track">
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              className="logo-cloud__group"
              aria-hidden={duplicate || undefined}
            >
              {logos.map(({ src, alt, width, height }) => (
                <li key={src} className="logo-cloud__slot">
                  <img
                    src={src}
                    alt={duplicate ? '' : alt}
                    width={width}
                    height={height}
                    loading="lazy"
                    decoding="async"
                    className="h-auto max-h-8 w-auto max-w-36"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
