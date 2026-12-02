export default function Button({ href, variant = 'solid', children, ...rest }) {
  return <a className={`btn btn--${variant}`} href={href} {...rest}>{children}</a>;
}
