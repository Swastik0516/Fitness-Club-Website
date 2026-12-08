import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

import Loading from './pages/Loading';
import Login from './pages/Login';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import BMI from './pages/BMI';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Membership from './pages/Membership';
import Contact from './pages/Contact';

function ScrollToTopOnRouteChange() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

export default function App() {
    return (
        <ToastProvider>
            <AuthProvider>
                <CartProvider>
                    <ScrollToTopOnRouteChange />
                    <Routes>
                        <Route path="/" element={<Loading />} />
                        <Route path="/index.html" element={<Loading />} />

                        <Route path="/login" element={<Login />} />
                        <Route path="/Login.html" element={<Navigate to="/login" replace />} />

                        <Route path="/signin" element={<SignIn />} />
                        <Route path="/signin.html" element={<Navigate to="/signin" replace />} />

                        <Route path="/signup" element={<SignUp />} />
                        <Route path="/signup.html" element={<Navigate to="/signup" replace />} />

                        <Route path="/home" element={<Home />} />
                        <Route path="/Home.html" element={<Navigate to="/home" replace />} />

                        <Route path="/about" element={<About />} />
                        <Route path="/About.html" element={<Navigate to="/about" replace />} />

                        <Route path="/services" element={<Services />} />
                        <Route path="/Services.html" element={<Navigate to="/services" replace />} />

                        <Route path="/bmi" element={<BMI />} />
                        <Route path="/BMI.html" element={<Navigate to="/bmi" replace />} />

                        <Route path="/shop" element={<Shop />} />
                        <Route path="/Shop.html" element={<Navigate to="/shop" replace />} />

                        <Route path="/cart" element={<Cart />} />
                        <Route path="/Cart.html" element={<Navigate to="/cart" replace />} />

                        <Route path="/membership" element={<Membership />} />
                        <Route path="/Membership.html" element={<Navigate to="/membership" replace />} />
                        <Route path="/membership.html" element={<Navigate to="/membership" replace />} />

                        <Route path="/contact" element={<Contact />} />
                        <Route path="/Contact.html" element={<Navigate to="/contact" replace />} />

                        <Route path="*" element={<Navigate to="/home" replace />} />
                    </Routes>
                </CartProvider>
            </AuthProvider>
        </ToastProvider>
    );
}
