import React,{useEffect, useState} from 'react'
import axios from "axios"


const App = () => {

  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1)

  async function btnClicked(){
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=24`)

    setUserData(response.data);
  }

  useEffect(function(){
    btnClicked();
  },[index])

  let printImage = "Loading.....";

  if(userData.length > 0){
    
    printImage = userData.map(function(elem,idx){
      return <a key={idx} href={elem.url} target='_blank'>
        <div className='imageContainer'>
        <div className="image">
          <img src={elem.download_url} alt="img" />
        </div>
        <h6>{elem.author}</h6>
      </div>
      </a>
    })

  }

  return (
    <div className='main'>
      <h1 className='heroText' >Gallary App</h1>
      <div className="content">
        {printImage}
      </div>
      <div className="pagination">
        <button className='btn' style={{opacity:(index == 1) ? 0.2 : 1}} onClick={()=>{
          if(index > 1){
            setUserData([]);
            setIndex(index-1);
          }
        }} >Prev</button>
        <h3>Page{index}</h3>
        <button className='btn' onClick={()=>{
          setUserData([]);
          setIndex(index+1);
        }} >Next</button>
      </div>
    </div>
  )
}

export default App