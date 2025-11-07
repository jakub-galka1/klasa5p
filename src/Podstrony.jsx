import React from 'react';
import {BrowserRouter, Route, Routes, Link, useNavigate, useParams, Navigate} from "react-router-dom";

const Podstrony = () => {
    function Home(){
        return(
                <>
                    <h2>Strona główna</h2>
                </>
            )
    }

    function About(){
        const navigate = useNavigate();
        const kontakt = () =>{
            navigate("/contact");
        }
        return(
            <>
                <h2>O nas</h2>
                <button onClick={kontakt}>Przejdź do kontakt</button>
                <button onClick={kontakt}>Przejdź do kontakt</button>
            </>
        )
    }

    function Contact(){
        return(
            <>
                <h2>Kontakt</h2>
            </>
        )
    }

    function NotFound(){
        return(
            <>
                <h2>404 – Strona nie istnieje</h2>
            </>
        )
    }

    function Login(){
        const navigate = useNavigate();
        const dashboard = () =>{
            navigate("/dashboard");
        }
        return(
            <>
                <h2>Formularz logowania: </h2>
                Login: <input type="text"/> <br/>
                Hasło: <input type="password"/> <br/>
                <button onClick={dashboard}>Zaloguj</button>
            </>
        )
    }

    function Dashboard(){
        return(
            <>
                <h2>Witaj w dashboard</h2>
            </>
        )
    }

    function OldAbout(){
        const navigate = useNavigate();
        const about = () =>{
            navigate("/about");
        }
        return(
            <>
                 <Navigate to="/about" />
            </>
        )
    }


    function User(){
        const {id} = useParams();
        return(
            <>
                <h2>Profil użytkownika o id: {id}</h2>
            </>
        )
    }

    function Product(){
        const {category, id} = useParams();
        return(
            <>
                <h2>Produkt {id} z kategorii {category}</h2>
            </>
        )
    }

    function Profile(){
        const {username} = useParams();

        if(username){
            return(
                <>
                    <h2>Profil użytkownika {username}</h2>
                </>
            )
        }
        else{
            return(
                <>
                    <h2>Nie wybrano użytkownika</h2>
                </>
            )
        }

    }

    function History(){
        const navigate = useNavigate();
        const doprzodu = () =>{
            navigate(1);
        }

        const dotylu = () =>{
            navigate(-1);
        }
        return(
            <>
                <h2>Nawiguj się</h2> <br/>
                <button onClick={dotylu}>Wstecz</button>
                <button onClick={doprzodu}>Dalej</button>
            </>
        )
    }

    function Products(){
        const {idproduktu} = useParams();

        const navigate = useNavigate();



        if(idproduktu){
            return(
                <>
                    <h2>Produkt o id {idproduktu}</h2>
                </>
            )
        }
        else{
            return(
                <>
                    <h2>Lista produktów: </h2>
                    <ul>
                        <li><Link to="/products/1">Produkt 1</Link></li>
                        <li><Link to="/products/2">Produkt 2</Link></li>
                        <li><Link to="/products/3">Produkt 3</Link></li>
                    </ul>
                </>
            )
        }
    }

    function Cart(){
        return (
            <>
                <h2>Twój koszyk</h2>
            </>
        )

    }

    function Checkout(){
        return (
            <>
                <h2>Kasa</h2>
            </>
        )

    }
    return (
        <div>
            <BrowserRouter>
                <ul>
                    <li><Link to="/">Strona główna</Link></li>
                    <li><Link to="/about">O nas</Link></li>
                    <li><Link to="/contact">Kontakt</Link></li>
                    <li><Link to="/user/1">Użytkownik 1</Link></li>
                    <li><Link to="/user/2">Użytkownik 2</Link></li>
                    <li><Link to="/user/3">Użytkownik 3</Link></li>
                    <li><Link to="/login">Logowanie</Link></li>
                    <li><Link to="/oldabout">Old about</Link></li>
                    <li><Link to="/product/zupa/99">Produkt przykladowy</Link></li>
                    <li><Link to="/profile/testeraplikacji">Profil przykladowy</Link></li>
                    <li><Link to="/history">History</Link></li>
                    <li>Sklep internetowy: </li>
                    <li><Link to="/products">Produkty</Link></li>
                    <li><Link to="/cart">Koszyk</Link></li>
                    <li><Link to="/checkout">Podsumowanie zamówienia</Link></li>

                </ul>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About/>} />
                    <Route path="/contact" element={<Contact/>} />
                    <Route path="/login" element={<Login/>} />
                    <Route path="/oldabout" element={<OldAbout/>} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/user/:id" element={<User/>} />
                    <Route path="/product/:category/:id" element={<Product/>} />
                    <Route path="/*" element={<NotFound/>} />
                    <Route path="/profile/:username?" element={<Profile/>} />
                    <Route path="/history" element={<History/>} />
                    <Route path="/cart" element={<Cart/>} />
                    <Route path="/checkout" element={<Checkout/>} />
                    <Route path="/products/:idproduktu?" element={<Products/>} />

                </Routes>
            </BrowserRouter>


        </div>
    );
};

export default Podstrony;