import React from 'react';
import { AuthProvider } from './android/src/context/AuthContext';
import AppNavigator from './android/src/navigation/AppNavigator';
export default function App() {
return (
<AuthProvider>
<AppNavigator />
</AuthProvider>
);
}