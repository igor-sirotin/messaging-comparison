/** Decorative: the name always stands next to it. */
export default function Logo({ app, large = false }) {
  return <img className={large ? 'logo logo--large' : 'logo'} src={`/logos/${app.logo}`} alt="" width="32" height="32" />
}
