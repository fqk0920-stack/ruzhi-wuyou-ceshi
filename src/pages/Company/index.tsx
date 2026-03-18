import { useState } from 'react'
import { Card, Row, Col, Tag, Button, Space, Input, List, Typography, Modal, Table, Progress, message, Statistic, Empty } from 'antd'
import { 
  SearchOutlined, 
  SafetyOutlined, 
  WarningOutlined, 
  CheckCircleOutlined,
  FileTextOutlined,
  BarChartOutlined,
  PieChartOutlined,
  RiseOutlined,
  FallOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import type { CSSProperties } from 'react'

const { Title, Text, Paragraph } = Typography

interface CompanyRisk {
  id: string
  name: string
  riskLevel: 'high' | 'medium' | 'low'
  totalCases: number
  laborDisputes: number
  contractDisputes: number
  overtimeDisputes: number
  dimissionDisputes: number
  trend: 'up' | 'down' | 'stable'
  recentCases: { date: string, caseType: string, result: string }[]
  riskPoints: string[]
}

const mockCompanies: CompanyRisk[] = [
  {
    id: '1',
    name: '某知名互联网公司',
    riskLevel: 'medium',
    totalCases: 45,
    laborDisputes: 28,
    contractDisputes: 10,
    overtimeDisputes: 5,
    dimissionDisputes: 2,
    trend: 'down',
    recentCases: [
      { date: '2024-03', caseType: '劳动争议', result: '和解' },
      { date: '2024-02', caseType: '加班费', result: '胜诉' },
      { date: '2024-01', caseType: '劳动合同', result: '败诉' }
    ],
    riskPoints: [
      '存在多起试用期辞退纠纷',
      '加班费争议较为频繁',
      '建议入职前仔细核对合同条款'
    ]
  },
  {
    id: '2',
    name: '某科技创业公司',
    riskLevel: 'high',
    totalCases: 32,
    laborDisputes: 18,
    contractDisputes: 8,
    overtimeDisputes: 4,
    dimissionDisputes: 2,
    trend: 'up',
    recentCases: [
      { date: '2024-04', caseType: '违法辞退', result: '败诉' },
      { date: '2024-03', caseType: '劳动争议', result: '和解' },
      { date: '2024-02', caseType: '薪资纠纷', result: '胜诉' }
    ],
    riskPoints: [
      '存在多起违法辞退案件',
      '试用期管理不规范',
      '建议谨慎考虑，入职前充分了解公司情况'
    ]
  },
  {
    id: '3',
    name: '某传统企业',
    riskLevel: 'low',
    totalCases: 12,
    laborDisputes: 6,
    contractDisputes: 3,
    overtimeDisputes: 2,
    dimissionDisputes: 1,
    trend: 'stable',
    recentCases: [
      { date: '2024-01', caseType: '劳动争议', result: '和解' }
    ],
    riskPoints: [
      '整体风险较低',
      '管理相对规范',
      '可以放心入职'
    ]
  }
]

const CompanyPage = () => {
  const navigate = useNavigate()
  const [searchKeyword, setSearchKeyword] = useState('')
  const [selectedCompany, setSelectedCompany] = useState<CompanyRisk | null>(null)
  const [detailVisible, setDetailVisible] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = (value: string) => {
    if (!value.trim()) {
      message.warning('请输入公司名称')
      return
    }
    setSearched(true)
    // 模拟搜索
    if (value.includes('知名')) {
      setSelectedCompany(mockCompanies[0])
    } else if (value.includes('创业')) {
      setSelectedCompany(mockCompanies[1])
    } else if (value.includes('传统')) {
      setSelectedCompany(mockCompanies[2])
    } else {
      setSelectedCompany(null)
    }
  }

  const getRiskTag = (level: CompanyRisk['riskLevel']) => {
    switch (level) {
      case 'high': return <Tag color="red" icon={<WarningOutlined />}>高风险</Tag>
      case 'medium': return <Tag color="orange" icon={<WarningOutlined />}>中风险</Tag>
      case 'low': return <Tag color="green" icon={<CheckCircleOutlined />}>低风险</Tag>
    }
  }

  const getTrendIcon = (trend: CompanyRisk['trend']) => {
    switch (trend) {
      case 'up': return <RiseOutlined style={{ color: '#ff4d4f' }} />
      case 'down': return <FallOutlined style={{ color: '#52c41a' }} />
      default: return <span style={{ color: '#faad14' }}>→</span>
    }
  }

  const handleViewDetail = (company: CompanyRisk) => {
    setSelectedCompany(company)
    setDetailVisible(true)
  }

  const chartData = selectedCompany ? [
    { name: '劳动争议', value: selectedCompany.laborDisputes, color: '#1890ff' },
    { name: '合同纠纷', value: selectedCompany.contractDisputes, color: '#52c41a' },
    { name: '加班费', value: selectedCompany.overtimeDisputes, color: '#faad14' },
    { name: '离职纠纷', value: selectedCompany.dimissionDisputes, color: '#722ed1' }
  ] : []

  return (
    <div className="container" style={{ paddingTop: 16, paddingBottom: 16 }}>
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Title level={4} style={{ marginBottom: 8 }}><SafetyOutlined /> 公司风险速查</Title>
              <Paragraph type="secondary">
                输入公司名称，查询该公司的涉诉情况、劳动仲裁历史和风险评估，帮助您做出更明智的职业选择
              </Paragraph>
              
              <Input.Search
                placeholder="请输入公司名称..."
                enterButton={<><SearchOutlined /> 查询</>}
                size="large"
                onSearch={handleSearch}
                style={{ maxWidth: 600 }}
              />
            </Space>
          </Card>
        </Col>

        {/* 搜索结果 */}
        {searched && (
          <Col xs={24}>
            {selectedCompany ? (
              <Card>
                <Row justify="space-between" align="middle">
                  <Col>
                    <Space>
                      <Title level={4} style={{ marginBottom: 0 }}>{selectedCompany.name}</Title>
                      {getRiskTag(selectedCompany.riskLevel)}
                    </Space>
                  </Col>
                  <Col>
                    <Space>
                      {getTrendIcon(selectedCompany.trend)}
                      <Text>案件趋势</Text>
                    </Space>
                  </Col>
                </Row>

                <Row gutter={16} style={{ marginTop: 24 }}>
                  <Col xs={12} sm={6}>
                    <Statistic 
                      title="总案件数" 
                      value={selectedCompany.totalCases} 
                      prefix={<FileTextOutlined />}
                    />
                  </Col>
                  <Col xs={12} sm={6}>
                    <Statistic 
                      title="劳动争议" 
                      value={selectedCompany.laborDisputes} 
                      valueStyle={{ color: '#1890ff' }}
                    />
                  </Col>
                  <Col xs={12} sm={6}>
                    <Statistic 
                      title="合同纠纷" 
                      value={selectedCompany.contractDisputes}
                      valueStyle={{ color: '#52c41a' }}
                    />
                  </Col>
                  <Col xs={12} sm={6}>
                    <Statistic 
                      title="加班费争议" 
                      value={selectedCompany.overtimeDisputes}
                      valueStyle={{ color: '#faad14' }}
                    />
                  </Col>
                </Row>

                <div style={{ marginTop: 24 }}>
                  <Text strong>风险要点：</Text>
                  <ul style={{ marginTop: 8 }}>
                    {selectedCompany.riskPoints.map((point, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>
                        {selectedCompany.riskLevel === 'high' && <WarningOutlined style={{ color: '#ff4d4f', marginRight: 8 }} />}
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button 
                  type="primary" 
                  style={{ marginTop: 16 }}
                  onClick={() => handleViewDetail(selectedCompany)}
                >
                  查看详情
                </Button>
              </Card>
            ) : (
              <Card>
                <Empty description="未找到该公司信息">
                  <Text type="secondary">建议核实公司名称后重新搜索</Text>
                </Empty>
              </Card>
            )}
          </Col>
        )}

        {/* 热门公司推荐 */}
        {!searched && (
          <Col xs={24}>
            <Card title="热门公司查询">
              <List
                dataSource={mockCompanies}
                renderItem={company => (
                  <List.Item
                    actions={[
                      <Button type="link" onClick={() => handleViewDetail(company)}>
                        查看详情
                      </Button>
                    ]}
                  >
                    <List.Item.Meta
                      title={
                        <Space>
                          <span>{company.name}</span>
                          {getRiskTag(company.riskLevel)}
                        </Space>
                      }
                      description={`${company.totalCases} 起相关案件`}
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        )}
      </Row>

      {/* 详情模态框 */}
      <Modal
        title={selectedCompany?.name}
        open={detailVisible}
        onCancel={() => setDetailVisible(false)}
        width={700}
        footer={[
          <Button key="chat" type="primary" onClick={() => { setDetailVisible(false); navigate('/chat'); }}>
            咨询相关问题
          </Button>,
          <Button key="close" onClick={() => setDetailVisible(false)}>关闭</Button>
        ]}
      >
        {selectedCompany && (
          <Space direction="vertical" style={{ width: '100%' }}>
            <Row justify="center" style={{ marginBottom: 24 }}>
              <Col>
                <Statistic 
                  title="综合风险等级"
                  value={selectedCompany.riskLevel === 'high' ? '高' : selectedCompany.riskLevel === 'medium' ? '中' : '低'}
                  valueStyle={{ 
                    color: selectedCompany.riskLevel === 'high' ? '#ff4d4f' : selectedCompany.riskLevel === 'medium' ? '#faad14' : '#52c41a',
                    fontSize: 32
                  }}
                />
              </Col>
            </Row>

            <Card title="案件类型分布" size="small">
              {chartData.map((item, i) => (
                <div key={i} style={{ marginBottom: 8 }}>
                  <Space>
                    <Text>{item.name}</Text>
                    <Progress 
                      percent={Math.round((item.value / selectedCompany.totalCases) * 100)} 
                      size="small" 
                      strokeColor={item.color}
                      style={{ width: 200 }}
                    />
                    <Text>{item.value}件</Text>
                  </Space>
                </div>
              ))}
            </Card>

            <Card title="近期案例" size="small" style={{ marginTop: 16 }}>
              <List
                size="small"
                dataSource={selectedCompany.recentCases}
                renderItem={item => (
                  <List.Item>
                    <Space>
                      <Text type="secondary">{item.date}</Text>
                      <Tag>{item.caseType}</Tag>
                      <Tag color={item.result === '胜诉' ? 'green' : item.result === '败诉' ? 'red' : 'orange'}>
                        {item.result}
                      </Tag>
                    </Space>
                  </List.Item>
                )}
              />
            </Card>

            <Card title="风险评估" size="small" style={{ marginTop: 16 }}>
              <List
                size="small"
                dataSource={selectedCompany.riskPoints}
                renderItem={point => (
                  <List.Item>
                    <WarningOutlined style={{ color: selectedCompany.riskLevel === 'high' ? '#ff4d4f' : '#faad14', marginRight: 8 }} />
                    {point}
                  </List.Item>
                )}
              />
            </Card>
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

export default CompanyPage
