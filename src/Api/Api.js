import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
export const fetchProducts =createAsyncThunk("fetchProduct",async ()=>{
         const response =await axios.get("https://jsonplaceholder.typicode.com/posts")
         console.log(response);
         return response.data;
          
    })
