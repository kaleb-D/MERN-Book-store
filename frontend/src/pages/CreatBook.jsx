import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import BackButton from '../components/BackButton.jsx'
import Spinner from '../components/Spinner.jsx'


const CreatBook = () => {
  const [loading, setLoading] = useState(false);
  const [book, setBook] = useState({});
  const {id} = useParams();

  useEffect(()=>{
    setLoading(true);
    axios.get(`http://localhost:5000/api/books/${id}`)
    .then((response)=>{
     setBook(response.data);
     setLoading(false);
    })
    .catch((error)=>{
      console.log(error);
      setLoading(false);
    })

  },[])

  return (
    <div>
      create book page
    </div>
  )
}

export default CreatBook
 