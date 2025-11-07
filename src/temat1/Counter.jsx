import React, {useState} from 'react';

const Counter = () => {
    const [licznik, setLicznik] = useState(0);
    const [tekst, setTekst] = useState("");
    let isLoggedIn = false;
    return (
        <div>
            <button value={licznik} onClick={(e)=> setLicznik(licznik+1)}>{licznik}</button>
            <br/>
            <input type="text"
            value={tekst}
                   onChange={(e) => setTekst(e.target.value)}/>
            <p>{tekst}</p>

            { isLoggedIn ? <p>Witaj uzyteknowkiu 😏</p> : <p>Zaloguj si 🤓☝️</p>}

            <img src= "src/karol.png" />
        </div>
    );
};

export default Counter;