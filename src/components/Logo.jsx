/** Decorative: the name always stands next to it. */
export default function Logo({ app, size = 'medium' }) {
  return <img className={`logo logo--${size}`} src={`/logos/${app.logo}`} alt="" width="32" height="32" />
}
