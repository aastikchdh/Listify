import listifyLogo from '../Assets/listifylogo.png'
function Header()
{
    return(
      <>  
        <header>
        <div className="logo-heading">
          <img src={listifyLogo} alt="Listify logo" style={{ width: '50px', height: '50px' }}/>
          <h1 id="heading" style={{ display: 'inline-block' }}>
          Listify
          </h1>
          <nav>
            <a href="#convert">Convert</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <button id='login'>Login</button>
        </div>
      </header>
      </>
    );
}
export default Header