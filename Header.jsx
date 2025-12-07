import React from 'react'

function Header() {
    return (
        <div>
            <div className='flex justify-center items-center '>
                <p className='w-full bg-black text-white'>Sign up and get 20% off to your first order. <span className='underline'>Sign Up Now</span></p>
            </div>
            <nav>
                <h1>SHOP.CO</h1>
                <ul>
                    <li>Shop</li>
                    <li>On Sale</li>
                    <li>New Arrivals</li>
                    <li>Brands</li>
                    
                </ul>
                <form>
                    <input type="text" name="" id="" />
                </form>
            </nav>
        </div>
    )
}

export default Header