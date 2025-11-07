import React, {useState} from 'react';

const Cwiczenia3 = () => {
    const [dane, setDane] = useState([]);
    const [user, setUser] = useState({imie: "Anna", wiek: 20});
    const [on,setOn] = useState(false);
    const [pokaz,setPokaz] = useState(true);
    const [krok,setKrok] = useState(0);
    const [kolor,setKolor] = useState({x: 255, y: 255, z: 255});
    let [licznik,setLicznik] = useState(0);
    const [czas,setCzas] = useState(0);
    const [lajks,setLajks] = useState({like: 0, dislike: 0});
    const [uzyt, setUzyt] = useState({name: "", age: ""});
    const [lista, setLista] = useState([]);


    function paragraf(){
        setUzyt({...uzyt, name: document.getElementById("imie").value.toString(), age: document.getElementById("age").value.toString()});

    }

    function listaczymaszczyste(){
        setLista([...lista, document.getElementById("produkt").value.toString()])
    }


    function dodajDane(){
        setDane([...dane, "Nowa wartość"]);
    }

    function dodajKrok(){
        setKrok(krok => krok + 1);
    }

    function lajkuje(){
        setLajks({...lajks, like: lajks.like + 1});
    }

    function dislajkuje(){
        setLajks({...lajks, dislike: lajks.dislike + 1});
    }
    function zmienWiek(){
        setUser({...user, wiek: user.wiek + 1});
    }

    function zmienKolor() {
       setKolor({...kolor, x: Math.random() * 256, y: Math.random() * 256, z:  Math.random() * 256 }) ;
    }


    return (
        <div id="glowny" style={{ backgroundColor: `rgb(${kolor.x}, ${kolor.y}, ${kolor.z})`}}>
            <button onClick={() => setOn(!on)}>{on ? "Włączone" : "Wyłączone"}</button> <br/> <br/>
            <button onClick={zmienWiek}>
                Zmien wiek
            </button>
            <p>{user.name} ma {user.wiek} lat.</p>
            <button onClick={dodajDane}>
                Dodaj dane
            </button>
            <ul>
                {
                    dane.map((dane, index) => <li key={index}>
                        {dane}
                    </li> )
                }
            </ul>

            <h3>Zad1.</h3>

            <button onClick={dodajKrok}>
                Zrob krok
            </button>
            <p>Zrobiłeś {krok} kroków.</p>

            <h3>Zad2.</h3>
            <button onClick={() => setPokaz(!pokaz)}>{pokaz ? "Schowaj" : "Pokaz"}</button> <br/>
            <p style={{visibility: pokaz ? "visible" : "hidden"}}>Tekst</p>

            <h3>Zad3.</h3>
            <button onClick={zmienKolor}>
                Zmien kolor
            </button>

            <h3>Zad4.</h3>
            <button onClick={() => setLicznik( licznik + 1) } onDoubleClick={() => setLicznik( licznik = 0)}>
                Licznik
            </button>
            <p>{licznik}</p>

            <h3>Zad5.</h3>
            <input type="text" id="produkt"/>
            <button onClick={listaczymaszczyste}>Dodaj</button>
            <ul>
                {
                    lista.map((jajuszko) => <li>{jajuszko}</li>)
                }
            </ul>
            <h3>Zad6.</h3>
            <button onClick={() => setCzas( czas + 5) }>
                Zwieksz czas
            </button>
            <p>{czas}</p>

            <h3>Zad7.</h3>
            <button onClick={lajkuje}>
                Like
            </button>
            <button onClick={dislajkuje}>
                Dislike
            </button>
            <p>Likes: {lajks.like} | Dislikes: {lajks.dislike} </p>

            <h3>Zad8.</h3>
                Imie: <input type="text" id="imie"/> <br/>
                Wiek: <input type="number" id="age"/> <br/>
                <button onClick={paragraf}>ZAPISZ</button>

              <p>
                  Imie: {uzyt.name} <br/>
                  Wiek: {uzyt.age}
              </p>
        </div>
    );
};

export default Cwiczenia3;