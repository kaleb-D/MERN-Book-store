import express from 'express';
import { BookModel } from '../models/bookModel.js';

export  async function getAllBooks (req,res){
  try {
    const books = await BookModel.find({});
    return res.status(200).send({count:books.length, data: books});
  } catch (error) {
    console.log(error.message);
    return res.status(500).send({message: error.message})
  }
}

export async function createBooks (req,res){
  try{
    if(!req.body.title || !req.body.author || !req.body.publishYear){
    return res.status(400).send({message: 'please provide all the details'})
  } 
  const newBook= {
    title: req.body.title,
    author: req.body.author,
    publishYear: req.body.publishYear,
  }
  const book = await BookModel.create(newBook);
  return res.status(201).send(book);
}catch(error){
  console.log(error.message);
  return res.status(500).send("internal server error",{message: error.message})
}
}


export async function getBook (req,res){
  try {
    const {id} = req.params;
    const book = await BookModel.findById(id);
    if(!book){
      return res.status(404).send({message: 'book not found'})
    }
    return res.status(200).send(book);
    
  } catch (error) {
    console.log(error.message);
    return res.status(500).send({message: error.message})
  }
}

export async function updateBook(req,res){
  try {
    if(!req.body.title || !req.body.author || !req.body.publishYear){
      return res.status(400).send({message: 'please provide all the details'})
    }
    const {id} = req.params;
    const updatedBook = {
      title : req.body.title, 
      author: req.body.author,
      publishYear: req.body.publishYear
    }
    const result = await BookModel.findByIdAndUpdate(id, updatedBook);
    if(!result){
      return res.status(404).send({message: 'book notii found'})
    }
    return res.status(200).send({message: 'book updated successfully'})
  } catch (error) {
    console.log(error.message)
    return res.status(500).send({message: error.message})
  }
}


export async function deleteBook (req,res){
  try {
    const {id} = req.params;
    const result = await BookModel.findByIdAndDelete(id);
    if(!result){
      return res.status(404).send({message: 'book not found'})
    }
    return res.status(200).send({message: 'book deleted successfully'})
  }
  catch (error) {
    console.log(error.message)
    return res.status(500).send({message: error.message})
  }
}