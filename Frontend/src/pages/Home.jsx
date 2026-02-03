import React from "react"; 
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar"; 
import Features from "../components/Features"; 
import Footer from "../components/Footer";

const Home = () => {
    const navigate = useNavigate();
    const products = useSelector(state => state.products.items);

    return (
        <>
            <Navbar/> 
            <Hero/> 
            <Features/> 

            {/* Categories Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {['Mobiles', 'Shoes', 'Laptops', 'Headphones', 'TVs', 'Gaming', 'Cameras', 'Fashion', 'Furniture', 'Kitchen', 'Baby & Kids', 'Sports'].map((category) => (
                            <div
                                key={category}
                                onClick={() => {
                                    navigate('/products');
                                }}
                                className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
                            >
                                <div className="text-3xl mb-2">
                                    {category === 'Mobiles' && '📱'}
                                    {category === 'Shoes' && '👟'}
                                    {category === 'Laptops' && '💻'}
                                    {category === 'Headphones' && '🎧'}
                                    {category === 'TVs' && '📺'}
                                    {category === 'Gaming' && '🎮'}
                                    {category === 'Cameras' && '📷'}
                                    {category === 'Fashion' && '👕'}
                                    {category === 'Furniture' && '🛋️'}
                                    {category === 'Kitchen' && '🍳'}
                                    {category === 'Baby & Kids' && '👶'}
                                    {category === 'Sports' && '⚽'}
                                </div>
                                <h3 className="font-bold text-xs">{category}</h3>
                                <p className="text-gray-500 text-xs mt-1">
                                    {products.filter(p => p.category === category).length} items
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-linear-to-r from-blue-600 to-purple-600">
                <div className="max-w-4xl mx-auto px-6 text-center text-white">
                    <h2 className="text-4xl font-bold mb-4">Join Our Newsletter</h2>
                    <p className="text-xl mb-8">Get updates on new products and exclusive deals</p>
                    <div className="flex gap-4 max-w-xl mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-6 py-3 rounded-lg text-gray-900"
                        />
                        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-semibold">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>

            <Footer/>  
        </>
    );  
}
export default Home;
