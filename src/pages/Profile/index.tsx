import { useState } from 'react'
import { Card, Row, Col, Tag, Button, Space, Avatar, List, Typography, Tabs, Empty, Switch, Select, message, Form, Input, Modal } from 'antd'
import { 
  UserOutlined, 
  SettingOutlined, 
  HistoryOutlined, 
  StarOutlined, 
  BellOutlined,
  SafetyOutlined,
  MessageOutlined,
  FileTextOutlined,
  EditOutlined,
  LogoutOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import type { CSSProperties } from 'react'

const { Title, Text, Paragraph } = Typography

interface HistoryItem {
  id: string
  type: 'chat' | 'sop' | 'case' | 'document'
  title: string
  date: string
}

interface FavoriteItem {
  id: string
  type: 'sop' | 'case' | 'document'
  title: string
  date: string
}

const mockHistory: HistoryItem[] = [
  { id: '1', type: 'chat', title: '试用期6个月合法吗？', date: '2024-04-10 14:30' },
  { id: '2', type: 'sop', title: '试用期被无故辞退SOP', date: '2024-04-09 10:20' },
  { id: '3', type: 'case', title: '试用期违法辞退双倍赔偿案', date: '2024-04-08 16:45' },
  { id: '4', type: 'document', title: '劳动仲裁申请书', date: '2024-04-07 09:15' },
  { id: '5', type: 'chat', title: '加班费如何计算？', date: '2024-04-06 11:30' }
]

const mockFavorites: FavoriteItem[] = [
  { id: '1', type: 'sop', title: '试用期被无故辞退SOP', date: '2024-04-09' },
  { id: '2', type: 'case', title: '试用期违法辞退双倍赔偿案', date: '2024-04-08' },
  { id: '3', type: 'document', title: '要求支付加班费的通知函', date: '2024-04-05' }
]

const ProfilePage = () => {
  const navigate = useNavigate()
  const [editVisible, setEditVisible] = useState(false)
  const [userInfo, setUserInfo] = useState({
    nickname: '应届毕业生',
    email: 'user@example.com',
    phone: '138****8888',
    notification: true,
    sound: true
  })

  const handleNavigate = (type: string, id: string) => {
    switch (type) {
      case 'chat':
        navigate('/chat')
        break
      case 'sop':
        navigate('/sop')
        break
      case 'case':
        navigate('/cases')
        break
      case 'document':
        navigate('/documents')
        break
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'chat': return <MessageOutlined />
      case 'sop': return <FileTextOutlined />
      case 'case': return <FileTextOutlined />
      case 'document': return <FileTextOutlined />
      default: return <FileTextOutlined />
    }
  }

  const getTypeTag = (type: string) => {
    switch (type) {
      case 'chat': return <Tag color="blue">智能问答</Tag>
      case 'sop': return <Tag color="green">SOP</Tag>
      case 'case': return <Tag color="orange">案例</Tag>
      case 'document': return <Tag color="purple">文档</Tag>
      default: return null
    }
  }

  const handleSaveProfile = (values: any) => {
    setUserInfo({ ...userInfo, ...values })
    setEditVisible(false)
    message.success('个人信息更新成功')
  }

  const cardStyle: CSSProperties = {
    marginBottom: 16
  }

  return (
    <div className="container" style={{ paddingTop: 16, paddingBottom: 16 }}>
      <Row gutter={[16, 16]}>
        {/* 左侧：用户信息 */}
        <Col xs={24} md={8}>
          <Card>
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <Avatar 
                size={80} 
                icon={<UserOutlined />}
                style={{ backgroundColor: '#1890ff', marginBottom: 16 }}
              />
              <Title level={4} style={{ marginBottom: 8 }}>{userInfo.nickname}</Title>
              <Text type="secondary">大学生 | 求职中</Text>
              
              <div style={{ marginTop: 24 }}>
                <Space direction="vertical" style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Text type="secondary">邮箱</Text>
                    <Text>{userInfo.email}</Text>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Text type="secondary">手机</Text>
                    <Text>{userInfo.phone}</Text>
                  </div>
                </Space>
              </div>

              <Button 
                type="primary" 
                icon={<EditOutlined />} 
                style={{ marginTop: 24 }}
                onClick={() => setEditVisible(true)}
              >
                编辑资料
              </Button>
            </div>
          </Card>

          <Card style={cardStyle}>
            <List
              dataSource={[
                { key: 'chat', icon: <MessageOutlined />, title: '我的问答', count: 12 },
                { key: 'sop', icon: <FileTextOutlined />, title: '我的SOP', count: 3 },
                { key: 'case', icon: <StarOutlined />, title: '我的收藏', count: 5 },
                { key: 'document', icon: <FileTextOutlined />, title: '我的文档', count: 8 }
              ]}
              renderItem={item => (
                <List.Item
                  style={{ cursor: 'pointer', padding: '12px' }}
                  onClick={() => handleNavigate(item.key, '')}
                >
                  <Space>
                    {item.icon}
                    <Text>{item.title}</Text>
                  </Space>
                  <Tag>{item.count}</Tag>
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* 右侧：历史记录和收藏 */}
        <Col xs={24} md={16}>
          <Card>
            <Tabs
              items={[
                {
                  key: 'history',
                  label: (
                    <span><HistoryOutlined /> 历史记录</span>
                  ),
                  children: (
                    <List
                      dataSource={mockHistory}
                      locale={{ emptyText: '暂无历史记录' }}
                      renderItem={item => (
                        <List.Item
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleNavigate(item.type, item.id)}
                        >
                          <List.Item.Meta
                            avatar={getTypeIcon(item.type)}
                            title={
                              <Space>
                                {item.title}
                                {getTypeTag(item.type)}
                              </Space>
                            }
                            description={item.date}
                          />
                        </List.Item>
                      )}
                    />
                  )
                },
                {
                  key: 'favorites',
                  label: (
                    <span><StarOutlined /> 我的收藏</span>
                  ),
                  children: (
                    <List
                      dataSource={mockFavorites}
                      locale={{ emptyText: '暂无收藏' }}
                      renderItem={item => (
                        <List.Item
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleNavigate(item.type, item.id)}
                        >
                          <List.Item.Meta
                            avatar={<StarOutlined style={{ color: '#faad14' }} />}
                            title={
                              <Space>
                                {item.title}
                                {getTypeTag(item.type)}
                              </Space>
                            }
                            description={item.date}
                          />
                        </List.Item>
                      )}
                    />
                  )
                }
              ]}
            />
          </Card>

          <Card title="设置" style={{ marginTop: 16 }}>
            <List
              dataSource={[
                { 
                  key: 'notification',
                  icon: <BellOutlined />,
                  title: '消息通知',
                  description: '接收系统推送通知',
                  render: <Switch checked={userInfo.notification} onChange={v => setUserInfo({...userInfo, notification: v})} />
                },
                { 
                  key: 'sound',
                  icon: <SafetyOutlined />,
                  title: '声音提示',
                  description: '接收消息声音提示',
                  render: <Switch checked={userInfo.sound} onChange={v => setUserInfo({...userInfo, sound: v})} />
                },
                {
                  key: 'about',
                  icon: <SettingOutlined />,
                  title: '关于我们',
                  description: 'v1.0.0',
                  render: null
                }
              ]}
              renderItem={item => (
                <List.Item
                  actions={item.render ? [item.render] : undefined}
                >
                  <List.Item.Meta
                    avatar={item.icon}
                    title={item.title}
                    description={item.description}
                  />
                </List.Item>
              )}
            />
          </Card>

          <Button 
            danger 
            icon={<LogoutOutlined />} 
            block 
            style={{ marginTop: 16 }}
            onClick={() => message.info('退出登录功能开发中')}
          >
            退出登录
          </Button>
        </Col>
      </Row>

      {/* 编辑资料模态框 */}
      <Modal
        title="编辑资料"
        open={editVisible}
        onCancel={() => setEditVisible(false)}
        footer={null}
      >
        <Form
          initialValues={userInfo}
          onFinish={handleSaveProfile}
          layout="vertical"
        >
          <Form.Item name="nickname" label="昵称" rules={[{ required: true }]}>
            <Input placeholder="请输入昵称" />
          </Form.Item>
          <Form.Item name="email" label="邮箱" rules={[{ required: true, type: 'email' }]}>
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item name="phone" label="手机号">
            <Input placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">保存</Button>
              <Button onClick={() => setEditVisible(false)}>取消</Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      <style>{`
        @media (max-width: 768px) {
          .container { padding: 12px !important; }
        }
      `}</style>
    </div>
  )
}

export default ProfilePage
