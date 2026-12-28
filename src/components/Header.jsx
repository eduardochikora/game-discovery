import Logo from "../assets/gamediscovery-logo.png"

function Header() {

  return (
    <header className="border-1 border-line">

        <div className="flex items-center justify-between pt-3.5 pb-3.5 m-auto max-w-[1200px]">

            <a href="">
              <img src={Logo} alt="Logo GameDiscovery" className="max-w-[220px]"/>
            </a>

            <nav aria-label="Navegação principal" className="text-muted font-medium">
              <ul className="flex gap-12">
                <li>
                  <a href="">Início</a>
                </li>
                <li>
                  <a href="">Explorar</a>
                </li>
                <li>
                  <a href="">Gêneros</a>
                </li>
              </ul>
            </nav>

        </div>

    </header>
  )

}

export default Header