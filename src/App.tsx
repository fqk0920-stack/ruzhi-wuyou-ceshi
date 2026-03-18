import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from 'antd'
import MainLayout from './components/Layout/MainLayout'
import HomePage from './pages/Home'
import SOPPage from './pages/SOP'
import CasesPage from './pages/Cases'
import DocumentsPage from './pages/Documents'
import CompanyPage from './pages/Company'
import ProfilePage from './pages/Profile'
import ChatPage from './pages/Chat'

const { Content } = Layout

function App() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <MainLayout collapsed={collapsed} setCollapsed={setCollapsed}>
        <Content style={{ margin: '24px 16px', padding: 0, minHeight: 280 }}>
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/sop" element={<SOPPage />} />
            <Route path="/cases" element={<CasesPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/company" element={<CompanyPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </Content>
      </MainLayout>
    </Layout>
  )
}

export default App
