"use client";

import { useState } from "react";
import MainLayout from "@/components/MainLayout";

export default function LeetcodePage() {
    const [Coinquantity, setCoinquantity] = useState(0);
    const [InputValue, setInputValue] = useState(0);
    const [coinsuse, setcoinsuse] = useState({1: 0, 5: 0, 10: 0, 20: 0, 50: 0});
    const [exrtra, setextra] = useState(0);

    const coins = [5, 10, 20, 50]

    const handleCalculate = () => {
        setCoinquantity(0);
        setcoinsuse({5: 0, 10: 0, 20: 0, 50: 0});
        setextra(0);

        // calculate the best options for coin quantity
        // for example, if the input is 30, the best options are 1 coin of 20 and 1 coin of 10, so the total quantity is 2
        // const sortedCoins = coins.sort((a, b) => b - a);

        console.log(sortedCoins);
        let inputvalue = parseInt(InputValue);
        let quantity = 0;
        for (let i = coins.length - 1; i >= 0; i--) {
            while (inputvalue >= coins[i]) {
                inputvalue -= coins[i];
                quantity++;
                setextra(inputvalue);
                setcoinsuse(prev => ({
                    ...prev,
                    [coins[i]]: prev[coins[i]] + 1
                }));
            }
        }

        setCoinquantity(quantity);
    }

    return(
        <MainLayout>
             <div className="p-4 gap-5 flex flex-col">
                <h1 className="text-2xl font-bold mb-4">Leetcode Page</h1>
                <p>First Questions</p>
                <div className="flex grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 items-center justify-center">
                    {coins.map((coin, index) => {{
                        return(
                            <div key={index} className="w-24 h-24 flex items-center justify-center rounded-full border border-gray-300">{coin}</div>
                        );
                    }})}
                </div>
                <div className="flex flex-row gap-4 items-center">
                    <p>Input values (int)</p>
                    <input type="text" className="border border-gray-300 rounded-md px-2 py-1" value={InputValue} onChange={(e) => setInputValue(e.target.value)} />
                    <button className="p-5" onClick={handleCalculate}>Calculate</button>
                </div>
                <div className="flex flex-row gap-4 items-center">
                    <p>Best options coin quanity</p>
                    <p className="text-green-500">{Coinquantity}</p>
                </div>

                <div className="">
                    <p>Coins used:</p>
                    <ul>
                        {coins.map((coin, index) => (
                            <li key={index}>{coin}: {coinsuse[coin]}</li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-row gap-4 items-center">
                    <p>extra input value</p>
                    <p className="text-red-500">{exrtra}</p>
                </div>

            </div>
        </MainLayout>
    );
}