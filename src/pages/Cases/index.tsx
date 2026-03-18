import { useState } from 'react'
import { Card, Row, Col, Tag, Button, Space, Input, List, Typography, Modal, Descriptions, Progress, Empty, Segmented, Statistic } from 'antd'
import { 
  SearchOutlined, 
  FileTextOutlined, 
  CheckCircleOutlined, 
  CloseCircleOutlined,
  RightOutlined,
  LinkOutlined,
  StarOutlined,
  BarChartOutlined,
  SwapOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import type { CSSProperties } from 'react'

const { Title, Text, Paragraph } = Typography

interface Case {
  id: string
  title: string
  caseNumber: string
  court: string
  date: string
  result: 'win' | 'lose' | 'partial'
  amount: number
  category: string
  summary: string
  keyPoints: string[]
  isFavorite: boolean
}

const mockCases: Case[] = [
  {
    id: '1',
    title: '试用期违法辞退双倍赔偿案',
    caseNumber: '(2024)京01民终1234号',
    court: '北京市第一中级人民法院',
    date: '2024-03-15',
    result: 'win',
    amount: 28000,
    category: '试用期',
    summary: '毕业生张某入职某科技公司，试用期3个月后被以"不符合录用条件"辞退。经审查，公司无法证明录用条件具体标准，法院认定违法辞退，判决公司支付2N赔偿金。',
    keyPoints: [
      '公司无法提供录用条件的具体标准',
      '辞退通知未说明具体理由',
      '未进行试用期评估考核',
      '违法辞退需支付2N赔偿金'
    ],
    isFavorite: true
  },
  {
    id: '2',
    title: '未签劳动合同双倍工资案',
    caseNumber: '(2024)沪02民终5678号',
    court: '上海市第二中级人民法院',
    date: '2024-02-20',
    result: 'win',
    amount: 45000,
    category: '合同',
    summary: '李某入职某公司工作8个月，公司未与其签订书面劳动合同。法院判决公司支付未签劳动合同双倍工资差额45000元。',
    keyPoints: [
      '劳动关系成立但未签书面合同',
      '用工满一个月未签合同',
      '双倍工资从满一个月次日起算',
      '时效为入职后一年内'
    ],
    isFavorite: false
  },
  {
    id: '3',
    title: '加班费追讨案',
    caseNumber: '(2024)粤01民终9012号',
    court: '广州市中级人民法院',
    date: '2024-01-10',
    result: 'partial',
    amount: 18000,
    category: '加班费',
    summary: '陈某主张工作日及周末加班费，公司仅认可部分加班事实。法院根据证据支持了部分加班费请求。',
    keyPoints: [
      '加班事实需要充分证据证明',
      '考勤记录为主要证据',
      '口头加班难以获得支持',
      '及时固定证据很重要'
    ],
    isFavorite: true
  },
  {
    id: '4',
    title: '违法解除劳动合同赔偿金案',
    caseNumber: '(2024)深01民终3456号',
    court: '深圳市中级人民法院',
    date: '2024-04-05',
    result: 'win',
    amount: 52000,
    category: '辞退',
    summary: '王某被公司以"严重违反规章制度"辞退，但公司无法证明规章制度经过民主程序制定，且辞退未经过法定程序。法院认定违法解除。',
    keyPoints: [
      '规章制度需经过民主程序',
      '辞退需有充分事实依据',
      '必须经过法定程序',
      '违法解除赔偿金为2N'
    ],
    isFavorite: false
  }
]

const CasesPage = () => {
  const navigate = useNavigate()
  const [searchKeyword, setSearchKeyword] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedCase, setSelectedCase] = useState<Case | null>(null)
  const [detailVisible, setDetailVisible] = useState(false)
  const [compareMode, setCompareMode] = useState(false)

  const categories = ['all', '试用期', '合同', '加班费', '辞退', '薪资']

  const filteredCases = mockCases.filter(c => {
    const matchSearch = c.title.includes(searchKeyword) || c.summary.includes(searchKeyword)
    const matchCategory = selectedCategory === 'all' || c.category === selectedCategory
    return matchSearch && matchCategory
  })

  const getResultTag = (result: Case['result']) => {
    switch (result) {
      case 'win': return <Tag color="green" icon={<CheckCircleOutlined />}>胜诉</Tag>
      case 'lose': return <Tag color="red" icon={<CloseCircleOutlined />}>败诉</Tag>
      case 'partial': return <Tag color="orange">部分支持</Tag>
    }
  }

  const handleViewDetail = (c: Case) => {
    setSelectedCase(c)
    setDetailVisible(true)
  }

  const caseCardStyle: CSSProperties = {
    marginBottom: 16,
    cursor: 'pointer'
  }

  return (
    <div className="container" style={{ paddingTop: 16, paddingBottom: 16 }}>
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Title level={4} style={{ marginBottom: 0 }}>案例库</Title>
              <Paragraph type="secondary">
                根据您的具体情况，匹配相似的真实劳动争议案例，了解判决结果和关键要点
              </Paragraph>
              
              {/* 搜索和筛选 */}
              <Row gutter={[16, 16]} align="middle">
                <Col xs={24} md={12}>
                  <Input
                    placeholder="搜索案例关键词..."
                    prefix={<SearchOutlined />}
                    value={searchKeyword}
                    onChange={e => setSearchKeyword(e.target.value)}
                    allowClear
                  />
                </Col>
                <Col xs={24} md={12}>
                  <Space wrap>
                    {categories.map(cat => (
                      <Tag 
                        key={cat}
                        color={selectedCategory === cat ? 'blue' : 'default'}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedCategory(cat)}
                      >
                        {cat === 'all' ? '全部' : cat}
                      </Tag>
                    ))}
                  </Space>
                </Col>
              </Row>
            </Space>
          </Card>
        </Col>

        {/* 统计信息 */}
        <Col xs={24}>
          <Row gutter={16}>
            <Col xs={8}>
              <Card>
                <Statistic 
                  title="胜诉率" 
                  value={75} 
                  suffix="%" 
                  valueStyle={{ color: '#52c41a' }}
                />
              </Card>
            </Col>
            <Col xs={8}>
              <Card>
                <Statistic 
                  title="平均获赔" 
                  value={35750} 
                  prefix="¥"
                  valueStyle={{ color: '#1890ff' }}
                />
              </Card>
            </Col>
            <Col xs={8}>
              <Card>
                <Statistic 
                  title="案例总数" 
                  value={mockCases.length}
                  valueStyle={{ color: '#722ed1' }}
                />
              </Card>
            </Col>
          </Row>
        </Col>

        {/* 案例列表 */}
        <Col xs={24}>
          <List
            grid={{ gutter: 16, xs: 1, sm: 1, md: 2, lg: 2 }}
            dataSource={filteredCases}
            locale={{ emptyText: <Empty description="暂无匹配案例" /> }}
            renderItem={c => (
              <List.Item>
                <Card 
                  style={caseCardStyle}
                  onClick={() => handleViewDetail(c)}
                  hoverable
                >
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <Row justify="space-between" align="top">
                      <Col>
                        <Space>
                          <Text strong>{c.title}</Text>
                          {c.isFavorite && <StarOutlined style={{ color: '#faad14' }} />}
                        </Space>
                      </Col>
                      <Col>{getResultTag(c.result)}</Col>
                    </Row>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {c.caseNumber} | {c.court}
                    </Text>
                    <Paragraph 
                      ellipsis={{ rows: 2 }} 
                      style={{ marginBottom: 8 }}
                    >
                      {c.summary}
                    </Paragraph>
                    <Row justify="space-between">
                      <Col>
                        <Tag>{c.category}</Tag>
                      </Col>
                      <Col>
                        <Text strong style={{ color: c.result === 'win' ? '#52c41a' : '#ff4d4f' }}>
                          {c.result === 'win' ? '+' : c.result === 'partial' ? '部分' : '-'}¥{c.amount.toLocaleString()}
                        </Text>
                      </Col>
                    </Row>
                  </Space>
                </Card>
              </List.Item>
            )}
          />
        </Col>
      </Row>

      {/* 案例详情模态框 */}
      <Modal
        title={selectedCase?.title}
        open={detailVisible}
        onCancel={() => setDetailVisible(false)}
        width={700}
        footer={[
          <Button key="chat" type="primary" onClick={() => { setDetailVisible(false); navigate('/chat'); }}>
            咨询类似问题
          </Button>,
          <Button key="sop" onClick={() => { setDetailVisible(false); navigate('/sop'); }}>
            生成对应SOP
          </Button>
        ]}
      >
        {selectedCase && (
          <Space direction="vertical" style={{ width: '100%' }}>
            <Descriptions size="small" column={2}>
              <Descriptions.Item label="案号">{selectedCase.caseNumber}</Descriptions.Item>
              <Descriptions.Item label="审理法院">{selectedCase.court}</Descriptions.Item>
              <Descriptions.Item label="判决日期">{selectedCase.date}</Descriptions.Item>
              <Descriptions.Item label="裁判结果">
                {getResultTag(selectedCase.result)}
              </Descriptions.Item>
              <Descriptions.Item label="涉案金额">
                <Text strong style={{ color: '#1890ff' }}>¥{selectedCase.amount.toLocaleString()}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="案件类别">
                <Tag>{selectedCase.category}</Tag>
              </Descriptions.Item>
            </Descriptions>

            <Card title="案情简介" size="small">
              <Paragraph>{selectedCase.summary}</Paragraph>
            </Card>

            <Card title="关键要点" size="small">
              <List
                size="small"
                dataSource={selectedCase.keyPoints}
                renderItem={point => (
                  <List.Item>
                    <CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} />
                    {point}
                  </List.Item>
                )}
              />
            </Card>

            <Button block icon={<LinkOutlined />}>
              查看裁判文书原文
            </Button>
          </Space>
        )}
      </Modal>

      <style>{`
        @media (max-width: 768px) {
          .container { padding: 12px !important; }
        }
      `}</style>
    </div>
  )
}

export default CasesPage
