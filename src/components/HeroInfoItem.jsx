function HeroInfoItem({ label, value }) {

  return (
    <div className="border-1 border-line p-5 first:rounded-l-2xl last:rounded-r-2xl">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export default HeroInfoItem