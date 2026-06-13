import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchProducts } from "../Api/Api";



const initialState={
    products:[],
}
const productSlice=createSlice({
    name:"product",
    initialState,
    reducers:{
      removeProduct:((state,action)=>{
       const {id}=action.payload;
        state.products= state.products.filter((item)=>item.id!==id)
      })
    },
    extraReducers:(builder)=>{
          builder
          .addCase(fetchProducts.fulfilled,(state,action)=>{
            console.log(action.payload)
            state.products=action.payload;
          })
        }
      
})
export const {removeProduct}=productSlice.actions;
export default productSlice.reducer;