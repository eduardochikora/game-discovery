import { games } from "../data/games"

import { ArrowRight } from 'lucide-react'
import HeroInfoItem from "./HeroInfoItem"

function Hero() {

    const featuredGame = games.find((game) => game.featured)

  return (
    <section className="max-w-300 px-3.5 m-auto">
        <div className="grid grid-cols-2 py-15">

            <div>
                <div className="flex flex-col gap-5">
                    <span className="text-accent-hover text-xs font-bold border-l-2 pl-3 tracking-widest">JOGO DA SEMANA</span>
                    <h1 className="text-6xl font-extrabold">{featuredGame.name}</h1>
                </div>
                <div className="flex flex-col items-start gap-7 mt-6">
                    <p className="text-soft font-medium max-w-md leading-loose">{featuredGame.description}</p>
                    <div className="flex gap-3">
                        {featuredGame.genres.map((genre) => 
                            <span className="bg-surface text-sm border-1 border-line py-1.5 px-2.5 tracking-wide font-medium rounded-xl">{genre}</span>
                        )}
                    </div>
                    <button className="flex items-center gap-2 bg-accent text-sm font-semibold text-base-bg tracking-wide px-6.5 py-3.5 rounded-xl cursor-pointer hover:bg-accent-hover transition duration-300 ease-in-out">
                        Ver detalhes <ArrowRight size={18} />
                    </button>
                </div>
            </div>
            <img src={featuredGame.banner} alt={`Banner de ${featuredGame.name}`} className="h-full border-1 border-line object-cover rounded-3xl"/>

        </div>

        <dl className="grid grid-cols-4">
            <HeroInfoItem label="Nota" value={`${featuredGame.rating} / 10`} />
            <HeroInfoItem label="Lançamento" value={new Date(featuredGame.releaseDate).toLocaleDateString("pt-BR")} />
            <HeroInfoItem label="Desenvolvedor(a)" value={featuredGame.developer} />
            <HeroInfoItem label="Plataformas" value={featuredGame.platforms.join(' · ')} />
        </dl>

    </section>
  )

}

export default Hero