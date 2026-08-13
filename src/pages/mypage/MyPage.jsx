import { useState } from "react";

export default function MyPage() {
    const [count, setCount] = useState(0)
    const [userName , setUserName] = useState('')
    const clickHandler = () => {
        alert('clickHandler');
    }

    const changeHandler = (e) => {
    setUserName(e.target.value)
    }
    const increment = () => {
       
        setCount(count + 1)

    }
    const decrement = () => {
         if(count === 0) {
            return
        }
        setCount(count - 1)
    }
    const reset = () => {
        setCount(0)
    }
  return (
    <article className="about  active" data-page="about">
    
            <header>
              <h2 className="h2 article-title" style={{textAlign:'left'}}>MyPage</h2>
            </header>
    
            <section className="about-text">

                <h1>Name:{userName}</h1>
              <button onClick={clickHandler}>Click</button>
              <input type="text" placeholder='First Name' onChange={(e)=> changeHandler(e)} />
            <br/>
            <br/>
              <h1>Counter</h1>
              <button onClick={decrement}>-</button><span>{count}</span><button onClick={increment}>+</button>
                <button onClick={reset}>Reset</button>
            </section>
    
          </article>
  )   
}
