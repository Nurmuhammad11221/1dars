function Navbar() {
    return (
        <>
        <div className="nav">

                <div className="nav__left">

                    <ul className="menu">
                        <li><a href="#">Movies</a></li>
                        <li><a href="#">Series</a></li>
                        <li><a href="#">Channels</a></li>
                        <li><a href="#">Music</a></li>
                    </ul>
                </div>



            <div class="nav__right">

                <div class="search">

                </div>

                <div class="signin">
                    <a href="#">Sign in</a>
                </div>

                <button id="open__button">

                </button>

            </div>
        </div>


        </>
    )
}

export default Navbar;