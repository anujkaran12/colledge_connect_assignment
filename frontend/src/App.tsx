
import AddTask from "./app/AddTask"
import AllTasks from "./app/AllTasks"
import Dashboard from "./app/Dashboard"
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import EditTask from "./app/EditTask"
import NotFoundPage from "./app/NotFoundPage"


const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/tasks" element={<AllTasks/>}/>
       <Route path="/tasks/new" element={<AddTask/>}/>
       <Route path="/tasks/edit/:id" element={<EditTask/>}/>
      <Route path="/" element={<Dashboard/>}/>
      <Route path="*" element={<NotFoundPage/>}/>
    </Routes>
    
    </BrowserRouter>
  )
}

export default App