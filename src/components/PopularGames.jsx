import { ChevronRight } from "lucide-react"

import SectionHeader from "./SectionHeader"

function PopularGames() {

  return (
    <section className="px-page">
      <div className="container-page">
        <SectionHeader 
            title="Populares agora"
            subtitle="O que a comunidade está jogando esta semana"
            showLink={true}
            linkTo="#"
            linkText="Ver todos"
        />
      </div>
    </section>
  )
}

export default PopularGames