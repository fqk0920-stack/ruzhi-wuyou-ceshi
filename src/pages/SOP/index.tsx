import { useState } from 'react'
import { Card, Row, Col, Tag, Button, Space, Progress, Typography, List, Checkbox, Input, Modal, Form, Select, Empty, Collapse, message, Tooltip } from 'antd'
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  CheckCircleOutlined, 
  ClockCircleOutlined,
  StarOutlined,
  FlagOutlined,
  BellOutlined,
  FileTextOutlined,
  RightOutlined,
  WarningOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import type { CSSProperties } from 'react'

const { Title, Text, Paragraph } = Typography
const { Panel } = Collapse

interface Task {
  id: string
  title: string
  completed: boolean
  note?: string
  reminder?: string
}

interface SOP {
  id: string
  title: string
  description: string
  category: string
  progress: number
  tasks: Task[]
  createdAt: Date
  isFavorite: boolean
}

const categories = [
  { key: 'dimission', name: '离职纠纷', color: 'red', icon: '🚪' },
  { key: 'overtime', name: '加班费', color: 'orange', icon: '⏰' },
  { key: 'contract', name: '合同问题', color: 'blue', icon: '📄' },
  { key: 'treatment', name: '薪资福利', color: 'green', icon: '💰' },
  { key: 'other', name: '其他', color: 'default', icon: '📌' }
]

const sopTemplates = [
  {
    id: 't1',
    title: '试用期被无故辞退',
    category: 'dimission',
    description: '指导您收集证据、与公司协商、申请劳动仲裁的完整流程',
    tasks: [
      '收集证据：劳动合同、辞退通知、考勤记录、工资条等',
      '核实公司辞退理由是否合法',
      '与公司人事沟通，了解辞退原因和补偿方案',
      '计算应得赔偿金（违法辞退为2N）',
      '准备劳动仲裁材料',
      '向劳动仲裁委员会提交仲裁申请'
    ]
  },
  {
    id: 't2',
    title: '追讨加班费',
    category: 'overtime',
    description: '从证据收集到申请仲裁的完整指引',
    tasks: [
      '整理加班证据：打卡记录、工作群通知、邮件、工作成果等',
      '统计实际加班时长',
      '计算应得加班费',
      '向公司提交书面加班费请求',
      '保存协商记录',
      '准备仲裁材料申请仲裁'
    ]
  },
  {
    id: 't3',
    title: '未签订劳动合同',
    category: 'contract',
    description: '如何主张双倍工资赔偿的完整流程',
    tasks: [
      '收集证明劳动关系的证据：工资流水、社保记录、工牌、聊天记录等',
      '计算双倍工资差额',
      '向公司发出书面催签合同通知',
      '与公司协商赔偿',
      '准备仲裁材料',
      '申请劳动仲裁'
    ]
  },
  {
    id: 't4',
    title: '违法解除劳动合同',
    category: 'dimission',
    description: '公司违法辞退时的维权路径',
    tasks: [
      '获取书面辞退通知',
      '评估辞退合法性',
      '收集相关证据',
      '计算赔偿金',
      '与公司协商',
      '申请劳动仲裁'
    ]
  }
]

