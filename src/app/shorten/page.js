'use client'
import React from 'react'
import { useState } from 'react'
import Link from 'next/link'

const shorten = () => {
  const [url, seturl] = useState("")
  const [shorturl, setshorturl] = useState("")
  const [generated, setgenerated] = useState("")

  const generate = () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "url": url,
      "shorturl": shorturl
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch(`${process.env.NEXT_PUBLIC_URI}/api/generate`, requestOptions)
      .then((response) => response.json())
      .then((result) => {
        setgenerated(`${process.env.NEXT_PUBLIC_URI}/${shorturl}`)
        seturl("")
        setshorturl("")
        console.log(result)
        alert(result.message)
      })
      .catch((error) => console.error(error));
  }

  return (
    <div className='gap-4 mt-10 mx-[10vw] md:mx-[30vw]  p-5 py-10 rounded-lg flex flex-col justify-center bg-purple-100'>
      <div className='font-bold'>Generate your short URLs</div>
      <div className='flex flex-col gap-2'>
        <input value={url} onChange={(e) => seturl(e.target.value)} className='bg-white p-0.5 rounded-sm text-sm py-1 px-2' type='text' placeholder='Enter your url'></input>
        <input value={shorturl} onChange={(e) => setshorturl(e.target.value)} className='bg-white p-0.5 rounded-sm text-sm py-1 px-2' type='text' placeholder='Enter your prefered short url text'></input>
      </div>
      <button onClick={generate} className='cursor-pointer bg-purple-500 text-white font-bold rounded-lg py-0.5 hover:bg-purple-600'>Generate</button>
      {generated && <code>
        Your Link: <Link target="_blank" href={`${generated}`} >{generated}</Link>
      </code> 
      }
    </div>
  )
}

export default shorten
