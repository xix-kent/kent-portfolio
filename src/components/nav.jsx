function Header({setCurrentPage}) {
    return (
        <header>
        <nav>
            <button onClick={()=>setCurrentPage("home")}>Home</button>
            <button onClick={()=>setCurrentPage("about")}>About</button>
            <button onClick={()=>setCurrentPage("services")}>Services</button>
            <button onClick={()=>setCurrentPage("contact")}>Contact</button>
        </nav>
        </header>
    );
}

export default Header;