const SOPPage = () => {
  const navigate = useNavigate()
  const [mySOPs, setMySOPs] = useState<SOP[]>([
    {
      id: '1',
      title: '试用期被无故辞退',
      description: '正在处理中',
      category: 'dimission',
      progress: 40,
      createdAt: new Date(),
      isFavorite: true,
      tasks: [
        { id: '1', title: '收集证据材料', completed: true },
        { id: '2', title: '核实辞退理由', completed: true },
        { id: '3', title: '与公司协商', completed: false },
        { id: '4', title: '准备仲裁材料', completed: false },
        { id: '5', title: '提交仲裁申请', completed: false }
      ]
    }
  ])
  const [activeCategory, setActiveCategory] = useState('all')
  const [createModalVisible, setCreateModalVisible] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<typeof sopTemplates[0] | null>(null)
  const [selectedSOP, setSelectedSOP] = useState<SOP | null>(null)
  const [form] = Form.useForm()

  const filteredSOPs = activeCategory === 'all' 
    ? mySOPs 
    : mySOPs.filter(sop => sop.category === activeCategory)

  const getCategoryInfo = (key: string) => categories.find(c => c.key === key) || categories[4]

  const handleCreateSOP = (template: typeof sopTemplates[0]) => {
    const newSOP: SOP = {
      id: Date.now().toString(),
      title: template.title,
      description: template.description,
      category: template.category,
      progress: 0,
      createdAt: new Date(),
      isFavorite: false,
      tasks: template.tasks.map((t, i) => ({
        id: (i + 1).toString(),
        title: t,
        completed: false
      }))
    }
    setMySOPs([newSOP, ...mySOPs])
    setCreateModalVisible(false)
    message.success('SOP创建成功！')
  }

  const handleTaskToggle = (sopId: string, taskId: string) => {
    setMySOPs(sops => sops.map(sop => {
      if (sop.id === sopId) {
        const tasks = sop.tasks.map(t => 
          t.id === taskId ? { ...t, completed: !t.completed } : t
        )
        const completedCount = tasks.filter(t => t.completed).length
        const progress = Math.round((completedCount / tasks.length) * 100)
        return { ...sop, tasks, progress }
      }
      return sop
    }))
  }

  const handleDeleteSOP = (sopId: string) => {
    setMySOPs(sops => sops.filter(s => s.id !== sopId))
    message.success('SOP已删除')
  }

  const handleToggleFavorite = (sopId: string) => {
    setMySOPs(sops => sops.map(sop => 
      sop.id === sopId ? { ...sop, isFavorite: !sop.isFavorite } : sop
    ))
  }

  const cardStyle: CSSProperties = {
    cursor: 'pointer',
    transition: 'all 0.3s',
    marginBottom: 16
  }

  return (
    <div className="container" style={{ paddingTop: 16, paddingBottom: 16 }}>
      <Row gutter={[16, 16]}>
        {/* 左侧：我的SOP */}
        <Col xs={24} lg={14}>
          <Card 
            title={<><FileTextOutlined /> 我的SOP</>}
            extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setCreateModalVisible(true)}>创建SOP</Button>}
          >
            {/* 分类筛选 */}
            <Space wrap style={{ marginBottom: 16 }}>
              <Tag 
                color={activeCategory === 'all' ? 'blue' : 'default'}
                style={{ cursor: 'pointer' }}
                onClick={() => setActiveCategory('all')}
              >
                全部
              </Tag>
              {categories.map(cat => (
                <Tag 
                  key={cat.key}
                  color={activeCategory === cat.key ? 'blue' : 'default'}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveCategory(cat.key)}
                >
                  {cat.icon} {cat.name}
                </Tag>
              ))}
            </Space>

            {/* SOP列表 */}
            {filteredSOPs.length === 0 ? (
              <Empty description="暂无SOP，点击上方按钮创建">
                <Button type="primary" onClick={() => setCreateModalVisible(true)}>创建第一个SOP</Button>
              </Empty>
            ) : (
              <List
                dataSource={filteredSOPs}
                renderItem={sop => {
                  const catInfo = getCategoryInfo(sop.category)
                  return (
                    <Card 
                      size="small" 
                      style={cardStyle}
                      onClick={() => setSelectedSOP(sop)}
                      hoverable
                    >
                      <Row justify="space-between" align="middle">
                        <Col>
                          <Space>
                            <Text strong>{sop.title}</Text>
                            <Tag color={catInfo.color}>{catInfo.name}</Tag>
                            {sop.isFavorite && <StarOutlined style={{ color: '#faad14' }} />}
                          </Space>
                        </Col>
                        <Col>
                          <Button 
                            type="text" 
                            icon={<DeleteOutlined />} 
                            danger
                            onClick={(e) => { e.stopPropagation(); handleDeleteSOP(sop.id) }}
                          />
                        </Col>
                      </Row>
                      <Progress 
                        percent={sop.progress} 
                        size="small" 
                        style={{ marginTop: 8 }}
                        strokeColor={sop.progress === 100 ? '#52c41a' : '#1890ff'}
                      />
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {sop.tasks.filter(t => t.completed).length}/{sop.tasks.length} 步骤完成
                      </Text>
                    </Card>
                  )
                }}
              />
            )}
          </Card>
        </Col>

        {/* 右侧：SOP详情或模板 */}
        <Col xs={24} lg={10}>
          {selectedSOP ? (
            <Card 
              title={selectedSOP.title}
              extra={
                <Space>
                  <Tooltip title={selectedSOP.isFavorite ? '取消收藏' : '收藏'}>
                    <Button 
                      type="text" 
                      icon={<StarOutlined style={{ color: selectedSOP.isFavorite ? '#faad14' : undefined }} />}
                      onClick={() => handleToggleFavorite(selectedSOP.id)}
                    />
                  </Tooltip>
                  <Button onClick={() => setSelectedSOP(null)}>返回</Button>
                </Space>
              }
            >
              <Space direction="vertical" style={{ width: '100%' }}>
                <Progress percent={selectedSOP.progress} strokeColor={selectedSOP.progress === 100 ? '#52c41a' : '#1890ff'} />
                <Text type="secondary">
                  <ClockCircleOutlined /> 创建于 {selectedSOP.createdAt.toLocaleDateString()}
                </Text>
                
                <Collapse defaultActiveKey={['1']} ghost>
                  <Panel header="任务清单" key="1">
                    <List
                      size="small"
                      dataSource={selectedSOP.tasks}
                      renderItem={task => (
                        <List.Item style={{ padding: '8px 0' }}>
                          <Checkbox 
                            checked={task.completed}
                            onChange={() => handleTaskToggle(selectedSOP.id, task.id)}
                          >
                            <Text style={{ 
                              textDecoration: task.completed ? 'line-through' : 'none',
                              color: task.completed ? '#ccc' : undefined
                            }}>
                              {task.title}
                            </Text>
                          </Checkbox>
                        </List.Item>
                      )}
                    />
                  </Panel>
                </Collapse>

                <Button 
                  type="primary" 
                  block
                  icon={<FileTextOutlined />}
                  onClick={() => navigate('/documents')}
                >
                  生成配套文档
                </Button>
              </Space>
            </Card>
          ) : (
            <Card title="SOP模板库">
              <List
                dataSource={sopTemplates}
                renderItem={template => {
                  const catInfo = getCategoryInfo(template.category)
                  return (
                    <List.Item
                      actions={[
                        <Button 
                          type="primary" 
                          size="small"
                          onClick={() => handleCreateSOP(template)}
                        >
                          使用模板
                        </Button>
                      ]}
                    >
                      <List.Item.Meta
                        title={
                          <Space>
                            <span>{catInfo.icon}</span>
                            <span>{template.title}</span>
                          </Space>
                        }
                        description={template.description}
                      />
                    </List.Item>
                  )
                }}
              />
            </Card>
          )}
        </Col>
      </Row>

      {/* 创建SOP模态框 */}
      <Modal
        title="创建SOP"
        open={createModalVisible}
        onCancel={() => setCreateModalVisible(false)}
        footer={null}
        width={600}
      >
        <Text type="secondary" style={{ marginBottom: 16, display: 'block' }}>
          选择一个场景模板，系统将自动生成相应的行动路线图
        </Text>
        <List
          dataSource={sopTemplates}
          renderItem={template => {
            const catInfo = getCategoryInfo(template.category)
            return (
              <Card 
                size="small" 
                style={{ marginBottom: 12, cursor: 'pointer' }}
                onClick={() => handleCreateSOP(template)}
                hoverable
              >
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Space>
                    <Tag color={catInfo.color}>{catInfo.icon} {catInfo.name}</Tag>
                    <Text strong>{template.title}</Text>
                  </Space>
                  <Text type="secondary">{template.description}</Text>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    包含 {template.tasks.length} 个步骤
                  </Text>
                </Space>
              </Card>
            )
          }}
        />
      </Modal>

      <style>{`
        @media (max-width: 768px) {
          .container { padding: 12px !important; }
        }
      `}</style>
    </div>
  )
}

export default SOPPage
