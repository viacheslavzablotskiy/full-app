import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './features/HeaderOfTheSite/Navbar'
import LoginPage from './features/auth/SignIn'
import SignUpPage from './features/auth/SignUp'
import { useAppSelector } from './app/hooks'
import { getCurrentUserSelector } from './features/auth/AuthSlice'
import MainPage from './features/posts/MainPage'
import SinglePage from './features/posts/SinglePage'
import SinglePageComment from './features/comments/SinglePageComment'
import EditPostPage from './features/posts/EditPostPage'
import AlbumsUserPage from './features/albumSlice/AlbumsList'
import AlbumsUsers from './features/users/UserListsAlbums'
import PhotoList from './features/Photos/PhotosList'
import ProfilePage from './features/users/Profile'
import EditUserData from './features/users/EditUserData'

const ProtectedRoute = ({children} : {children: React.ReactNode}) => {
    const userId = useAppSelector(getCurrentUserSelector)
    if (userId) {
      return children
    } else {
      return <Navigate to='/' replace></Navigate>
    }
}

function App() {
  return <Router>
    <div className='App'>
      <Navbar/>
      <Routes>
        <Route path='/' element = {<LoginPage/>}></Route>
        <Route path='/signup' element = {<SignUpPage/>}></Route>
        <Route path='/*' element = {
          <ProtectedRoute>
            <Routes>
              <Route path='/posts' element = {<MainPage/>}></Route>
              <Route path='/posts/:postId' element = {<SinglePage/>}></Route>
              <Route path='/comments/:commentId' element={<SinglePageComment/>}></Route>
              <Route path='/posts/editPost/:postId' element={<EditPostPage/>}></Route>
              <Route path='/userAlbums' element = {<AlbumsUsers/>}></Route>
              <Route path='/albums/:userId' element = {<AlbumsUserPage/>}></Route>
              <Route path='/photos/:albumId' element = {<PhotoList/>}></Route>
              <Route path='/users/:userId' element = {<ProfilePage/>}></Route>
              <Route path='/editUser/:userId' element = {<EditUserData/>}></Route>
            </Routes>
          </ProtectedRoute>
        }></Route>
      </Routes>
    </div>
  </Router>
}

export default App
