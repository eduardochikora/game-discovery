import { Star } from "lucide-react"

function HeroInfoItem({ label, size = "text-base", showStar = false, value, isRating = false }) {

  return (
    <div className="flex flex-col p-5 gap-3.5">
      <dt className="text-xs text-muted tracking-widest uppercase font-semibold">
        {label}
      </dt>

      <dd className={`flex items-center gap-1.5 font-semibold ${size}`}>
        {showStar && 
        <Star size={25} 
          fill="var(--color-star)" 
          color="var(--color-star)" />
        } 
        {value}

        {isRating && <span className="text-base text-muted">/10</span>}
      </dd>
    </div>
  )
}

export default HeroInfoItem