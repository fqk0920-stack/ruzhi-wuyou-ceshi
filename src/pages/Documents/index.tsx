import { useState } from 'react'
import { Card, Row, Col, Tag, Button, Space, Input, List, Typography, Modal, Form, Select, DatePicker, InputNumber, message, Tabs, Divider, Steps, Empty } from 'antd'
import { 
  FileTextOutlined, 
  PlusOutlined, 
  EditOutlined, 
  DownloadOutlined, 
  EyeOutlined,
  CheckCircleOutlined,
  ArrowRightOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import type { CSSProperties } from 'react'

const { Title, Text, Paragraph } = Typography
const { TextArea } = Input

interface DocumentTemplate {
  id: string
  name: string
  category: string
  description: string
  fields: { key: string; label: string; required: boolean; type: string }[]
}

const templates: DocumentTemplate[] = [
  {
    id: 't1',
    name: '要求支付加班费的通知函',
    category: '薪资',
    description: '用于向公司书面主张加班费，适用于已有加班事实但公司拒绝支付的情况',
    fields: [
      { key: 'companyName', label: '公司名称', required: true, type: 'text' },
      { key: 'employeeName', label: '您的姓名', required: true, type: 'text' },
      { key: 'idCard', label: '身份证号', required: true, type: 'text' },
      { key: 'department', label: '部门', required: false, type: 'text' },
      { key: 'position', label: '岗位', required: false, type: 'text' },
      { key: 'entryDate', label: '入职日期', required: true, type: 'date' },
      { key: 'overtimeHours', label: '加班小时数', required: true, type: 'number' },
      { key: 'overtimeDate', label: '加班日期', required: true, type: 'date' },
      { key: 'contactPhone', label: '联系电话', required: true, type: 'text' }
    ]
  },
  {
    id: 't2',
    name: '违法解除劳动合同赔偿金计算说明',
    category: '辞退',
    description: '用于计算违法解除劳动合同的赔偿金金额',
    fields: [
      { key: 'companyName', label: '公司名称', required: true, type: 'text' },
      { key: 'employeeName', label: '您的姓名', required: true, type: 'text' },
      { key: 'entryDate', label: '入职日期', required: true, type: 'date' },
      { key: 'dimissionDate', label: '离职日期', required: true, type: 'date' },
      { key: 'monthlySalary', label: '月平均工资(元)', required: true, type: 'number' },
      { key: 'workYears', label: '工作年限', required: true, type: 'number' }
    ]
  },
  {
    id: 't3',
    name: '劳动仲裁申请书',
    category: '仲裁',
    description: '向劳动仲裁委员会提交仲裁申请的标准格式文书',
    fields: [
      { key: 'applicantName', label: '申请人姓名', required: true, type: 'text' },
      { key: 'applicantGender', label: '性别', required: true, type: 'select' },
      { key: 'applicantAge', label: '年龄', required: false, type: 'number' },
      { key: 'applicantPhone', label: '联系电话', required: true, type: 'text' },
      { key: 'applicantIdCard', label: '身份证号', required: true, type: 'text' },
      { key: 'respondentName', label: '被申请人公司名称', required: true, type: 'text' },
      { key: 'respondentAddress', label: '被申请人地址', required: false, type: 'text' },
      { key: '仲裁请求', label: '仲裁请求', required: true, type: 'textarea' },
      { key: '事实与理由', label: '事实与理由', required: true, type: 'textarea' }
    ]
  },
  {
    id: 't4',
    name: '协商解除劳动合同协议书',
    category: '合同',
    description: '与公司协商一致解除劳动合同时使用的协议文书',
    fields: [
      { key: 'companyName', label: '公司名称', required: true, type: 'text' },
      { key: 'employeeName', label: '您的姓名', required: true, type: 'text' },
      { key: 'idCard', label: '身份证号', required: true, type: 'text' },
      { key: 'entryDate', label: '入职日期', required: true, type: 'date' },
      { key: 'dimissionDate', label: '协议解除日期', required: true, type: 'date' },
      { key: 'compensation', label: '经济补偿金额(元)', required: true, type: 'number' },
      { key: 'hasOvertimePay', label: '是否包含加班费', required: false, type: 'select' },
      { key: 'hasOtherBenefits', label: '其他约定事项', required: false, type: 'textarea' }
    ]
  },
  {
    id: 't5',
    name: '未签劳动合同双倍工资差额申请书',
    category: '合同',
    description: '主张未签订书面劳动合同的双倍工资差额',
    fields: [
      { key: 'companyName', label: '公司名称', required: true, type: 'text' },
      { key: 'employeeName', label: '您的姓名', required: true, type: 'text' },
      { key: 'entryDate', label: '入职日期', required: true, type: 'date' },
      { key: 'monthlySalary', label: '月平均工资(元)', required: true, type: 'number' },
      { key: 'months', label: '未签合同月数', required: true, type: 'number' }
    ]
  }
]

const categoryTags: Record<string, string> = {
  '薪资': 'green',
  '辞退': 'red',
  '仲裁': 'blue',
  '合同': 'orange'
}

const DocumentsPage = () => {
  const navigate = useNavigate()
  const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate | null>(null)
  const [formVisible, setFormVisible] = useState(false)
  const [previewVisible, setPreviewVisible] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [form] = Form.useForm()

  const handleSelectTemplate = (template: DocumentTemplate) => {
    setSelectedTemplate(template)
    setFormVisible(true)
    setCurrentStep(1)
  }

  const handlePreview = async () => {
    try {
      const values = await form.validateFields()
      setPreviewVisible(true)
      setCurrentStep(2)
    } catch (error) {
      message.error('请填写必填项')
    }
  }

  const handleDownload = () => {
    message.success('文档生成成功！')
    setTimeout(() => {
      setFormVisible(false)
      setPreviewVisible(false)
      setCurrentStep(0)
      form.resetFields()
    }, 1000)
  }

  const renderFormFields = () => {
    if (!selectedTemplate) return null

    return (
      <Form form={form} layout="vertical">
        <Row gutter={[16, 0]}>
          {selectedTemplate.fields.map(field => (
            <Col xs={24} sm={12} key={field.key}>
              <Form.Item
                name={field.key}
                label={field.label}
                rules={field.required ? [{ required: true, message: `请输入${field.label}` }] : []}
              >
                {field.type === 'text' && <Input placeholder={`请输入${field.label}`} />}
                {field.type === 'number' && <InputNumber style={{ width: '100%' }} placeholder={`请输入${field.label}`} />}
                {field.type === 'date' && <DatePicker style={{ width: '100%' }} placeholder={`请选择${field.label}`} />}
                {field.type === 'select' && (
                  <Select placeholder={`请选择${field.label}`}>
                    <Select.Option value="是">是</Select.Option>
                    <Select.Option value="否">否</Select.Option>
                    <Select.Option value="男">男</Select.Option>
                    <Select.Option value="女">女</Select.Option>
                  </Select>
                )}
                {field.type === 'textarea' && <TextArea rows={4} placeholder={`请输入${field.label}`} />}
              </Form.Item>
            </Col>
          ))}
        </Row>
      </Form>
    )
  }

  const renderPreview = () => {
    if (!selectedTemplate) return null

    return (
      <Card style={{ background: '#fafafa', minHeight: 400 }}>
        <div style={{ background: '#fff', padding: 40, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <Title level={3} style={{ textAlign: 'center', marginBottom: 24 }}>
            {selectedTemplate.name}
          </Title>
          
          <Paragraph>
            尊敬的<span style={{ fontWeight: 'bold' }}>****</span>公司：
          </Paragraph>
          
          <Paragraph>
            申请人：<span style={{ fontWeight: 'bold' }}>****</span>（先生/女士）
          </Paragraph>
          
          <Paragraph>
            身份证号：<span style={{ fontWeight: 'bold' }}>******************</span>
          </Paragraph>
          
          <Paragraph>
            联系电话：<span style={{ fontWeight: 'bold' }}>***********</span>
          </Paragraph>
          
          <Divider />
          
          <Paragraph style={{ lineHeight: 2 }}>
            事实与理由：<br/>
            申请人于____年__月__日入职被申请人处工作，现因_____________原因，
            特向贵委申请仲裁，请求依法维护申请人的合法权益。
          </Paragraph>
          
          <div style={{ marginTop: 40, textAlign: 'right' }}>
            <Paragraph>此致</Paragraph>
            <Paragraph>______劳动争议仲裁委员会</Paragraph>
            <Paragraph style={{ marginTop: 40 }}>申请人：______</Paragraph>
            <Paragraph>____年__月__日</Paragraph>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div className="container" style={{ paddingTop: 16, paddingBottom: 16 }}>
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card>
            <Title level={4} style={{ marginBottom: 8 }}>智能文档生成器</Title>
            <Paragraph type="secondary">
              根据您的实际情况，智能生成劳动仲裁申请书、通知函等法律文书，支持导出PDF/Word格式
            </Paragraph>
          </Card>
        </Col>

        <Col xs={24}>
          <Card title="文档模板库">
            <List
              grid={{ gutter: 16, xs: 1, sm: 1, md: 2, lg: 3 }}
              dataSource={templates}
              renderItem={template => (
                <List.Item>
                  <Card 
                    hoverable
                    onClick={() => handleSelectTemplate(template)}
                    style={{ height: '100%' }}
                  >
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Space>
                        <FileTextOutlined style={{ fontSize: 24, color: '#1890ff' }} />
                        <Text strong>{template.name}</Text>
                      </Space>
                      <Tag color={categoryTags[template.category]}>{template.category}</Tag>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {template.description}
                      </Text>
                      <Button type="link" icon={<ArrowRightOutlined />}>
                        立即生成
                      </Button>
                    </Space>
                  </Card>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      {/* 生成文档模态框 */}
      <Modal
        title={selectedTemplate?.name || '生成文档'}
        open={formVisible}
        onCancel={() => { setFormVisible(false); setCurrentStep(0); form.resetFields(); }}
        width={800}
        footer={
          currentStep === 1 ? [
            <Button key="back" onClick={() => setFormVisible(false)}>取消</Button>,
            <Button key="preview" type="primary" icon={<EyeOutlined />} onClick={handlePreview}>
              预览
            </Button>
          ] : [
            <Button key="back" onClick={() => setCurrentStep(1)}>上一步</Button>,
            <Button key="download" type="primary" icon={<DownloadOutlined />} onClick={handleDownload}>
              下载文档
            </Button>
          ]
        }
      >
        <Steps current={currentStep} style={{ marginBottom: 24 }}>
          <Steps.Step title="选择模板" />
          <Steps.Step title="填写信息" />
          <Steps.Step title="预览下载" />
        </Steps>

        {currentStep === 1 && renderFormFields()}
        {currentStep === 2 && renderPreview()}
      </Modal>

      <style>{`
        @media (max-width: 768px) {
          .container { padding: 12px !important; }
        }
      `}</style>
    </div>
  )
}

export default DocumentsPage
