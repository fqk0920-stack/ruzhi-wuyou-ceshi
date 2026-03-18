import { ReactNode, useState } from 'react'
import { Layout, Menu, theme, Drawer, Button } from 'antd'
import { 
  HomeOutlined, 
  MessageOutlined, 
  UnorderedListOutlined, 
  FileTextOutlined,
  SearchOutlined,
  UserOutlined,
  MenuOutlined,
  SettingOutlined
} from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'

const { Header, Sider, Content } = Layout

interface MainLayoutProps {
  children: ReactNode
  collapsed: boolean
  setCollapsed: (collapsed: boolean) => void
}

const menuItems = [
  { key: '/home', icon: <HomeOutlined />, label: '首页' },
  { key: '/chat', icon: <MessageOutlined />, label: '智能问答' },
  { key: '/sop', icon: <UnorderedListOutlined />, label: 'SOP中心' },
  { key: '/cases', icon: <FileTextOutlined />, label: '案例库' },
  { key: '/documents', icon: <FileTextOutlined />, label: '文档生成' },
  { key: '/company', icon: <SearchOutlined />, label: '公司查询' },
  { key: '/profile', icon: <UserOutlined />, label: '个人中心' },
]

const MainLayout = ({ children, collapsed, setCollapsed }: MainLayoutProps) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { token } = theme.useToken()
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false)

  const handleMenuClick = (key: string) => {
    navigate(key)
    setMobileMenuVisible(false)
  }

  const Logo = () => (
    <div 
      style={{ 
        height: 64, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: token.colorPrimary,
        color: '#fff',
        fontSize: collapsed ? 16 : 20,
        fontWeight: 'bold',
        cursor: 'pointer'
      }}
      onClick={() => navigate('/home')}
    >
      {collapsed ? '入职' : '入职无忧'}
    </div>
  )

  const MenuContent = () => (
    <Menu
      theme="dark"
      mode="inline"
      selectedKeys={[location.pathname]}
      items={menuItems}
      onClick={({ key }) => handleMenuClick(key)}
      style={{ borderRight: 0 }}
    />
  )

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* 桌面端侧边栏 */}
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        breakpoint="lg"
        collapsedWidth={80}
        style={{ 
          background: '#001529',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 100,
          overflow: 'auto'
        }}
        className="desktop-sider"
      >
        <Logo />
        <MenuContent />
      </Sider>

      {/* 桌面端主内容区 */}
      <Layout style={{ marginLeft: collapsed ? 80 : 200, transition: 'margin-left 0.2s' }} className="desktop-layout">
        <Header 
          style={{ 
            padding: '0 24px', 
            background: '#fff', 
            display: 'flex', 
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 99,
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
          }}
        >
          <Button 
            type="text" 
            icon={collapsed ? <MenuOutlined /> : <SettingOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: 16 }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ color: '#666' }}>大学生入职法律风险一站式智能守护</span>
          </div>
        </Header>
        <Content style={{ minHeight: 'calc(100vh - 64px)', background: '#f5f7fa' }}>
          {children}
        </Content>
      </Layout>

      {/* 移动端侧边栏抽屉 */}
      <Drawer
        placement="left"
        open={mobileMenuVisible}
        onClose={() => setMobileMenuVisible(false)}
        width={200}
        bodyStyle={{ padding: 0, background: '#001529' }}
        style={{ top: 0 }}
      >
        <Logo />
        <MenuContent />
      </Drawer>

      {/* 移动端布局 */}
      <Layout className="mobile-layout" style={{ display: 'none' }}>
        <Header 
          style={{ 
            padding: '0 16px', 
            background: '#fff', 
            display: 'flex', 
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 99,
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
          }}
        >
          <Button 
            type="text" 
            icon={<MenuOutlined />}
            onClick={() => setMobileMenuVisible(true)}
          />
          <span style={{ fontWeight: 'bold', color: token.colorPrimary }}>入职无忧</span>
          <UserOutlined style={{ fontSize: 20 }} />
        </Header>
        <Content style={{ minHeight: 'calc(100vh - 64px - 60px)', background: '#f5f7fa', paddingBottom: 60 }}>
          {children}
        </Content>
        
        {/* 移动端底部导航 */}
        <div className="mobile-nav" style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          background: '#fff',
          display: 'flex',
          justifyContent: 'space-around',
          padding: '8px 0',
          boxShadow: '0 -2px 8px rgba(0,0,0,0.06)',
          zIndex: 100
        }}>
          {menuItems.slice(0, 5).map(item => (
            <div 
              key={item.key}
              onClick={() => handleMenuClick(item.key)}
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                color: location.pathname === item.key ? token.colorPrimary : '#999',
                cursor: 'pointer',
                fontSize: 10
              }}
            >
              <span style={{ fontSize: 20, marginBottom: 2 }}>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </Layout>

      <style>{`
        @media (max-width: 768px) {
          .desktop-sider, .desktop-layout { display: none !important; }
          .mobile-layout { display: block !important; }
        }
        @media (min-width: 769px) {
          .mobile-nav { display: none !important; }
        }
      `}</style>
    </Layout>
  )
}

export default MainLayout
