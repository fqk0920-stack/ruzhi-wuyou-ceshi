import { useState, useRef, useEffect } from 'react'
import { Card, Input, Button, Avatar, Space, Tag, Typography, Upload, message, Spin, Tabs, Row, Col, List, Badge, Empty, Progress } from 'antd'
import { 
  SendOutlined, 
  UploadOutlined, 
  RobotOutlined, 
  UserOutlined, 
  FileTextOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  LoadingOutlined
} from '@ant-design/icons'
import { useLocation, useNavigate } from 'react-router-dom'
import type { UploadProps } from 'antd'
import type { CSSProperties } from 'react'

const { Text, Title, Paragraph } = Typography
const { TextArea } = Input

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  attachments?: Attachment[]
}

interface Attachment {
  name: string
  url: string
  type: 'image' | 'pdf'
}

interface RiskItem {
  clause: string
  riskLevel: 'high' | 'medium' | 'low'
  explanation: string
  suggestion: string
}

// 模拟AI回复
const generateAIResponse = (question: string): string => {
  const q = question.toLowerCase()
  
  if (q.includes('试用期') && q.includes('六')) {
    return `根据《劳动合同法》第十九条规定：

**试用期的最长期限：**
- 劳动合同期限三个月以上不满一年的，试用期不得超过一个月
- 一年以上不满三年的，试用期不得超过二个月
- 三年以上固定期限和无固定期限的试用期不得超过六个月

**您的情況：**
如果您签订的是三年以上固定期限或无固定期限劳动合同，试用期六个月是**合法**的。

但如果合同期限不足三年，试用期六个月就**不合法**了，超出部分应当视为正式合同期限。

💡 **建议**：仔细查看您的劳动合同期限，如果与上述规定不符，可以与公司协商修改。`
  }
  
  if (q.includes('竞业限制')) {
    return `关于竞业限制条款，我为您分析以下几点：

**什么是竞业限制？**
竞业限制是用人单位对负有保密义务的劳动者，在劳动合同解除或终止后的一定期限内，限制其到与本单位生产或者经营同类产品、从事同类业务的有竞争关系的其他用人单位，或者自己开业生产或者经营同类产品、从事同类业务。

**合法性要点：**
1. 主体要求：适用于高级管理人员、高级技术人员和其他负有保密义务的人员
2. 期限：最长不超过二年
3. 经济补偿：必须按月给予劳动者经济补偿
4. 违约金：约定合理，不能过高

⚠️ **风险提示**：
- 如果公司没有约定经济补偿，条款可能无效
- 违约金过高的，可以请求法院调整

建议您具体情况具体分析，必要时可以上传合同让我帮您详细分析。`
  }
  
  if (q.includes('加班费') || q.includes('加班')) {
    return `关于加班费的法律规定：

**加班费计算标准：**
- 工作日加班：1.5倍工资
- 休息日加班：2倍工资（或安排补休）
- 法定节假日加班：3倍工资

**计算公式：**
- 加班费 = 基本工资 ÷ 21.75 ÷ 8 × 加班小时数 × 倍数

⚠️ **常见风险：**
1. 口头说调休但未实际安排
2. 加班没有考勤记录证明
3. 合同约定加班费包含在工资中（可能无效）

💡 **建议**：
- 保留加班证据：打卡记录、工作群通知、邮件等
- 及时主张权利，离职后一年内可以申请劳动仲裁`
  }
  
  if (q.includes('辞退') || q.includes('开除')) {
    return `关于违法辞退的法律分析：

**合法辞退的情形（《劳动合同法》第三十九条）：**
- 在试用期间被证明不符合录用条件的
- 严重违反用人单位的规章制度的
- 严重失职，营私舞弊，给用人单位造成重大损害的
- 劳动者同时与其他用人单位建立劳动关系，对完成本单位的工作任务造成严重影响，或者经用人单位提出，拒不改正的
- 以欺诈、胁迫的手段或者乘人之危，使对方在违背真实意思的情况下订立或者变更劳动合同致使合同无效的
- 被依法追究刑事责任的

**违法辞退的法律后果：**
1. 继续履行劳动合同
2. 或者支付经济补偿标准的二倍赔偿金

💡 **经济补偿金计算：**
- 每满一年支付一个月工资
- 六个月以上不满一年按一年计算
- 不满六个月支付半个月工资

⚠️ **注意**：试用期被辞退也需要证明"不符合录用条件"，不能随意辞退！
建议您收集好相关证据，必要时可以申请劳动仲裁。`
  }
  
  return `感谢您的提问！关于"${question}"，我需要了解更多细节才能给出准确的分析：

1. 您目前处于什么阶段？是正在求职、已拿到Offer还是已经入职？
2. 具体遇到了什么困扰？
3. 有相关的合同或协议吗？

💡 您可以：
- 上传劳动合同或三方协议，我来帮您逐条分析风险
- 描述具体场景，我来帮您评估法律风险和应对方案`
}

const ChatPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('chat')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // 初始问题处理
  useEffect(() => {
    const state = location.state as { question?: string } | null
    if (state?.question) {
      setInputValue(state.question)
      handleSend(state.question)
    }
  }, [location.state])

  // 滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async (text?: string) => {
    const content = text || inputValue.trim()
    if (!content || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setLoading(true)

    // 模拟AI响应延迟
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(content),
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiMessage])
      setLoading(false)
    }, 1000)
  }

  const uploadProps: UploadProps = {
    accept: 'image/*,.pdf',
    maxCount: 1,
    showUploadList: false,
    beforeUpload: (file) => {
      const isLt10M = file.size / 1024 / 1024 < 10
      if (!isLt10M) {
        message.error('文件大小不能超过10MB')
        return false
      }
      message.success('文件上传成功，正在分析...')
      setTimeout(() => {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `文件 "${file.name}" 已收到！\n\n我已对该合同进行了风险扫描，发现以下要点：\n\n🔴 **高风险条款（需特别注意）**\n\n1. **试用期条款**\n   - 条款内容：试用期6个月\n   - 风险：需确认合同期限是否≥3年\n   - 建议：要求明确合同期限\n\n2. **竞业限制条款**\n   - 条款内容：离职后2年内不得从事相关行业\n   - 风险：未约定经济补偿\n   - 建议：要求补充经济补偿条款\n\n🟡 **中风险条款**\n\n1. **工作地点**\n   - 条款内容：公司可单方面调整工作地点\n   - 建议：明确合理范围\n\n🟢 **低风险/正常条款**\n\n1. 社会保险缴纳 ✅\n2. 法定节假日休息 ✅\n\n> ⚠️ 以上分析仅供参考，具体以实际情况为准。建议咨询专业律师。`,
          timestamp: new Date()
        }
        setMessages(prev => [...prev, aiMessage])
      }, 2000)
      return false
    }
  }

  const renderRiskAnalysis = () => {
    const mockRisks: RiskItem[] = [
      {
        clause: '试用期6个月',
        riskLevel: 'high',
        explanation: '试用期最长为6个月，但需合同期限≥3年',
        suggestion: '确认合同期限是否满足要求'
      },
      {
        clause: '竞业限制无补偿',
        riskLevel: 'medium',
        explanation: '竞业限制必须约定经济补偿，否则可能无效',
        suggestion: '要求增加经济补偿条款'
      }
    ]

    return (
      <Card title="合同风险分析结果" style={{ marginTop: 16 }}>
        <Progress percent={75} status="exception" strokeColor="#ff4d4f" />
        <Text type="secondary">共发现 2 个风险点</Text>
        
        <List
          style={{ marginTop: 16 }}
          dataSource={mockRisks}
          renderItem={(item) => (
            <List.Item>
              <Card size="small" style={{ width: '100%', 
                borderColor: item.riskLevel === 'high' ? '#ff4d4f' : '#faad14' 
              }}>
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Space>
                    {item.riskLevel === 'high' && <Tag color="red">高风险</Tag>}
                    {item.riskLevel === 'medium' && <Tag color="orange">中风险</Tag>}
                    <Text strong>{item.clause}</Text>
                  </Space>
                  <Text>{item.explanation}</Text>
                  <Text type="secondary">💡 {item.suggestion}</Text>
                </Space>
              </Card>
            </List.Item>
          )}
        />
      </Card>
    )
  }

  const chatContainerStyle: CSSProperties = {
    height: 'calc(100vh - 220px)',
    display: 'flex',
    flexDirection: 'column'
  }

  const messagesListStyle: CSSProperties = {
    flex: 1,
    overflowY: 'auto',
    padding: '16px',
    background: '#fff',
    borderRadius: 8,
    marginBottom: 16
  }

  const inputAreaStyle: CSSProperties = {
    background: '#fff',
    padding: 16,
    borderRadius: 8,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
  }

  return (
    <div className="container" style={{ paddingTop: 16, paddingBottom: 16 }}>
      <Tabs 
        activeKey={activeTab} 
        onChange={setActiveTab}
        items={[
          {
            key: 'chat',
            label: (
              <span><MessageOutlined /> 智能问答</span>
            )
          },
          {
            key: 'analysis',
            label: (
              <span><FileTextOutlined /> 合同分析</span>
            )
          }
        ]}
      />

      {activeTab === 'chat' && (
        <div style={chatContainerStyle}>
          <div style={messagesListStyle}>
            {messages.length === 0 ? (
              <Empty 
                description="有什么法律问题想问的吗？"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              >
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Text type="secondary">试试这样问：</Text>
                  <Space wrap>
                    {['试用期6个月合法吗？', '加班费怎么计算？', '合同要看哪些重点？'].map(q => (
                      <Button key={q} size="small" onClick={() => handleSend(q)}>{q}</Button>
                    ))}
                  </Space>
                </Space>
              </Empty>
            ) : (
              <Space direction="vertical" style={{ width: '100%' }}>
                {messages.map(msg => (
                  <div 
                    key={msg.id} 
                    style={{ 
                      display: 'flex', 
                      justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                      marginBottom: 16
                    }}
                  >
                    {msg.role === 'assistant' && (
                      <Avatar 
                        icon={<RobotOutlined />} 
                        style={{ backgroundColor: '#1890ff', marginRight: 8 }}
                      />
                    )}
                    <div style={{ 
                      maxWidth: '70%',
                      padding: '12px 16px',
                      borderRadius: 12,
                      background: msg.role === 'user' ? '#1890ff' : '#f5f7fa',
                      color: msg.role === 'user' ? '#fff' : '#303133',
                      whiteSpace: 'pre-wrap'
                    }}>
                      <div>{msg.content}</div>
                    </div>
                    {msg.role === 'user' && (
                      <Avatar 
                        icon={<UserOutlined />} 
                        style={{ backgroundColor: '#52c41a', marginLeft: 8 }}
                      />
                    )}
                  </div>
                ))}
                {loading && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Spin indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />
                    <Text type="secondary">AI正在思考中...</Text>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </Space>
            )}
          </div>

          <div style={inputAreaStyle}>
            <Space.Compact style={{ width: '100%', marginBottom: 8 }}>
              <Input
                placeholder="输入您的问题..."
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onPressEnter={() => handleSend()}
                suffix={
                  <Upload {...uploadProps}>
                    <Button type="text" icon={<UploadOutlined />} title="上传合同" />
                  </Upload>
                }
              />
              <Button 
                type="primary" 
                icon={<SendOutlined />} 
                onClick={() => handleSend()}
                loading={loading}
              >
                发送
              </Button>
            </Space.Compact>
            <Text type="secondary" style={{ fontSize: 12 }}>
              温馨提示：上传合同文件可获得更精准的风险分析
            </Text>
          </div>
        </div>
      )}

      {activeTab === 'analysis' && (
        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Card title="上传合同文件">
              <Upload.Dragger {...uploadProps} style={{ padding: 40 }}>
                <p className="ant-upload-drag-icon">
                  <UploadOutlined style={{ fontSize: 48, color: '#1890ff' }} />
                </p>
                <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
                <p className="ant-upload-hint">
                  支持 PDF、JPG、PNG 格式，文件大小不超过10MB
                </p>
              </Upload.Dragger>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card title="分析结果">
              <Empty description="请先上传合同文件" />
            </Card>
          </Col>
        </Row>
      )}

      <style>{`
        @media (max-width: 768px) {
          .container { padding: 12px !important; }
          .ant-tabs-nav { margin-bottom: 12px !important; }
        }
      `}</style>
    </div>
  )
}

export default ChatPage
