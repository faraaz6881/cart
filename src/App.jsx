import { Outlet, Link } from 'react-router-dom'

export default function App() {
  return (
    <div>
      <h1>Welcome to Amazon Clone</h1>
      <Outlet />
      <nav>
        <Link to="store">Store</Link> |{" "}
        <Link to="cart">Cart</Link>
      </nav>
      
    </div>
  )
}
