import React, { useEffect, useState } from "react";
import AppNavigator from "./navigation/AppNavigator";
import { initDB, initNotesTable, initTasksTable } from "./database/db";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [dbReady, setDbReady] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const setup = async () => {
  
      await initDB();
      await initNotesTable();
      await initTasksTable(); 
      const user = await AsyncStorage.getItem("user");
      setIsLoggedIn(!!user);

      setDbReady(true);
    };
    setup();
  }, []);

  if (!dbReady) return null;

  return <AppNavigator isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />;
}
