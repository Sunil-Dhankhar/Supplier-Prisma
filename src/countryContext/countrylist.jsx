"use client"; // use client is used for client-side rendering in Next.js
import React,{useState, useEffect,useContext, createContext} from 'react' // import hooks and react Library

const CountryContext = createContext(); // create context for country data

export function CountryProvider({ children }) { // Country Provider Component initialization
  const [countries, setCountries] = useState([]); // create new State to hold country data

  useEffect(() => { // Fetch country data from API
    fetch('https://restcountries.com/v3.1/all?fields=name,region') // Fetching country list from an API
      .then(res => res.json()) // Parse the JSON response
      .then(data => { // Process the fetched data
        const result = data.map(info => ({ // Transform data into desired/required format like object
          code: info.cca2,
          name: info.name.common,
          region: info.region
        }));
        setCountries(result); // set countries result object into state with fetched data
      });
  }, []);
    return (
        <CountryContext.Provider value={{ countries, setCountries }}> {/* Provide country data and updater function */}
        {children} {/* Render children components */}
        </CountryContext.Provider> 
    );
}

export function useCountry() { // initialize custom hook
  return useContext(CountryContext); // Access country context and return the context value
}
