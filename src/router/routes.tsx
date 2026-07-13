import { createBrowserRouter, Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import HomePage from '../pages/HomePage'
import NameTagsPage from '../tools/name-tags/NameTagsPage'
import ImageEditorPage from '../tools/image-editor/ImageEditorPage'
import InstaEditorPage from '../tools/insta-editor/InstaEditorPage'

function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'name-tags', element: <NameTagsPage /> },
      { path: 'image-editor', element: <ImageEditorPage /> },
      { path: 'insta-editor', element: <InstaEditorPage /> },
    ],
  },
], { basename: '/tools' })
