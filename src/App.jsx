import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [items, setItems] = useState([
    {
      name: "shashank"
    },
    {
      name: "venkatesh"
    }
  ])

  const [newItem, setNewItem] = useState("")


  return (
    <>
    <h2>To Do List</h2>

  <label for="fname">Add:</label><br />
  <input onBlur={e => setNewItem(e.target.value)} type="text" /><br />
  
  
  <button onClick={() => setItems(prev => [...prev, {name: newItem}]) } >Add</button>
  <table>
  <tr>
    <th>NAME</th>
  </tr>
  {
    items.map(item => (
      <tr>
        <td>
          {item.name}
        </td>
      </tr>
    ))
  }
</table>
    </>
  )
}

export default App
