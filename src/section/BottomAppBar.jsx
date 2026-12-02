import React, { useContext } from 'react';
import { NavigationButton } from '../components/Buttons';
import { CartContext } from '../context/CartContext';
import { Home, ShoppingBag, ShoppingCart, PackageCheck, Mail } from 'lucide-react';

export function BottomAppBar() {
  const { cartCount } = useContext(CartContext);
  const navbars = [
    { label: 'Home', icon: Home, route: '/', canShowBadge: false },
    { label: 'Products', icon: ShoppingBag, route: '/collections', canShowBadge: false },
    { label: 'Cart', icon: ShoppingCart, route: '/cart', canShowBadge: true, badgeCount: cartCount },
    { label: 'Orders', icon: PackageCheck, route: '/orders', canShowBadge: false },
    { label: 'Contact', icon: Mail, route: '/contact', canShowBadge: false }
  ];

  return (
    <div className="md:hidden w-full py-2 px-3 fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-white/95 backdrop-blur-xl shadow-[0_-4px_25px_rgba(0,0,0,0.06)] border-t border-gray-100">
      {navbars.map(({ label, icon, route, canShowBadge, badgeCount }, index) => (
        <NavigationButton
          key={index}
          label={label}
          icon={icon}
          route={route}
          canShowBadge={canShowBadge}
          badgeCount={badgeCount}
        />
      ))}
    </div>
  );
}

export default BottomAppBar;
