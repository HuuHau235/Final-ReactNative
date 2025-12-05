// // import React from 'react';
// // import { NavigationContainer } from '@react-navigation/native';
// // import AppNavigatorProduct from './android/app/src/components/AppNavigatorProduct'; 

// // const App = () => {
// //   return (
// //     <NavigationContainer>
// //       <AppNavigatorProduct />
// //     </NavigationContainer>
// //   );
// // };

// // export default App;

// // App.tsx
// import React, { useEffect } from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import AppTabs from './android/app/src/components/AppTabs';
// import { initDatabase } from './android/app/src/components/database';


// export default function App() {
//   useEffect(() => {
//     initDatabase(() => {
//       console.log("Database initialized!");
//     });
//   }, []);
  
//   return (
//     <NavigationContainer>
//       <AppTabs />
//     </NavigationContainer>
//   );
// }



import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './android/app/src/components/Admin/RootNavigator';
import { UserProvider } from './android/app/src/components/User/Cart/UserContext';
import { CartProvider } from './android/app/src/components/User/Cart/CartContext';

export default function App() {
  return (
    <NavigationContainer>
      <UserProvider>
        <CartProvider>
          <RootNavigator />
        </CartProvider>
      </UserProvider>
    </NavigationContainer>
  );
}