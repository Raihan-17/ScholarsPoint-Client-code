import React from 'react';
import Banner from './Banner';
import PrepHub from './PrepHub';
import SuccessStories from './SuccessStories';



const Home = () => {
    return (
        <div >
            <Banner></Banner>
            <div className='w-11/12 mx-auto my-3'>
            <PrepHub></PrepHub>
            <SuccessStories></SuccessStories>
            </div>
           
            
        </div>
    );
};

export default Home;