export default function NavBar({ authenticated }) {
    return (
        <nav>
            {authenticated
                ? <button onClick={() => {
                    fetch('http://localhost:5000/signout', {
                        method: 'POST',
                        credentials: 'include'
                    }).then(() => window.location.reload());
                }}>Sign Out</button>
                : <button onClick={() => {
                    // hits Express /signin → Okta
                    window.location.href = 'http://localhost:5000/signin';
                }}>Sign In</button>
            }
        </nav>
    );
}