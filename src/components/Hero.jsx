import { ArrowRight } from "lucide-react"

import { games } from "../data/games"

import HeroInfoItem from "./HeroInfoItem"

function Hero() {

    const featuredGame = games.find((game) => game.featured)

  return (
    <section className="px-page">

        <div className="grid grid-cols-2 gap-12 py-15 container-page">

            <div>
                <div className="flex flex-col gap-5">
                    <span className="text-accent-hover text-xs font-bold border-l-2 pl-3 tracking-widest">JOGO DA SEMANA</span>
                    <h1 className="text-6xl font-extrabold">{featuredGame.name}</h1>
                </div>
                <div className="flex flex-col items-start gap-7 mt-6">
                    <p className="text-soft font-medium max-w-md leading-loose">{featuredGame.description}</p>
                    <div className="flex gap-3">
                        {featuredGame.genres.map((genre) => 
                            <span key={genre} className="bg-surface text-sm border border-line py-1.5 px-2.5 tracking-wide font-medium rounded-xl">
                                {genre}
                            </span>
                        )}
                    </div>
                    <button className="flex items-center gap-1 bg-accent text-sm font-semibold text-base-bg tracking-wide px-6.5 py-3.5 group rounded-xl cursor-pointer hover:bg-accent-hover hover:text-ink transition duration-300 ease-in-out">
                        Ver detalhes <ArrowRight size={18} className="hover:transition-transform duration-300 group-hover:translate-x-[3px]" />
                    </button>
                </div>
            </div>

            <img src={featuredGame.banner} alt={`Banner de ${featuredGame.name}`} className="h-full border border-line object-cover rounded-3xl shadow-[0_0_30px_rgba(139,92,246,0.25)]" />

            <dl className="grid grid-cols-4 col-span-2 border border-line rounded-2xl">
                <HeroInfoItem 
                    label="Nota" 
                    size="text-2xl" 
                    showStar={true} 
                    value={featuredGame.rating} 
                    isRating={true} 
                />
                <HeroInfoItem 
                    label="Lançamento" 
                    value={new Date(featuredGame.releaseDate).toLocaleDateString("pt-BR")}
                />
                <HeroInfoItem 
                    label="Desenvolvedor(a)" 
                    value={featuredGame.developer} 
                />
                <HeroInfoItem 
                    label="Plataformas" 
                    value={featuredGame.platforms.join(' · ')} 
                />
            </dl>
            
        </div>

    </section>
  )
}

export default Hero