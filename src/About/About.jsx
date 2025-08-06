import React from 'react'

function About() {
    return (
        <>
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 p-8 mt-20">
            
            <div className="flex flex-col">
                <h1 className="text-4xl font-bold italic font-[Pacifico] mb-4 text-black">
                    Our story
                </h1>

                <p className="text-lg text-gray-800 leading-relaxed mb-4">
                    The idea sprung to life in Montreal in 1993. We started out with just a few key thoughts and a passion for innovation and memorable experiences.
                </p>
                <p className="text-lg text-gray-800 leading-relaxed mb-4">
                    From the first, we wanted to take our favorite mealtime ingredients and creatively expand their culinary taste delights across not just breakfast and brunch but also to lunch and dinner—set in a welcoming and energetic bar and café ambiance. This new level of innovation has led us to today’s satisfying and diverse eggspectation menu ranging from freshly prepared artisanal brioche French toast, thin French crepes, Belgian waffles, fluffy buttermilk pancakes, pastas, burgers, seafood, steak and—of course—eggs benedict! Those Montreal beginnings have grown to fit today’s fresh, clean, and very tasty modern American cuisine.
                </p>
                <p className="text-lg text-gray-800 leading-relaxed">
                    Even after 25 years, we are thrilled to celebrate our customer friendly culture with its focus on service, an eye toward better eating, and a passionate reverence for all things “breakfasty.”
                </p>
            </div>

           
            
                <img
                    src="https://img.freepik.com/free-photo/front-view-burger-stand_141793-15542.jpg"
                    alt="Burger"
                    className="w-full h-auto rounded-lg shadow-md"
                />
            
        </div>

        <div className="flex flex-row m-0 p-0">

            <div className="lg:w-1/2 flex flex-col bg-yellow-50  justify-center  ">
             <h2 className="text-black text-center text-4xl font-[Pacifico] italic  mb-6 pt-10 pb-6 px-12">
  See how our current patrons<br />
  enjoy us so much
</h2>


                <p className='text-lg text-gray-800 text-center leading-relaxed px-12'>
                    As the eggspectation reputation and guest satisfaction grew, international growth of our restaurant-cafés expanded, and now there are close to thirty locations worldwide.
                </p>
                <img src="https://media.istockphoto.com/id/1175068921/photo/woman-enjoying-eating-sandwich-at-restaurant.jpg?s=612x612&w=0&k=20&c=tApd0K4eT4YgCwLv1e-UGP6SGNpo6TUJFsrF9h-w1RI=" className='w-full my-6 px-12'/>
            </div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYd5_UDjXmDI-FaC-F2_l02zjqMLBklSElTQ&s" className="w-full"></img>
        </div>
        </>
    )
}

export default About
