import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hello from "./temat1/Hello.jsx";
import Greeting from "./temat1/Greeting.jsx";
import List from "./temat1/List.jsx";
import Counter from "./temat1/Counter.jsx";
import UserCard from "./temat1/UserCard.jsx";
import Cwiczenia2 from "./cwiczenia2/Cwiczenia2.jsx";
import Cwiczenia3 from "./cwiczenia3/Cwiczenia3.jsx";
import Egzamin from "./Egzamin.jsx";
import Podstrony from "./Podstrony.jsx";
import Powitanie from "./useEffect/Powitanie.jsx";
import PierwszeRysowanie from "./useEffect/PierwszeRysowanie.jsx";
import Klikacz from "./useEffect/Klikacz.jsx";
import Zegar from "./useEffect/Zegar.jsx";
import LicznikZProgiem from "./useEffect/LicznikZProgiem.jsx";
import StatusSieci from "./useEffect/StatusSieci.jsx";
import Informacje from "./useEffect/Informacje.jsx";
import styled from 'styled-components';
import Welcome from "./styled/Welcome.jsx";
import Card from "./styled/Card.jsx";
import Button from "./styled/Button.jsx";
import UserProfile from "./styled/UserProfile.jsx";
import StyledExample from "./styled/StyledExample.jsx";
import StyledButton from "./styled/StyledButton.jsx";
import AlertBox from "./styled/AlertBox.jsx";

const Alert = styled.div`
  background-color: ${(props) => props.bg || "lightgray"};
  color: ${(props) => (props.bg === "red" ? "white" : "black")};
  padding: 10px;
  border-radius: 5px;
`;

function App() {
    const [licznik, setLicznik] = useState(0);
    const [wiadomosc, setWiadomosc] = useState("");
    const zmianaWiadomosci = () =>{
        setLicznik(prev=>prev+1)
        setWiadomosc("Wiadomość: " + licznik)
    }
  return (
    <>
        {/*<h1>Witaj w React vitek!!😒😒😒😒😒😒</h1>*/}
        {/*<Hello />*/}
        {/*<Greeting imie={"Vitek"} />*/}
        {/*<Greeting imie={"Reakcie"} />*/}
        {/*<List />*/}
        {/*<Counter />*/}
        {/*<UserCard imie={"Maciek"} wiek={"50"} miasto={"Maćków"} />*/}

      {/*{<Cwiczenia2 />}*/}
      {/*{<Cwiczenia3 />}*/}

      {/*<Egzamin />*/}

      {/*  <Podstrony />*/}


        {/*<Powitanie />*/}
        {/*<PierwszeRysowanie/>*/}
        {/*<Klikacz />*/}
        {/*<Zegar />*/}
        {/*<LicznikZProgiem />*/}
        {/*<StatusSieci />*/}
        {/*<button onClick={zmianaWiadomosci}>Zwiększ</button>*/}
        {/*<Informacje wiadomosc={wiadomosc} />*/}

        <Alert>Neutral</Alert>
        <Alert bg="red">Kolor czerwony</Alert>
        <Alert bg="green">Kolor zielony</Alert>

        <Welcome />
        <Card />
        <Button />
        <UserProfile />
        <StyledExample />
        <StyledButton />
        <AlertBox />


    </>
  )
}

export default App
