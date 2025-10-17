import React from 'react';
import { Outlet } from 'react-router';
import Header from '../components/Header';
import LatestNews from '../components/LatestNews';
import Navbar from '../components/Navbar';
import AsideLeft from '../components/homeLayout/AsideLeft';
import AsideRight from '../components/homeLayout/AsideRight';


const MainLayout = () => {
    return (
        <div>
            <header>
                <Header></Header>
                <section className='w-11/12 mx-auto my-3'>
                   <LatestNews></LatestNews>
                </section>
                <nav className='w-11/12 mx-auto my-3'>
                    <Navbar></Navbar>
                </nav>
            </header>
            <main className='w-11/12 mx-auto my-3 grid grid-cols-12'>
                <aside className="left-nav col-span-3">
                    <AsideLeft></AsideLeft>
                </aside>
                <section className="main col-span-6">
                    <Outlet></Outlet>
                </section>
                <aside className="right-nav col-span-3">
                    <AsideRight></AsideRight>
                </aside>
            </main>
        </div>
    );
};

export default MainLayout;