import React, {use} from 'react';
import {users} from '../data.js';
import {citys} from '../miasta.js';

const Cwiczenia2 = () => {
    const totalSalary = users.filter((user) => user.age < 25).map(user => user.salary)
        .reduce((acc, salary) => acc + salary, 0);
    const averageSalary = users.map(user => user.salary)
        .reduce((acc, salary) => acc + salary, 0) /  users
        .reduce((acc, salary) => acc + 1, 0);
    let search = "";


    return (
        <div>
            <ul>
                {
                    users.filter((user) => user.name.startsWith("P"))
                        .map((user) =>
                    <li key={user.id} style={{color: user.salary>4500?"green":"red", border: "1px black solid", margin: "10px"}}>
                        {user.name} {user.age} {user.city}
                    </li>)
                }
            </ul>
            <h3>Koszty zarobków: {totalSalary}</h3> <br />
            <h3>Zad1. Użytkownicy z Wrocławia</h3>
            <ul>

                {
                    users.filter((user) => user.city === "Wrocław")
                        .map((user) =>
                            <li key={user.id} style={{color: "purple", border: "1px black solid", margin: "10px"}}>
                                {user.name} {user.age}
                            </li>)
                }
            </ul> <br/>
            <h3>Zad2. Użytkownicy poniżej 28 roku życia</h3>
            <ul>

                {
                    users.filter((user) => user.age < 28)
                        .map((user) =>
                            <li key={user.id} style={{color: "purple", border: "1px black solid", margin: "10px"}}>
                                {user.name} {user.age}
                            </li>)
                }
            </ul> <br/>
            <h3>Zad3. Średni zarobek wszystkich użytkowików: {averageSalary}</h3> <br/>

            <h3>Zad4. Użytkownicy z wyplata powyzej 6000zl: </h3> <br/>
            <ul>

                {
                    users.filter((user) => user.salary > 6000)
                        .map((user) =>
                            <li key={user.id} style={{color: "purple", border: "1px black solid", margin: "10px"}}>
                                {user.name} {user.age} {user.salary}
                            </li>)
                }
            </ul> <br/>

            {
                citys.map(((city) => console.log("A")))
            }

            <h3>Zad6. Uzyytkownicy z imienem M</h3> <br/>
            <ul>

                {
                    users.filter((user) => user.name.startsWith("M"))
                        .map((user) =>
                            <li key={user.id} style={{color: "purple", border: "1px black solid", margin: "10px"}}>
                                {user.name} {user.age}
                            </li>)
                }
            </ul> <br/>

            <h3>Zad7. Użytkownicy pod wzlgeden wieku </h3> <br/>
            <ul>

                {
                    users.sort((a, b) => a.age - b.age)
                        .map((user) =>
                            <li key={user.id} style={{color: "purple", border: "1px black solid", margin: "10px"}}>
                                {user.name} {user.age}
                            </li>)
                }
            </ul> <br/>

            <h3>Zad8. Użytkownicy z wyplata pomiedzy 5000 a 6000zl: </h3> <br/>
            <ul>

                {
                    users.filter((user) => user.salary > 5000 && user.salary < 6000 )
                        .map((user) =>
                            <li key={user.id} style={{color: "purple", border: "1px black solid", margin: "10px"}}>
                                {user.name} {user.age} {user.salary}
                            </li>)
                }
            </ul> <br/>
            <h3>Zad9. WYszukiwarka: </h3> <br/>

            <input type="text" value={search} />


            <ul>
                {
                    users.filter(user =>
                        user.name.toLowerCase().includes(search.toLowerCase()))
                        .map((user) =>
                            <li key={user.id} style={{color: "purple", border: "1px black solid", margin: "10px"}}>
                                {user.name} {user.age} {user.salary}
                            </li>)
                }
            </ul>


            <h3>Zad10. Użytkownicy z Warszawy: </h3> <br/>
            <ul>

                {
                    users.filter((user) => user.city === "Warszawa")
                        .map((user) =>
                            <li key={user.id} style={{color: "purple", fontWeight: user.salary>5000?"bold":"initial", border: "1px black solid", margin: "10px"}}>
                                {user.name} {user.age} {user.salary}
                            </li>)
                }
            </ul> <br/>
        </div>
    );
};

export default Cwiczenia2;