import React, { useEffect, useState } from 'react';
import { Button, Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { Link } from 'react-router-dom';

const ManageBooks = () => {
  const [allBooks, setAllBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/all-books")
      .then(res => res.json())
      .then(data => setAllBooks(data));
  }, []);

  // delete books
  const handleDelete = (id) =>{
    console.log(id);
    fetch(`http://localhost:3000/book/${id}`,{
      method:"DELETE",

    }).then(res => res.json()).then(data => {
      alert("Book is deleted succesfully ")
      // setAllBooks(data);
    })
  }

  return (
    <div className='px-4 my-12'>
      <h2 className='mb-8 text-3xl font-bold'>Manage Your Books</h2>

      {/* Table for book data */}
      <Table className='lg:w-[950px]'>
        <TableHead>
          <TableRow>
            <TableHeadCell>No.</TableHeadCell>
            <TableHeadCell>Book Name</TableHeadCell>
            <TableHeadCell>Author Name</TableHeadCell>
            <TableHeadCell>Category</TableHeadCell>
            <TableHeadCell>Price</TableHeadCell>
            <TableHeadCell>Edit or Manage</TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody className="divide-y">
          {allBooks.map((book, index) => (
            <TableRow key={book._id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{book.bookTitle}</TableCell>
              <TableCell>{book.authorName}</TableCell>
              <TableCell>{book.category}</TableCell>
              <TableCell>$10</TableCell>
              <TableCell>
                <Link 
                href="#" className="font-medium text-cyan-600 hover:underline dark:text-cyan-500 mr-5" 
                to={`/admin/dashboard/edit-books/${book._id}`}
                >
                  Edit
                </Link>
                <button onClick={() =>handleDelete(book._id)} className='bg-red-500 px-4 py-1 font-semibold text-white rounded-sm'>Delete</button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ManageBooks;