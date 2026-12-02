import React, { useContext, useEffect } from 'react';
import Hero from '../section/Hero';
import FeaturedCarousel from '../section/FeaturedCarousel';
import ParallaxShowcase from '../section/ParallaxShowcase';
import LifestyleParallax from '../section/LifestyleParallax';
import ComparisonSection from '../section/ComparisonSection';
import ParallaxReviews from '../section/ParallaxReviews';
import { useSearchParams } from 'react-router-dom';
import { LoginContext } from '../context/LoginContext';
import { CartContext } from '../context/CartContext';

const Home = () => {
  const [searchParams] = useSearchParams();
  const { getLoginCredentials, checkIsUserLoggedIn } = useContext(LoginContext);
  const { getUserCartCount } = useContext(CartContext);

  useEffect(() => {
    checkIsUserLoggedIn();

    const token = searchParams.get('token');
    const name = searchParams.get('name');
    const profile = searchParams.get('profile');
    const email = searchParams.get('email');

    if (token && name) {
      getLoginCredentials({
        user_token: token,
        user_name: name,
        user_profile: profile,
        user_email: email
      });
    }
  }, []);

  return (
    <div className='max-sm:mb-20 overflow-hidden'>
      {/* 1. Multi-Layer Scroll Parallax Hero */}
      <Hero />
      
      {/* 2. Featured Bag Carousel */}
      <FeaturedCarousel />

      {/* 3. 3D Architectural Anatomy Showcase */}
      <ParallaxShowcase />

      {/* 4. Dynamic Lifestyle In-Motion Parallax */}
      <LifestyleParallax />

      {/* 5. Engineering Comparison */}
      <ComparisonSection />

      {/* 6. Parallax Dynamic Reviews Grid */}
      <ParallaxReviews />
    </div>
  );
};

export default Home;
