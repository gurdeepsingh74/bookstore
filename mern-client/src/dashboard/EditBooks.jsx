import React, { useState } from 'react'
import {  Button, Label, Select, Textarea, TextInput } from "flowbite-react";
import { useLoaderData, useParams } from 'react-router-dom';


const EditBooks = () => {
  const {id} =useParams();
  const {bookTitle,authorName,imageURL,category,bookDescription,bookPDFURL} =useLoaderData();
 
      const bookCategories = [
        "Fiction",
        "Non-Fiction",
        "Mistery",
        "Programming",
        "Science Fiction",
        "Fantasy",
        "Horror",
        "Bibliography",
        "Autobiography",
        "History",
        "Self-help",
        "Memir",
        "Bussiness",
        "Children Books",
        "Travel",
        "Religion",
        "Art and Design"
      ]
      const [selectBookCategory, setSelectedBookCategory] =useState(bookCategories[0]);
      
      const handleChangeSelectedValue = (event) =>{
        console.log (event.target.value);
        setSelectedBookCategory(event.target.value)
      }
     
     //book submission
     const handleUpdate = (event) =>{
       event.preventDefault();
       const form = event.target;
  
       const bookTitle=form.bookTitle.value;
       const authorName=form.authorName.value;
       const imageURL=form.imageURL.value;
       const Category=form.categoryName.value;
       const bookDescription=form.bookDescription.value;
       const bookPDFURL=form.bookPDFURL.value;
  
       const updateBookObj = {
         bookTitle,authorName,imageURL,Category,bookDescription,bookPDFURL
       }
      //  console.log(bookObj)
      //update book data
      fetch(`http://localhost:3000/book/${id}`, {
        method:"PATCH",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(updateBookObj)

      }).then(res => res.json()).then(data => {
        // console.log(data)
        alert("Book is updated succesfully")
        // form.reset();
      })
  
     }
  
    return (
      <div className='px-4 my-12'>
        <h2 className='mb-8 text-3xl font-bold'>Update the book data</h2>
  
  
        <form  onSubmit={handleUpdate} className="flex flex-col flex-wrap gap-4 w-full md:w-[750px] lg:w-[950px]">
          {/* 1st row */}
       <div className='flex gap-8'>
       <div className="lg:w-1/2">
          <div className="mb-2 block">
            <Label htmlFor="bookTitle">Book Title</Label>
          </div>
          <TextInput
            id="bookTitle"
            name="bookTitle"
            placeholder="Book name"
            required
            type="text"
             defaultValue={bookTitle}
             

          />
        </div>
        {/* author name */}
        <div className="lg:w-1/2">
          <div className="mb-2 block">
            <Label htmlFor="authorName">Author Name</Label>
          </div>
          <TextInput
            id="authorName"
            name="authorName"
            placeholder="Author Name"
            required
            type="text"
            defaultValue={authorName}
          />
        </div>
       </div>
       {/* 2nd row */}
       {/* image url */}
       <div className='flex gap-8'>
       <div className="lg:w-1/2">
          <div className="mb-2 block">
            <Label htmlFor="imageURL">Book Image URL</Label>
          </div>
          <TextInput
            id="imageURL"
            name="imageURL"
            placeholder="Book Image URL"
            required
            type="text"
            defaultValue={imageURL}
          />
        </div>
        {/* catagory */}
        <div className="lg:w-1/2">
        <div className="mb-2 block">
            <Label htmlFor="InputState">Book Category</Label>
          </div>
          <Select id='InputState' name='categoryName' className='w-full rounded' value={selectBookCategory}
          onChange={handleChangeSelectedValue}>
            {
              bookCategories.map((option) => <option key={option} value={option}>{option}</option>)
            }
          </Select>
       
        </div>
        </div>
         {/* bookDiscription */}
         <div className="lg:w-1/2">
          <div className="mb-2 block">
            <Label htmlFor="bookDescription">Book Description</Label>
          </div>
          <Textarea 
          id="bookDescription" 
          name="bookDescription"
          placeholder="Leave a comment..." 
          required
           rows={4} 
           defaultValue={bookDescription}/>
       </div>
       {/* book pdf */}
       <div>
          <div className="mb-2 block">
            <Label htmlFor="bookPDFURL">Book PDF URL</Label>
          </div>
          <TextInput 
           id="bookPDFURL"
           name="bookPDFURL"
           placeholder="book pdf url" 
           required 
           type="text"
           defaultValue={bookPDFURL}
           />
        </div>
        <Button type="submit" className="bg-blue-700 text-white px-4 py-2 rounded">Update Book</Button>
  
      </form>
  
      </div>
    )
}

export default EditBooks
