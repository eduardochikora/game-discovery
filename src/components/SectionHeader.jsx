import { ChevronRight } from "lucide-react"

function SectionHeader({ title, subtitle, showLink = false, linkTo, linkText }) {

  return (
    <header className="flex justify-between">
        <div className="flex flex-col justify-end">
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="text-muted font-medium mt-2">{subtitle}</p>
        </div>
        {showLink && 
            <a href={linkTo} className="flex items-end font-semibold">
                {linkText} <ChevronRight />
            </a>
        }
    </header>
  )
}

export default SectionHeader