## Secure next-auth uppdateringar

<ul>
    <li>
        <h3>CSRF tokens</h2>
        <p>
            Användare som försöker logga in måste gå igenom ett två steg process,
            Först Måste de skicka in användarnamn för att få en session ID och CSRF token
            när man låggat in med lösenordet så läggs användarens session "SignedIn" State
            till true
        </p>
    </li>
    <li><h3> Rate limiting </h3></li>
    <li><h3> XSS </h3></li>
</ul>