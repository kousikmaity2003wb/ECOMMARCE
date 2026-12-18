/* eslint-disable react-refresh/only-export-components */
import axios from "axios";
import { createContext, useCallback, useContext, useState } from "react";

export const DataContext = createContext(null);
const electronicsCategories = ['smartphones', 'laptops', 'tablets', 'mobile-accessories']

export const DataProvider = ({ children }) => {
    const [data, setData] = useState()

    // fetching all products from api
    const fetchAllProducts = useCallback(async () => {
        if (data) return;
        try {
           const responses = await Promise.all(electronicsCategories.map((category) =>
               axios.get(`https://dummyjson.com/products/category/${category}`)
           ))
           const productsData = responses.flatMap((res) => res.data.products).map((product) => ({
               ...product,
               image: product.image ?? product.thumbnail,
               discount: product.discount ?? product.discountPercentage,
           }))
           setData(productsData)
           
        } catch (error) {
            console.log(error);

        }
    }, [data])

    const getUniqueCategory = (data, property) =>{
        let newVal = data?.map((curElem) =>{
            return curElem[property]
        })
        newVal = ["All",...new Set(newVal)]
        return newVal
      }
    
      const categoryOnlyData = getUniqueCategory(data, "category")
      const brandOnlyData = getUniqueCategory(data, "brand")
    return <DataContext.Provider value={{ data, setData,fetchAllProducts, categoryOnlyData, brandOnlyData }}>
        {children}
    </DataContext.Provider>
}

export const useData = ()=> useContext(DataContext)
