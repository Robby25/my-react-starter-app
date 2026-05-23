import User from './components/User'
import Counter from './components/Counter'
import './App.css'

function App() {
  const data = {name: 'John Doe', email: 'john.doe@example.com',contact: '1234567890'}

  return (
    <>
     <h1>Hello World</h1>
     <p>welcome to the app</p>
     <User data={data} />
     <hr />
     <h2>counter component</h2>
     <Counter />
    </> 
  )
}

export default App
