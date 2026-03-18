import { useState } from 'react'
import { Card, Row, Col, Button, Input, Space, Tag, Typography, Carousel, Statistic, List, Avatar } from 'antd'
import { 
  MessageOutlined, 
  FileTextOutlined, 
  SolutionOutlined, 
  SearchOutlined,
  SafetyOutlined,
  RocketOutlined,
  StarOutlined,
  ArrowRightOutlined,
  UploadOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import type { CSSProperties } from 'react'

const { Title, Text, Paragraph } = Typography

const featureCards = [
  { 
    key: 'chat',
    icon: <MessageOutlined style={{ fontSize: 32, color: '#1890ff' }} />, 
    title: '智能风险扫描',
    desc: 'AI对话分析合同风险，提供专业法律建议',
    color: '#e6f7ff'
  },
  { 
    key: 'sop', 
    icon: <SolutionOutlined style={{ fontSize: 32, color: '#52c41a' }} />, 
    title: '个性化SOP生成', 
    desc: '根据您的具体情况生成行动路线图',
    color: '#f6ffed'
  },
  { 
    key: 'cases', 
    icon: <FileTextOutlined style={{ fontSize: 32, color: '#faad14' }} />, 
    title: '案例参考', 
    desc: '匹配相似案例，了解判决结果',
    color: '#fffbe6'
  },
  { 
    key: 'documents', 
    icon: <FileTextOutlined style={{ fontSize: 32, color: '#722ed1' }} />, 
    title: '智能文档生成', 
    desc: '一键生成劳动仲裁申请书等法律文书',
    color: '#f9f0ff'
  },
]

const quickQuestions = [
  '公司说试用期六个月，合法吗？',
  '劳动合同中的竞业限制条款合理吗？',
  '加班费应该如何计算？',
  '试用期可以随意辞退吗？',
  'offer可以不接吗？',
]

const hotCases = [
  { id: 1, title: '试用期被违法辞退获赔案', result: '胜诉', company: '某科技公司' },
  { id: 2, title: '未签劳动合同双倍工资案', result: '胜诉', company: '某贸易公司' },
  { id: 3, title: '加班费追讨案', result: '胜诉', company: '某互联网公司' },
]

const HomePage = () => {
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState('')

  const handleFeatureClick = (key: string) => {
    navigate(`/${key}`)
  }

  const handleQuestionClick = (question: string) => {
    navigate('/chat', { state: { question } })
  }

  const handleSearch = () => {
    if (searchValue.trim()) {
      navigate('/chat', { state: { question: searchValue } })
    }
  }

  const bannerStyle: CSSProperties = {
    background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
    padding: '60px 40px',
    borderRadius: 16,
    color: '#fff',
    marginBottom: 32
  }

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 24 }}>
      {/* 顶部Banner */}
      <div style={bannerStyle}>
        <Row gutter={[32, 24]} align="middle">
          <Col xs={24} md={14}>
            <Title level={2} style={{ color: '#fff', marginBottom: 16 }}>
              <RocketOutlined /> 欢迎使用入职无忧
            </Title>
            <Paragraph style={{ color: 'rgba(255,255,255,0.9)', fontSize: 16, marginBottom: 24 }}>
              大学生入职法律风险一站式智能守护平台<br/>
              将复杂的劳动法律法规转化为简单、易懂、可操作的个性化指引
            </Paragraph>
            <Input.Search
              size="large"
              placeholder="输入您的问题，如：试用期被辞退怎么办？"
              value={searchValue}
              onChange={e => setSearchValue(e.target.value)}
              onSearch={handleSearch}
              style={{ maxWidth: 500 }}
            />
            <div style={{ marginTop: 16 }}>
              <Text style={{ color: 'rgba(255,255,255,0.8)' }}>热门问题：</Text>
              <Space size={8} wrap style={{ marginTop: 8 }}>
                {quickQuestions.slice(0, 3).map((q, i) => (
                  <Tag 
                    key={i} 
                    style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', cursor: 'pointer' }}
                    onClick={() => handleQuestionClick(q)}
                  >
                    {q}
                  </Tag>
                ))}
              </Space>
            </div>
          </Col>
          <Col xs={24} md={10} style={{ textAlign: 'center' }}>
            <Row gutter={16} justify="center">
              <Col span={12}>
                <Statistic 
                  title={<span style={{ color: 'rgba(255,255,255,0.8)' }}>服务用户</span>} 
                  value={15680} 
                  suffix="+" 
                  valueStyle={{ color: '#fff' }}
                />
              </Col>
              <Col span={12}>
                <Statistic 
                  title={<span style={{ color: 'rgba(255,255,255,0.8)' }}>解决问题</span>} 
                  value={28560} 
                  suffix="+" 
                  valueStyle={{ color: '#fff' }}
                />
              </Col>
            </Row>
            <Button 
              type="primary" 
              size="large" 
              icon={<UploadOutlined />}
              style={{ marginTop: 24, background: '#fff', color: '#1890ff' }}
              onClick={() => navigate('/chat')}
            >
              上传合同智能分析
            </Button>
          </Col>
        </Row>
      </div>

      {/* 功能卡片 */}
      <Title level={4} style={{ marginBottom: 16 }}>核心功能</Title>
      <Row gutter={[16, 16]} style={{ marginBottom: 32 }}>
        {featureCards.map(card => (
          <Col xs={24} sm={12} lg={6} key={card.key}>
            <Card 
              hoverable 
              style={{ height: '100%' }}
              onClick={() => handleFeatureClick(card.key)}
            >
              <div style={{ textAlign: 'center', padding: '16px 0' }}>
                <div style={{ 
                  width: 64, 
                  height: 64, 
                  borderRadius: '50%', 
                  background: card.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px'
                }}>
                  {card.icon}
                </div>
                <Title level={5} style={{ marginBottom: 8 }}>{card.title}</Title>
                <Text type="secondary">{card.desc}</Text>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 快捷入口 */}
      <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
        <Col xs={24} lg={12}>
          <Card 
            title={<><SafetyOutlined /> 合同风险扫描</>}
            extra={<Button type="link" onClick={() => navigate('/chat')}>立即使用 <ArrowRightOutlined /></Button>}
          >
            <Paragraph>
              上传您的劳动合同或三方协议，AI将自动进行风险扫描，识别高风险条款并提供通俗易懂的解释。
            </Paragraph>
            <Space wrap>
              <Tag color="red">高风险</Tag>
              <Tag color="orange">中风险</Tag>
              <Tag color="green">低风险</Tag>
            </Space>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card 
            title={<><SearchOutlined /> 公司风险查询</>}
            extra={<Button type="link" onClick={() => navigate('/company')}>立即使用 <ArrowRightOutlined /></Button>}
          >
            <Paragraph>
              输入公司名称，查询该公司的涉诉情况、劳动仲裁历史和风险评估，帮助您做出更明智的职业选择。
            </Paragraph>
            <Space wrap>
              <Tag color="red">高风险</Tag>
              <Tag color="orange">中风险</Tag>
              <Tag color="green">低风险</Tag>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* 热门案例 */}
      <Card 
        title={<><StarOutlined /> 热门案例</>}
        extra={<Button type="link" onClick={() => navigate('/cases')}>查看更多 <ArrowRightOutlined /></Button>}
      >
        <List
          dataSource={hotCases}
          renderItem={item => (
            <List.Item>
              <List.Item.Meta
                avatar={<Avatar style={{ backgroundColor: '#52c41a' }}>案</Avatar>}
                title={item.title}
                description={`${item.company} | ${item.result}`}
              />
              <Tag color="green">{item.result}</Tag>
            </List.Item>
          )}
        />
      </Card>

      {/* 使用流程 */}
      <Card title="使用流程" style={{ marginTop: 24 }}>
        <Row justify="space-around" align="middle">
          <Col xs={24} sm={8} style={{ textAlign: 'center' }}>
            <div style={{ 
              width: 60, 
              height: 60, 
              borderRadius: '50%', 
              background: '#e6f7ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px',
              fontSize: 24,
              color: '#1890ff'
            }}>1</div>
            <Text strong>描述问题或上传合同</Text>
          </Col>
          <Col xs={24} sm={8} style={{ textAlign: 'center' }}>
            <div style={{ 
              width: 60, 
              height: 60, 
              borderRadius: '50%', 
              background: '#f6ffed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px',
              fontSize: 24,
              color: '#52c41a'
            }}>2</div>
            <Text strong>AI智能分析风险</Text>
          </Col>
          <Col xs={24} sm={8} style={{ textAlign: 'center' }}>
            <div style={{ 
              width: 60, 
              height: 60, 
              borderRadius: '50%', 
              background: '#fffbe6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px',
              fontSize: 24,
              color: '#faad14'
            }}>3</div>
            <Text strong>获取解决方案</Text>
          </Col>
        </Row>
      </Card>

      <style>{`
        @media (max-width: 768px) {
          .container { padding: 12px !important; }
        }
      `}</style>
    </div>
  )
}

export default HomePage
