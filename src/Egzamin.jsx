import React, {useState} from 'react';
import { dane as danePoczatkowe } from './dane.js';
const Egzamin = () => {
    const [filtry, setFiltry] = useState({
        kwiaty: true,
        zwierzeta: true,
        auta: true
    });

    const [dane, setDane] = useState(danePoczatkowe);

    const filtruj = (e) => {
        const {name, checked} = e.target;
        setFiltry(prev => ({...prev, [name]: checked}));
    }

    const filtrujDane = dane.filter(img => {
        if (img.category === 1 && filtry.kwiaty) return true;
        if (img.category === 2 && filtry.zwierzeta) return true;
        if (img.category === 3 && filtry.auta) return true;
        return  false;
    });

    const policzPobrania = (id) => {
        setDane(prev => prev.map(
            img => img.id === id ? { ...img, downloads: img.downloads + 1} : img
        ));
    };

    return (
        <>
            <h1>Kategorie zdjęć</h1>
            <label htmlFor="">
                <input type="checkbox" onChange={filtruj} checked={filtry.kwiaty} name="kwiaty"/>Kwiaty
            </label>
            <label htmlFor="">
                <input type="checkbox"  onChange={filtruj} checked={filtry.zwierzeta} name="zwierzeta"/>Zwierzęta
            </label>
            <label htmlFor="">
                <input type="checkbox"  onChange={filtruj} checked={filtry.auta} name="auta"/>Samochody
            </label>
        <div className="galeria">


            {
                filtrujDane.map(item => (
                    <div key={item.id}>
                        <img className="obraz"
                             src={item.filename}
                             alt={item.alt}/>
                        <h4>Pobrań: {item.downloads}</h4>
                        <button onClick={() => policzPobrania(item.id)}>Pobierz</button>
                    </div>
                ))
            }
        </div>

        </>
    );
};

export default Egzamin;