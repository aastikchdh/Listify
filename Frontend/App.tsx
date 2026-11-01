const clientId : String = import.meta.env.VITE_CLIENT_ID;
import Header from './Header.tsx'
function App() {
  return (
    <>
      <Header/>
      <main style={{ textAlign: 'center' }}>
        <div id="content">
          <p style={{color: '#A78BFA', textAlign:'center'}}>Your one-stop destination for playlist conversion</p>
          <p>
            Easily convert ANY Spotify playlist to a YouTube Music playlist
            and vice versa, along with a list of the songs that couldn't be
            found on the platform.
          </p>
          <h2 style={{ color: '#A78BFA' }}>Why use Listify:</h2>
          <ul>
            <li>
              Speed and convenience — Listify helps you transfer your
              playlists to other platforms with blazing-fast speed.
            </li>
            <li>
              Security — Listify NEVER stores your login credentials.
              Convert playlists freely without worrying about hackers
              stealing your data &lt;3
            </li>
            <li>
              If a song couldn't be found during conversion, display a list
              of suggestions that closely match the desired song.
            </li>
          </ul>
        </div>
        <div>
          <button id="convert"><img src='../Assets/Spotify_Full_Logo_RGB_White.png' alt='Spotify' width={80} height={25}/>→ <img src="../Assets/YouTube_2024__White_.png" alt="YouTube" width={80} height={25}/></button>
          <button id="convert">YouTube → Spotify</button>
        </div>
      </main>
      <footer id="contact" style={{textAlign: 'center'}}>
        <p id="copyright">
          Copyright &copy; Listify. Not affiliated with Spotify or YouTube.
        </p>
      </footer>
    </>
  )
}

export default App
