import React, { useState, useEffect } from 'react';
import SearchBar from '../SearchBar/SearchBar';

function Home() {
    const [meals, setMeals] = useState([]);
    const [selectedMeal, setSelectedMeal] = useState(null);

    useEffect(() => {
        fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken")
            .then(response => response.json())
            .then(data => setMeals(data.meals))
            .catch(err => console.error("Failed to fetch", err));
    }, []);

    const handleMealClick = (meal) => {
        setSelectedMeal(meal);
    };

    const handleBackClick = () => {
        setSelectedMeal(null);
    };

    const getIngredients = (meal) => {
        const ingredients = [];

        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];

            if (ingredient && ingredient.trim() !== '') {
                ingredients.push(`${measure ? measure.trim() : ''} ${ingredient.trim()}`);
            }
        }

        return ingredients;
    };

    if (selectedMeal) {
        return (
            <div className="bg-gray-200 min-h-screen p-6 pt-24">
                <button
                    onClick={handleBackClick}
                    className="mb-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                >
                    ← Back to Meals
                </button>

                <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="md:flex">
                        <div className="md:w-1/2">
                            <img
                                src={selectedMeal.strMealThumb}
                                alt={selectedMeal.strMeal}
                                className="w-full h-64 md:h-full object-cover"
                            />
                        </div>

                        <div className="md:w-1/2 p-6">
                            <h1 className="text-3xl font-bold mb-4 text-gray-800">{selectedMeal.strMeal}</h1>

                            <div className="mb-4">
                                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mr-2">
                                    {selectedMeal.strCategory}
                                </span>
                                <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                                    {selectedMeal.strArea}
                                </span>
                            </div>

                            <div className="mb-4">
                                <h3 className="text-xl font-semibold mb-3">Ingredients:</h3>
                                <ul className="space-y-1">
                                    {getIngredients(selectedMeal).map((ingredient, index) => (
                                        <li key={index} className="text-gray-700">• {ingredient}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 border-t">
                        <h3 className="text-xl font-semibold mb-3">Instructions:</h3>
                        <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                            {selectedMeal.strInstructions}
                        </div>
                    </div>
                </div>
            </div>
        );
    }
 
    return (
        <div className="bg-yellow-50 min-h-screen p-6">
            <h1 className="text-5xl font-bold my-6 text-center text-gray-800 mt-20">Meals</h1>

            {/* SearchBar component that updates meals */}
            <div className="flex justify-center mb-6 ">
                <SearchBar onResults={(results) => setMeals(results)}
                 >
                    <button
                    onClick={handleBackClick}
                    className="mb-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                >
                    ← Back to Meals
                </button>
                </SearchBar>
                 
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {meals?.map(meal => (
                    <div
                        key={meal.idMeal}
                        className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition cursor-pointer transform hover:scale-[1.02]"
                        onClick={() => handleMealClick(meal)}
                    >
                        <img
                            src={meal.strMealThumb}
                            alt={meal.strMeal}
                            className="w-full h-48 object-cover rounded mb-4"
                        />
                        <h2 className="text-lg font-semibold mb-2">{meal.strMeal}</h2>
                        <p className="text-sm text-gray-600 mb-2">
                            Category: {meal.strCategory}
                        </p>
                        <p className="text-xs text-gray-500">
                            Click for details →
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;
