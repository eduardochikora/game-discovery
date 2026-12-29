import { games } from "../data/games"

import { ArrowRight } from 'lucide-react'

function Hero() {

    const featuredGame = games.find((game) => game.featured)

  return (
    <section>
        <div className="grid grid-cols-2 max-w-[1200px] m-auto">

            <div>
                <div>
                    <span className="text-accent-hover">JOGO DA SEMANA</span>
                    <h1>{featuredGame.name}</h1>
                </div>
                <div>
                    <p>{featuredGame.description}</p>
                    <div>
                        <span>{featuredGame.genres.map((genre) => genre)}</span>
                    </div>
                    <button className="bg-accent p-2">
                        Ver detalhes <ArrowRight />
                    </button>
                </div>
            </div>
            <img src={featuredGame.banner} alt="" />

        </div>
    </section>
  )

}

export default Hero