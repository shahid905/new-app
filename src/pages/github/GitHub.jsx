import { useState } from "react"
import axios from "axios"
export default function GitHub() {
    const [search, setSearch] = useState('')
    const [user, setUser] = useState({})
    const fetchGithubUser = async () => {
        try {
            const response = await axios.get(`https://api.github.com/users/${search}`)
            console.log(response.data)
            setUser(response.data)
            setSearch('')
        } catch (error) {
            console.log(error)
        }
    }
    const onClickHandler = () => {
        if (search === '') {
            alert('Please enter a search term')
        } else {
            fetchGithubUser()
        }

    }
  return (
    <div>
    <br/>
    <br/>
    <br/>
        <h1 style={{color:'wheat'}}>GitHub User Search App</h1>
        <input onChange={(e)=>setSearch(e.target.value)} type='text' placeholder='Search for a User' style={{padding:'10px' , border:'1px solid #ccc' , borderRadius:'5px'}} />
        <button onClick={onClickHandler} style={{marginTop:'20px' , padding:'10px 20px', borderRadius:'5px' , border:'none', background:'blue', color:'wheat'}}>Search</button>
        <br/>
        <div style={{marginTop:'20px'}}>
            <h2 style={{color:'wheat', textAlign:'left'}}>User Detail</h2>
            <img src={user.avatar_url} alt={user.name} style={{width:'100px', height:'100px', borderRadius:'50%'}} />
            <p style={{color:'wheat', textAlign:'left'}}>Name:{user.name}</p>
            <p style={{color:'wheat', textAlign:'left'}}>Bio:{user.bio}</p>
            <p style={{color:'wheat', textAlign:'left'}}>Followers:{user.followers}</p>
            <p style={{color:'wheat', textAlign:'left'}}>Following:{user.following}</p>
            <p style={{color:'wheat', textAlign:'left'}}>Public_Repos:{user.public_repos}</p>
            <p style={{color:'wheat', textAlign:'left'}}>Location: {user.location}</p>
            <p style={{color:'wheat', textAlign:'left'}}>Company: {user.company}</p>
        </div>
    </div>
  )
}
